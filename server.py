"""Zero-dependency multi-page portfolio web server using Python's standard library."""

from __future__ import annotations

import argparse
import gzip
import json
import mimetypes
import os
import re
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = (BASE_DIR / "public").resolve()
DEFAULT_MESSAGES_FILE = BASE_DIR / "data" / "messages.jsonl"
MAX_BODY_BYTES = 16 * 1024
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
ROUTE_ALIASES = {
    "/contact-me": "/contact/index.html",
    "/contact-me/": "/contact/index.html",
}

TEMPLATED_SUFFIXES = {".html", ".xml", ".txt"}
REDIRECTS = {
    "/contact-me": "/contact/",
    "/contact-me/": "/contact/",
}

mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("application/json", ".json")
mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("application/xml", ".xml")


def get_site_url(headers: object) -> str:
    """Public base URL used for canonical links, sitemap and structured data.

    Set the SITE_URL environment variable (e.g. https://www.example.com) in production.
    Otherwise it is derived from the request's Host / X-Forwarded-* headers.
    """
    configured = os.environ.get("SITE_URL", "").strip().rstrip("/")
    if configured:
        return configured
    host = headers.get("X-Forwarded-Host") or headers.get("Host") or "localhost:8000"  # type: ignore[attr-defined]
    proto = (headers.get("X-Forwarded-Proto") or "http").split(",")[0].strip()  # type: ignore[attr-defined]
    return f"{proto}://{host}"


def validate_contact_payload(payload: object) -> tuple[dict[str, str] | None, str | None]:
    """Validate and normalize a contact form submission."""
    if not isinstance(payload, dict):
        return None, "Request body must be a JSON object."

    name = str(payload.get("name", "")).strip()
    email = str(payload.get("email", "")).strip()
    phone = str(payload.get("phone", "")).strip()
    service = str(payload.get("service", "")).strip()
    message = str(payload.get("message", "")).strip()

    if not name or len(name) > 120:
        return None, "Please provide a name (1–120 characters)."
    if not email or len(email) > 180 or not EMAIL_RE.match(email):
        return None, "Please provide a valid email address."
    if len(phone) > 30:
        return None, "Phone number must be 30 characters or fewer."
    if len(service) > 100:
        return None, "Service selection must be 100 characters or fewer."
    if not message or len(message) > 2000:
        return None, "Please provide a message (1–2000 characters)."

    return {
        "name": name,
        "email": email,
        "phone": phone,
        "service": service,
        "message": message,
        "received_at": datetime.now(timezone.utc).isoformat(),
    }, None


def resolve_static_path(request_path: str, public_dir: Path = PUBLIC_DIR) -> Path | None:
    """Safely map a URL path to a file inside public_dir, blocking traversal."""
    clean_path = unquote(urlparse(request_path).path)
    if clean_path in ROUTE_ALIASES:
        clean_path = ROUTE_ALIASES[clean_path]

    relative = "index.html" if clean_path in ("", "/") else clean_path.lstrip("/")
    candidate = (public_dir / relative).resolve()

    if not candidate.is_relative_to(public_dir):
        return None
    if candidate.is_dir():
        candidate = (candidate / "index.html").resolve()
        if not candidate.is_relative_to(public_dir):
            return None
    if not candidate.is_file():
        return None
    return candidate


def filter_projects(projects: list[dict[str, object]], category: str = "", query: str = "") -> list[dict[str, object]]:
    """Filter portfolio projects by category and search query."""
    cat = category.strip()
    q = query.strip().lower()
    results = []
    for project in projects:
        if cat and cat.lower() != "all" and str(project.get("category", "")).lower() != cat.lower():
            continue
        if q:
            haystack = " ".join(
                [
                    str(project.get("title", "")),
                    str(project.get("category", "")),
                    str(project.get("summary", "")),
                    " ".join(str(t) for t in project.get("tags", [])),
                ]
            ).lower()
            if q not in haystack:
                continue
        results.append(project)
    return results


