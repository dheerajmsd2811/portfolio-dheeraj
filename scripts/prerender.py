#!/usr/bin/env python3
"""Write portfolio.json content into the HTML so crawlers see it without running JavaScript.

Run after editing public/data/portfolio.json:  python scripts/prerender.py
Only the blocks between <!--gen:name--> and <!--/gen:name--> are replaced.
"""
import json
import re
from html import escape as e
from pathlib import Path

PUBLIC = Path(__file__).resolve().parent.parent / "public"
D = json.loads((PUBLIC / "data" / "portfolio.json").read_text(encoding="utf-8"))


def initials(name):
    return "".join(w[0] for w in name.split()[:2]).upper()


def experience():
    return "\n".join(
        f'<li class="xp-item"><p class="xp-period">{e(x["period"])}</p><div class="xp-head"><h3>{e(x["role"])}</h3>'
        f'<p class="xp-company">{e(x["company"])}</p></div><p class="xp-details">{e(x["details"])}</p></li>'
        for x in D["experience"] if x["type"] == "Work")


def education():
    return "\n".join(
        f'<article class="edu-card"><h3>{e(x["role"])}</h3><p>{e(x["details"])}</p></article>'
        for x in D["experience"] if x["type"] == "Education")


def testimonials():
    # The client's own words lead: the CEO quote goes first.
    items = sorted(D["testimonials"], key=lambda t: "CEO" not in t["role"])
    return "\n".join(
        f'<figure class="tm{" tm-lead" if i == 0 else ""}"><blockquote><p>{e(t["quote"])}</p></blockquote>'
        f'<figcaption><span class="tm-avatar" aria-hidden="true">{e(initials(t["author"]))}</span>'
        f'<span><strong>{e(t["author"])}</strong><span class="tm-role">{e(t["role"].replace(" · ", ", "))}</span></span></figcaption></figure>'
        for i, t in enumerate(items))


def services():
    return "<ul>" + "".join(
        f'<li><h3><a href="/services/{s["id"]}/">{e(s["title"])}</a></h3><p>{e(s["summary"])}</p></li>'
        for s in D["services"]) + "</ul>"


def projects(limit=None):
    return "<ul>" + "".join(
        f'<li><h3><a href="{e(p["liveUrl"])}" rel="noopener">{e(p["title"])}</a></h3>'
        f'<p>{e(p["category"])}, {e(p["region"])}. {e(p["summary"])}</p></li>'
        for p in D["projects"][:limit]) + "</ul>"


def disciplines():
    return "".join(
        f'<article class="discipline-cell"><h3>{e(d["title"])}</h3><p class="muted-copy">{e(d["summary"])}</p>'
        f'<p class="muted-copy">{e(", ".join(d["tools"]))}</p></article>'
        for d in D["disciplines"])


BLOCKS = {
    "experience": experience, "education": education, "testimonials": testimonials,
    "services": services, "projects": projects, "featured": lambda: projects(4),
    "disciplines": disciplines,
    "about": lambda: "".join(f"<p>{e(p)}</p>" for p in D["profile"]["about"]),
}

for page in PUBLIC.rglob("*.html"):
    text = page.read_text(encoding="utf-8")
    new = re.sub(r"<!--gen:(\w+)-->.*?<!--/gen:\1-->",
                 lambda m: f"<!--gen:{m[1]}-->{BLOCKS[m[1]]()}<!--/gen:{m[1]}-->", text, flags=re.S)
    if new != text:
        page.write_text(new, encoding="utf-8")
        print("prerendered", page.relative_to(PUBLIC))
