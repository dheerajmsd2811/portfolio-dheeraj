"""Unit and integration tests for the redesigned multi-page portfolio server."""

from __future__ import annotations

import json
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path

from server import create_server, resolve_static_path


class PortfolioServerTests(unittest.TestCase):
    """Test multi-page static serving, SEO assets, traversal protection, and dynamic APIs."""

    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.messages_file = Path(self.temp_dir.name) / "messages.jsonl"
        self.server = create_server(host="127.0.0.1", port=0, messages_file=self.messages_file)
        self.port = self.server.server_port
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self) -> None:
        self.server.shutdown()
        self.server.server_close()
        self.thread.join(timeout=2)
        self.temp_dir.cleanup()

    def _url(self, path: str) -> str:
        return f"http://127.0.0.1:{self.port}{path}"

    def test_serves_all_pages_and_seo_assets(self) -> None:
        expected_routes = {
            "/": "Shopify Developer in",
            "/about/": "About Dheeraj Kumar, Web Developer",
            "/about": "About Dheeraj Kumar, Web Developer",
            "/services/": "UI/UX Services in",
            "/portfolio/": "Selected Work Archive",
            "/contact/": "Hire a Web Developer",
            "/contact-me/": "Hire a Web Developer",
        }
        for route, marker in expected_routes.items():
            with urllib.request.urlopen(self._url(route)) as resp:
                self.assertEqual(resp.status, 200)
                html = resp.read().decode("utf-8")
                self.assertIn(marker, html)
                self.assertEqual(resp.headers.get("X-Frame-Options"), "DENY")

        for asset, expected_mime in [
            ("/styles.css", "text/css"),
            ("/assets/favicon.svg", "image/svg+xml"),
            ("/robots.txt", "text/plain"),
            ("/sitemap.xml", "application/xml"),
        ]:
            with urllib.request.urlopen(self._url(asset)) as resp:
                self.assertEqual(resp.status, 200)
                self.assertIn(expected_mime, resp.headers.get("Content-Type", ""))

    def test_health_portfolio_and_filtered_projects_endpoints(self) -> None:
        with urllib.request.urlopen(self._url("/api/health")) as resp:
            self.assertEqual(resp.status, 200)
            self.assertEqual(json.loads(resp.read()), {"status": "ok"})

        with urllib.request.urlopen(self._url("/api/portfolio")) as resp:
            self.assertEqual(resp.status, 200)
            data = json.loads(resp.read())
            self.assertEqual(len(data["projects"]), 12)
            self.assertEqual(len(data["services"]), 6)
            self.assertEqual(len(data["disciplines"]), 3)
            self.assertEqual(len(data["testimonials"]), 3)
            self.assertEqual(data["projects"][0]["image"], "")

        with urllib.request.urlopen(self._url("/api/projects?category=Website%20Development&q=dental")) as resp:
            self.assertEqual(resp.status, 200)
            filtered = json.loads(resp.read())
            self.assertEqual(filtered["count"], 1)
            self.assertEqual(filtered["projects"][0]["title"], "RS Dental Group")

    def test_blocks_path_traversal_and_returns_404_page(self) -> None:
        self.assertIsNone(resolve_static_path("/../server.py"))
        self.assertIsNone(resolve_static_path("/%2e%2e/server.py"))

        with self.assertRaises(urllib.error.HTTPError) as ctx:
            urllib.request.urlopen(self._url("/nonexistent-page"))
        self.assertEqual(ctx.exception.code, 404)

    def test_contact_validation_and_persistence(self) -> None:
        bad_req = urllib.request.Request(
            self._url("/api/contact"),
            data=json.dumps({"name": "Ada", "email": "not-an-email", "message": "Hi"}).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with self.assertRaises(urllib.error.HTTPError) as ctx:
            urllib.request.urlopen(bad_req)
        self.assertEqual(ctx.exception.code, 400)

        good_req = urllib.request.Request(
            self._url("/api/contact"),
            data=json.dumps(
                {
                    "name": "Ada Lovelace",
                    "email": "ada@example.com",
                    "phone": "+91 98765 43210",
                    "service": "WordPress Development",
                    "message": "Let's collaborate!",
                }
            ).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(good_req) as resp:
            self.assertEqual(resp.status, 201)
            body = json.loads(resp.read())
            self.assertTrue(body["ok"])

        lines = self.messages_file.read_text(encoding="utf-8").strip().splitlines()
        self.assertEqual(len(lines), 1)
        saved = json.loads(lines[0])
        self.assertEqual(saved["name"], "Ada Lovelace")
        self.assertEqual(saved["phone"], "+91 98765 43210")
        self.assertEqual(saved["service"], "WordPress Development")


    def test_seo_tags_sitemap_robots_and_redirects(self) -> None:
        import re

        pages = {"/": "/", "/about/": "/about/", "/services/": "/services/", "/portfolio/": "/portfolio/", "/contact/": "/contact/"}
        base = f"http://127.0.0.1:{self.port}"
        for route in pages:
            with urllib.request.urlopen(self._url(route)) as resp:
                html = resp.read().decode("utf-8")
            self.assertNotIn("{{SITE_URL}}", html)
            self.assertIn(f'<link rel="canonical" href="{base}{route}" />', html)
            self.assertIn('property="og:image" content="' + base + '/assets/og-image.png"', html)
            self.assertIn('name="twitter:card"', html)
            title = re.search(r"<title>(.*?)</title>", html).group(1)
            desc = re.search(r'name="description" content="(.*?)"', html).group(1)
            self.assertLessEqual(len(title), 70)
            self.assertLessEqual(len(desc), 165)
            blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
            self.assertTrue(blocks)
            for block in blocks:
                json.loads(block)

        with urllib.request.urlopen(self._url("/sitemap.xml")) as resp:
            sitemap = resp.read().decode("utf-8")
        self.assertIn(f"<loc>{base}/portfolio/</loc>", sitemap)
        self.assertNotIn("localhost:8080", sitemap)

        with urllib.request.urlopen(self._url("/robots.txt")) as resp:
            robots = resp.read().decode("utf-8")
        self.assertIn(f"Sitemap: {base}/sitemap.xml", robots)
        self.assertIn("Disallow: /api/", robots)

        with urllib.request.urlopen(self._url("/assets/og-image.png")) as resp:
            self.assertEqual(resp.headers.get("Content-Type"), "image/png")

        class NoRedirect(urllib.request.HTTPRedirectHandler):
            def redirect_request(self, *args, **kwargs):  # type: ignore[no-untyped-def]
                return None

        opener = urllib.request.build_opener(NoRedirect)
        for src, dest in (("/about", "/about/"), ("/contact-me/", "/contact/")):
            with self.assertRaises(urllib.error.HTTPError) as ctx:
                opener.open(self._url(src))
            self.assertEqual(ctx.exception.code, 301)
            self.assertEqual(ctx.exception.headers.get("Location"), dest)

        with self.assertRaises(urllib.error.HTTPError) as ctx:
            urllib.request.urlopen(self._url("/does-not-exist"))
        self.assertEqual(ctx.exception.code, 404)
        self.assertIn("noindex", ctx.exception.read().decode("utf-8"))


    def test_service_landing_pages_are_indexable_and_in_sitemap(self) -> None:
        import re

        base = f"http://127.0.0.1:{self.port}"
        with urllib.request.urlopen(self._url("/sitemap.xml")) as resp:
            sitemap = resp.read().decode("utf-8")
        with urllib.request.urlopen(self._url("/api/portfolio")) as resp:
            services = json.loads(resp.read())["services"]
        for service in services:
            route = f"/services/{service['id']}/"
            self.assertIn(f"<loc>{base}{route}</loc>", sitemap)
            with urllib.request.urlopen(self._url(route)) as resp:
                self.assertEqual(resp.status, 200)
                html = resp.read().decode("utf-8")
            self.assertNotIn("{{SITE_URL}}", html)
            self.assertIn(f'<link rel="canonical" href="{base}{route}" />', html)
            self.assertEqual(len(re.findall(r"<h1[ >]", html)), 1)
            self.assertLessEqual(len(re.search(r"<title>(.*?)</title>", html).group(1)), 70)
            for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
                json.loads(block)


if __name__ == "__main__":
    unittest.main()