class PortfolioRequestHandler(BaseHTTPRequestHandler):
    """HTTP handler serving multi-page static assets and dynamic JSON APIs."""

    server_version = "PortfolioServer/2.0"
    messages_file: Path = DEFAULT_MESSAGES_FILE
    public_dir: Path = PUBLIC_DIR

    def log_message(self, format: str, *args: object) -> None:
        if os.environ.get("QUIET_LOGS") == "1":
            return
        super().log_message(format, *args)

    def _send_security_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")

    def _send_json(self, status: HTTPStatus, data: object) -> None:
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self._send_security_headers()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def _send_file(self, status: HTTPStatus, file_path: Path) -> None:
        mime_type, _ = mimetypes.guess_type(str(file_path))
        content_type = mime_type or "application/octet-stream"
        if content_type.startswith("text/") or content_type in (
            "application/javascript",
            "application/json",
        ):
            content_type = f"{content_type}; charset=utf-8"

        data = file_path.read_bytes()
        if file_path.suffix.lower() in TEMPLATED_SUFFIXES:
            data = data.replace(b"{{SITE_URL}}", get_site_url(self.headers).encode("utf-8"))
        cache_control = "public, max-age=86400" if "/assets/" in file_path.as_posix() else "no-cache"
        compress = (
            file_path.suffix.lower() in {".html", ".css", ".js", ".json", ".xml", ".txt", ".svg"}
            and "gzip" in (self.headers.get("Accept-Encoding") or "")
        )
        if compress:
            data = gzip.compress(data)
        self.send_response(status)
        self._send_security_headers()
        self.send_header("Content-Type", content_type)
        self.send_header("Vary", "Accept-Encoding")
        if compress:
            self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", cache_control)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(data)

    def _redirect(self, location: str) -> None:
        self.send_response(HTTPStatus.MOVED_PERMANENTLY)
        self._send_security_headers()
        self.send_header("Location", location)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def _serve_static(self, request_path: str) -> None:
        parsed = urlparse(request_path)
        clean = unquote(parsed.path)
        target = REDIRECTS.get(clean)
        if target is None and clean not in ("", "/") and not clean.endswith("/"):
            folder = (self.public_dir / clean.lstrip("/")).resolve()
            if folder.is_relative_to(self.public_dir) and folder.is_dir() and (folder / "index.html").is_file():
                target = clean + "/"
        if target:
            self._redirect(target + (f"?{parsed.query}" if parsed.query else ""))
            return

        file_path = resolve_static_path(request_path, self.public_dir)
        if file_path is None:
            not_found_page = (self.public_dir / "404.html").resolve()
            if not_found_page.is_file() and not urlparse(request_path).path.startswith("/api/"):
                self._send_file(HTTPStatus.NOT_FOUND, not_found_page)
            else:
                self._send_json(HTTPStatus.NOT_FOUND, {"error": "Not found"})
            return

        self._send_file(HTTPStatus.OK, file_path)

    def _filter_missing_assets(self, data: dict[str, object]) -> dict[str, object]:
        """Clear local /assets/uploads/ URLs that are not yet present on disk to prevent 404s."""
        copied = json.loads(json.dumps(data))

        def check_url(url: object) -> str:
            if not isinstance(url, str) or not url:
                return ""
            if url.startswith("/assets/uploads/"):
                return url if resolve_static_path(url, self.public_dir) is not None else ""
            return url

        profile = copied.get("profile")
        if isinstance(profile, dict) and isinstance(profile.get("images"), dict):
            profile["images"] = {k: check_url(v) for k, v in profile["images"].items()}

        for section in ("services", "projects"):
            items = copied.get(section)
            if isinstance(items, list):
                for item in items:
                    if isinstance(item, dict):
                        if "image" in item:
                            item["image"] = check_url(item["image"])
                        if "icon" in item:
                            item["icon"] = check_url(item["icon"])

        testimonials = copied.get("testimonials")
        if isinstance(testimonials, list):
            for item in testimonials:
                if isinstance(item, dict) and "avatar" in item:
                    item["avatar"] = check_url(item["avatar"])

        return copied

    def _read_portfolio_data(self) -> dict[str, object] | None:
        portfolio_file = self.public_dir / "data" / "portfolio.json"
        if not portfolio_file.is_file():
            return None
        raw = json.loads(portfolio_file.read_text(encoding="utf-8"))
        return self._filter_missing_assets(raw)

    def do_HEAD(self) -> None:
        self.do_GET()

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            self._send_json(HTTPStatus.OK, {"status": "ok"})
            return

        if path == "/api/portfolio":
            data = self._read_portfolio_data()
            if data is None:
                self._send_json(HTTPStatus.NOT_FOUND, {"error": "Portfolio data not found"})
                return
            self._send_json(HTTPStatus.OK, data)
            return

        if path == "/api/projects":
            data = self._read_portfolio_data()
            if data is None:
                self._send_json(HTTPStatus.NOT_FOUND, {"error": "Portfolio data not found"})
                return
            params = parse_qs(parsed.query)
            category = params.get("category", [""])[0]
            query = params.get("q", [""])[0]
            projects = data.get("projects", [])
            filtered = filter_projects(projects if isinstance(projects, list) else [], category, query)
            self._send_json(HTTPStatus.OK, {"count": len(filtered), "projects": filtered})
            return

        self._serve_static(self.path)

    def do_POST(self) -> None:
        path = urlparse(self.path).path
        if path != "/api/contact":
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "Endpoint not found"})
            return

        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid Content-Length header."})
            return

        if content_length <= 0 or content_length > MAX_BODY_BYTES:
            self._send_json(
                HTTPStatus.BAD_REQUEST,
                {"error": "Request body is empty or exceeds 16 KiB limit."},
            )
            return

        raw_body = self.rfile.read(content_length)
        try:
            payload = json.loads(raw_body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid JSON payload."})
            return

        record, error = validate_contact_payload(payload)
        if error or record is None:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": error})
            return

        self.messages_file.parent.mkdir(parents=True, exist_ok=True)
        with self.messages_file.open("a", encoding="utf-8") as handle:
            handle.write(json.dumps(record) + "\n")

        self._send_json(
            HTTPStatus.CREATED,
            {"ok": True, "message": "Thanks! Your message has been received."},
        )


def create_server(
    host: str = "127.0.0.1",
    port: int = 8000,
    messages_file: Path = DEFAULT_MESSAGES_FILE,
    public_dir: Path = PUBLIC_DIR,
) -> ThreadingHTTPServer:
    """Create a configured ThreadingHTTPServer instance."""

    class ConfiguredHandler(PortfolioRequestHandler):
        pass

    ConfiguredHandler.messages_file = messages_file
    ConfiguredHandler.public_dir = public_dir.resolve()
    return ThreadingHTTPServer((host, port), ConfiguredHandler)


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the portfolio web server.")
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "8000")))
    parser.add_argument(
        "--host",
        default=os.environ.get("HOST", "0.0.0.0" if "PORT" in os.environ else "127.0.0.1"),
    )
    args = parser.parse_args()
    messages_file = Path(os.environ.get("MESSAGES_FILE", str(DEFAULT_MESSAGES_FILE)))

    server = create_server(host=args.host, port=args.port, messages_file=messages_file)
    display_host = "localhost" if args.host in ("0.0.0.0", "127.0.0.1") else args.host
    print(f"Portfolio server running at http://{display_host}:{server.server_port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
