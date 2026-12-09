#!/usr/bin/env python3
"""Generate one SEO landing page per service (public/services/<slug>/index.html) and sitemap.xml.

Re-run after editing the SERVICES content below or public/data/portfolio.json:

    python scripts/build_service_pages.py

Pages use the {{SITE_URL}} placeholder, which server.py fills in at request time.
"""
from __future__ import annotations

import json
import re
from datetime import date
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
DATA = json.loads((PUBLIC / "data" / "portfolio.json").read_text(encoding="utf-8"))
FONTS = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap"
IMG_ALT = "Dheeraj Kumar — Web Developer, Shopify Developer and UI/UX Designer in Bengaluru"

PROCESS_DEFAULT = [
    ("Discover", "We talk through your goals, audience, content and deadlines so the scope is clear before any work starts."),
    ("Plan & design", "I map the structure and key pages, then agree the look and feel before development begins."),
    ("Build & test", "I build the site, connect forms and integrations, and test on real devices and browsers."),
    ("Launch & support", "I take the site live, check everything in production and stay available for changes after launch."),
]

SERVICES = {
    "web-development": {
        "title": "Web Development Services in Bangalore | Dheeraj Kumar",
        "name": "Web Development",
        "h1": "Custom Web Development in Bangalore",
        "desc": "Custom website and web app development in Bengaluru: fast, responsive, SEO-ready builds for businesses in India, Australia and the UAE.",
        "lead": "Custom websites for businesses that need more than a template: corporate sites, landing pages, service platforms and content-driven websites that load fast and work on every device.",
        "body": [
            "I build websites around what your business actually needs to do: explain what you offer, build trust and make it easy for visitors to get in touch or buy. Each build starts from a clear page structure and clean, semantic code, so the site stays quick, accessible and easy to maintain.",
            "With 5+ years of experience and 100+ live websites for clients in India, Australia and the UAE, I handle the work from structure and design handoff through front-end development, forms, testing and launch. You deal with one person from first call to go-live.",
        ],
        "included": ["Custom HTML5, CSS3 and JavaScript builds", "Interactive components and navigation", "Contact and enquiry form workflows", "Search-friendly markup, titles and meta descriptions", "Performance, accessibility and cross-browser checks", "Clean, documented code that is easy to hand over"],
        "process": PROCESS_DEFAULT,
        "faqs": [
            ("How long does a website take to build?", "It depends on the number of pages and features. A focused business website usually takes a few weeks, while larger platforms take longer. I confirm a timeline once I understand your requirements."),
            ("Will my website be SEO friendly?", "Yes. I use semantic HTML, fast-loading pages, clean URLs, proper page titles and descriptions, and structured data so search engines can understand your site."),
            ("Do you work with clients outside India?", "Yes. I have delivered websites for clients in India, Australia and the UAE and work remotely across time zones."),
            ("Can I update the website myself after launch?", "Where it makes sense, I set up an easy content workflow and hand the site over with guidance so you can make routine updates yourself."),
        ],
        "related": ["shopify-development", "responsive-design", "website-management"],
    },
    "shopify-development": {
        "title": "Shopify Developer in Bangalore | Store & Theme Development",
        "name": "Shopify Development",
        "h1": "Shopify Developer in Bangalore",
        "desc": "Shopify developer in Bengaluru building custom stores and themes with multi-language and multi-currency support, from design to launch.",
        "lead": "End-to-end Shopify stores and custom themes, from design to launch, built to showcase your products and turn visitors into customers.",
        "body": [
            "A good Shopify store is more than a theme with products added. I set up the store structure, build or customise the theme, and shape product, collection and brand pages so shoppers can find what they want and check out without friction.",
            "I have built Shopify stores for fragrance brands in the UAE, including a bilingual English and Arabic store with multi-currency pricing. I can work from your design files or help shape the storefront from scratch.",
        ],
        "included": ["Custom Shopify theme development", "Product, collection and landing page design", "Multi-language and multi-currency setup", "Store setup, navigation and launch", "Mobile-first, fast-loading storefronts", "Search-friendly page structure for products and collections"],
        "process": [
            ("Discover", "We cover your products, brand, markets and how you want customers to shop, so the store is planned around real needs."),
            ("Design & structure", "I plan collections, navigation and page layouts, or follow your approved design files."),
            ("Build the store", "I develop the theme, set up products and collections, and configure languages, currencies and key store settings with your business details."),
            ("Test & launch", "I test the full shopping journey on mobile and desktop, then take the store live."),
        ],
        "faqs": [
            ("Can you build a Shopify theme from my design?", "Yes. I can turn an approved design into a custom Shopify theme and replicate each page as designed."),
            ("Do you support Arabic and multiple currencies?", "Yes. I have worked on a Shopify store with English and Arabic versions and pricing in several currencies."),
            ("Do you set up products and collections?", "Yes. I can structure collections and navigation and set up the store so it is ready for you to manage day to day."),
            ("Can you work with an existing Shopify store?", "Yes. I can improve or extend an existing store, such as new pages, layout changes or theme customisation."),
        ],
        "related": ["web-development", "ui-ux-design", "website-management"],
        "projects": ["oud-alfaisal", "house-of-favola"],
    },
    "ui-ux-design": {
        "title": "UI/UX Design Services in Bangalore | Dheeraj Kumar",
        "name": "UI/UX Design",
        "h1": "UI/UX Design for Websites in Bangalore",
        "desc": "User-centred UI/UX design in Bengaluru: user flows, wireframes and Adobe XD prototypes that guide visitors to take action on your website.",
        "lead": "User-centred wireframes, interface systems and visual prototypes designed to guide visitors towards the action you want them to take.",
        "body": [
            "Good design starts with understanding who is using the site and what they need to do. I plan user flows and page structure first, then move into wireframes and visual design, so the final interface is clear, consistent and easy to use.",
            "I hold a BSc in UX Design and Development, so my designs are made with development in mind. That makes the handoff smooth and keeps the finished website true to the design.",
        ],
        "included": ["User flows and site structure", "Wireframes for key pages", "Adobe XD prototypes", "Visual hierarchy and layout systems", "Responsive layouts for mobile, tablet and desktop", "Design handoff ready for development"],
        "process": [
            ("Understand", "We define your audience, goals and the main actions visitors should take."),
            ("Structure", "I map user flows and create wireframes to agree on layout before visual design."),
            ("Design", "I design the interface and build a prototype you can click through and review."),
            ("Refine & hand off", "I refine based on your feedback and prepare the design for development."),
        ],
        "faqs": [
            ("What is the difference between UI and UX design?", "UX design is about how a website works and flows for the user. UI design is how it looks. Good websites need both to work together."),
            ("Will I get a prototype before development starts?", "Yes. I can provide wireframes and a clickable prototype so you can review the experience before anything is built."),
            ("Can the same person design and develop my website?", "Yes. I do both, which keeps the finished website faithful to the design and avoids handoff problems."),
        ],
        "related": ["web-development", "responsive-design", "shopify-development"],
    },
    "responsive-design": {
        "title": "Responsive Web Design Services | Dheeraj Kumar, Bangalore",
        "name": "Responsive Design",
        "h1": "Responsive, Mobile-First Web Design",
        "desc": "Mobile-first responsive web design from Bengaluru: fluid layouts tested across desktops, tablets and smartphones for smooth usability.",
        "lead": "Fluid, mobile-first layouts tested across desktops, tablets and smartphones, so your website works properly wherever visitors open it.",
        "body": [
            "Most visitors arrive on a phone, so I design and build for small screens first and scale up. Layouts, typography and navigation adapt smoothly, and touch targets are sized for real thumbs.",
            "I test across a range of devices and browsers before launch, and I can also fix responsive problems on an existing site that looks broken on mobile or tablet.",
        ],
        "included": ["Fluid typography and flexible layouts", "Mobile navigation and menus", "Touch-friendly buttons and forms", "Cross-device and cross-browser testing", "Fixes for existing sites that break on mobile", "Image and layout handling for faster mobile loading"],
        "process": PROCESS_DEFAULT,
        "faqs": [
            ("Can you make my existing website mobile friendly?", "Yes. I can review your current site and fix layout, navigation and usability problems on phones and tablets."),
            ("What does mobile-first mean?", "It means designing for the smallest screens first and enhancing the layout for larger ones, which keeps mobile experiences fast and focused."),
            ("Do you test on real devices?", "Yes. I check layouts across common screen sizes and browsers before launch."),
        ],
        "related": ["web-development", "ui-ux-design", "website-management"],
    },
    "cms-development": {
        "title": "WordPress & CMS Development in Bangalore | Dheeraj Kumar",
        "name": "CMS Development",
        "h1": "WordPress & CMS Website Development",
        "desc": "WordPress and CMS website development in Bengaluru with easy content management, speed optimisation and SEO-ready setup.",
        "lead": "Tailored WordPress and other CMS-based websites with easy content management, speed optimisation and SEO readiness.",
        "body": [
            "If you want to update your own content without a developer, a CMS-based site is the right choice. I build WordPress websites, including custom Elementor layouts and theme customisation, so your team can edit pages confidently while the design stays consistent.",
            "I have delivered CMS-driven websites for real estate, healthcare, retail and care-service businesses. Each one is set up with a clean structure, sensible editing options and a proper handover.",
        ],
        "included": ["Custom WordPress builds, including Elementor", "Theme customisation", "Easy-to-edit content structure", "On-page SEO setup", "Speed optimisation", "CMS handover and guidance"],
        "process": PROCESS_DEFAULT,
        "faqs": [
            ("Will I be able to edit my own pages?", "Yes. I build the site so common changes such as text, images and new pages are simple, and I walk you through it at handover."),
            ("Do you customise existing WordPress themes?", "Yes. I can customise a theme or build a bespoke layout depending on what your project needs."),
            ("Can you make my WordPress site faster?", "Yes. I can review and improve loading speed through lighter layouts, optimised images and cleaner setup."),
        ],
        "related": ["web-development", "website-management", "responsive-design"],
    },
    "website-management": {
        "title": "Website Maintenance & Management Services | Dheeraj Kumar",
        "name": "Website Management",
        "h1": "Website Maintenance & Management",
        "desc": "Ongoing website maintenance from Bengaluru: content updates, plugin maintenance, backups, security and speed checks to keep your site running smoothly.",
        "lead": "Ongoing updates, backups, security hardening and performance monitoring to keep your website running smoothly.",
        "body": [
            "A website needs regular care to stay secure, fast and accurate. I take care of the routine work, including content updates, plugin and software updates, backups and performance checks, so you can focus on your business.",
            "Whether I built your site or not, I can review it, fix issues and set up a simple maintenance routine.",
        ],
        "included": ["Content and page updates", "Plugin and software maintenance", "Backups and uptime checks", "Security hardening", "Speed and performance checks", "Fixes for broken layouts or forms"],
        "process": [
            ("Review", "I check your site's current state, including speed, security, backups and anything that is broken."),
            ("Fix & secure", "I fix issues and put backups and updates in place."),
            ("Maintain", "I handle updates and content changes as you need them."),
            ("Monitor", "I keep an eye on speed and availability and flag problems early."),
        ],
        "faqs": [
            ("Do you maintain websites you did not build?", "Yes. I start with a review of the site and then take over routine maintenance."),
            ("What does website maintenance include?", "Typically content updates, plugin and software updates, backups, security checks and performance checks."),
            ("Can you make small content changes quickly?", "Yes. Text, image and page updates are part of ongoing management."),
        ],
        "related": ["cms-development", "web-development", "responsive-design"],
    },
}

SERVICE_ORDER = [s["id"] for s in DATA["services"]]
SVC_NAME = {s["id"]: s["title"] for s in DATA["services"]}
SVC_NAME.update({k: v["name"] for k, v in SERVICES.items()})  # page names
PROJECTS = {p["id"]: p for p in DATA["projects"]}

services_html = (PUBLIC / "services" / "index.html").read_text(encoding="utf-8")
body_start = services_html.index("<body")
main_start = services_html.index('<main id="main">')
main_end = services_html.index("</main>")
chrome_top = services_html[body_start:main_start].replace('data-page="services"', 'data-page="service-detail"')
chrome_bottom = services_html[main_end + len("</main>"):]
theme_script = re.search(r"<script>\s*\(function \(\) \{.*?</script>", services_html, re.S).group(0)


def e(s: str) -> str:
    return escape(s, quote=True)


def jsonld(obj: dict) -> str:
    text = json.dumps(obj, ensure_ascii=False, indent=2)
    return '  <script type="application/ld+json">\n' + "\n".join("  " + l for l in text.splitlines()) + "\n  </script>"


def build_page(slug: str, svc: dict) -> str:
    path = svc.get("path", f"/services/{slug}/")
    url = "{{SITE_URL}}" + path
    img = "{{SITE_URL}}/assets/og-image.png"
    title, desc = svc["title"], svc["desc"]
    graph = [
        {"@type": "WebPage", "@id": url + "#webpage", "url": url, "name": title, "description": desc, "inLanguage": "en-IN",
         "isPartOf": {"@id": "{{SITE_URL}}/#website"}},
        {"@type": "Service", "@id": url + "#service", "name": svc["name"], "description": svc["lead"], "serviceType": svc.get("service_type", svc["name"]),
         "url": url, "areaServed": svc.get("area", ["India", "Australia", "United Arab Emirates"]),
         "provider": {"@type": "Person", "@id": "{{SITE_URL}}/#person", "name": "Dheeraj Kumar", "url": "{{SITE_URL}}/"}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": "{{SITE_URL}}/"},
            *([] if svc.get("path") else [{"@type": "ListItem", "position": 2, "name": "Services", "item": "{{SITE_URL}}/services/"}]),
            {"@type": "ListItem", "position": 2 if svc.get("path") else 3, "name": svc["name"], "item": url}]},
        {"@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in svc["faqs"]]},
    ]
    head = f'''<!DOCTYPE html>
<html lang="en-IN" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{e(title)}</title>
  <meta name="description" content="{e(desc)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <link rel="canonical" href="{url}" />
  <link rel="alternate" hreflang="en-IN" href="{url}" />
  <link rel="alternate" hreflang="x-default" href="{url}" />
  <meta name="author" content="Dheeraj Kumar" />
  <meta name="theme-color" content="#0e0f11" />
  <meta name="geo.region" content="IN-KA" />
  <meta name="geo.placename" content="Bengaluru" />
  <meta name="geo.position" content="12.9126;77.6278" />
  <meta name="ICBM" content="12.9126, 77.6278" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Dheeraj Kumar" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:title" content="{e(title)}" />
  <meta property="og:description" content="{e(desc)}" />
  <meta property="og:url" content="{url}" />
  <meta property="og:image" content="{img}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="{e(IMG_ALT)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{e(title)}" />
  <meta name="twitter:description" content="{e(desc)}" />
  <meta name="twitter:image" content="{img}" />
  <meta name="twitter:image:alt" content="{e(IMG_ALT)}" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="{FONTS}" />
  <link rel="stylesheet" href="/styles.css" />
{jsonld({"@context": "https://schema.org", "@graph": graph})}
  {theme_script}
</head>
'''
    quote = f"/contact/?service={svc.get('quote_service', svc['name']).replace(' ', '%20').replace('/', '%2F')}"
    included = "\n".join(f"            <li>{e(i)}</li>" for i in svc["included"])
    body_paras = "\n".join(f"            <p>{e(p)}</p>" for p in svc["body"])
    steps = "\n".join(
        f'          <li class="seo-step"><span class="mono">{i:02d}</span><div><h3>{e(t)}</h3><p>{e(d)}</p></div></li>'
        for i, (t, d) in enumerate(svc["process"], 1))
    faqs = "\n".join(f'          <div class="seo-faq"><h3>{e(q)}</h3><p>{e(a)}</p></div>' for q, a in svc["faqs"])
    related = "\n".join(
        f'            <a href="/services/{r}/">{e(SERVICES[r]["name"])} →</a>' for r in svc["related"])
    projects_html = ""
    projects_title = svc.get("projects_title", "Shopify Stores I've Built")
    if svc.get("projects"):
        items = "\n".join(
            f'            <li><a href="{e(PROJECTS[p]["liveUrl"])}" target="_blank" rel="noopener noreferrer">{e(PROJECTS[p]["title"])} ↗</a> — {e(PROJECTS[p]["summary"])}</li>'
            for p in svc["projects"])
        projects_html = f'''
    <section class="section section-bordered">
      <div class="wrap">
        <p class="mono muted-copy">Selected work</p>
        <h2 class="section-title">{e(projects_title)}</h2>
        <ul class="seo-list seo-projects">
{items}
        </ul>
        <p style="margin-top: 1.25rem;"><a class="action-link" href="/portfolio/">See the full portfolio →</a></p>
      </div>
    </section>
'''
    main = f'''<main id="main">
    <section class="hero-editorial">
      <div class="wrap">
        <div class="hero-eyebrow-row mono">
          <span><a href="/services/">Services</a> — {e(svc["name"])}</span>
          <span>Bengaluru · India · Australia · UAE</span>
        </div>
        <h1 class="hero-headline">{e(svc["h1"])}</h1>
        <p class="hero-intro">{e(svc["lead"])}</p>
        <div class="hero-actions">
          <a class="btn btn-accent" href="{quote}">Get a Quote →</a>
          <a class="btn btn-outline" href="/portfolio/">See My Work</a>
        </div>
      </div>
    </section>

    <section class="section section-bordered">
      <div class="wrap seo-detail">
        <div>
          <p class="mono muted-copy">Overview</p>
          <h2 class="section-title">How I Approach {e(svc["name"])}</h2>
          <div class="about-prose" style="margin-top: 1.25rem;">
{body_paras}
          </div>
        </div>
        <div>
          <p class="mono muted-copy">What's included</p>
          <ul class="seo-list">
{included}
          </ul>
        </div>
      </div>
    </section>
{projects_html}
    <section class="section section-bordered">
      <div class="wrap">
        <p class="mono muted-copy">Process</p>
        <h2 class="section-title">How We Work Together</h2>
        <ol class="seo-steps">
{steps}
        </ol>
      </div>
    </section>

    <section class="section section-bordered">
      <div class="wrap faq-layout">
        <div>
          <p class="mono muted-copy">FAQ</p>
          <h2 class="section-title">Common Questions</h2>
        </div>
        <div class="seo-faqs">
{faqs}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap seo-detail">
        <div>
          <h2 class="section-title">Ready to start your project?</h2>
          <p class="muted-copy" style="margin: 1rem 0 1.5rem; max-width: 46ch;">Tell me about your website or store and I'll get back to you with next steps.</p>
          <a class="btn btn-accent" href="{quote}">Get a Quote →</a>
        </div>
        <div>
          <p class="mono muted-copy">Related services</p>
          <div class="footer-col-list" style="margin-top: 0.75rem;">
{related}
            <a href="/services/">All services →</a>
          </div>
        </div>
      </div>
    </section>
  </main>'''
    return head + chrome_top + main + chrome_bottom


for slug, svc in SERVICES.items():
    out = PUBLIC / "services" / slug
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(build_page(slug, svc), encoding="utf-8")
    print("wrote", out / "index.html")


# ---- location landing pages (served at /<slug>/) ----
LOCATIONS = {
    "freelance-web-developer-bangalore": {
        "path": "/freelance-web-developer-bangalore/",
        "title": "Hire a Freelance Web Developer in Bangalore | Dheeraj Kumar",
        "name": "Freelance Web Developer in Bangalore",
        "service_type": "Web Development",
        "quote_service": "Web Development",
        "area": [
            {"@type": "City", "name": "Bengaluru"},
            {"@type": "State", "name": "Karnataka"},
            {"@type": "Country", "name": "India"},
        ],
        "h1": "Freelance Web Developer in Bangalore",
        "desc": "Hire a freelance web developer in Bangalore for business websites, Shopify stores and WordPress. Direct communication, clear timelines, 100+ sites delivered.",
        "lead": "A Bengaluru-based freelance web developer for startups, small businesses and brands that want a fast, professional website without agency overhead.",
        "body": [
            "I'm based in Bengaluru and work directly with business owners, founders and marketing teams. You speak to the person who designs and builds your site, so decisions are quick, nothing gets lost in handoffs and you always know where the project stands.",
            "Hiring a freelancer rather than an agency usually means a smaller team, more direct communication and a more flexible way of working. It suits businesses that know what they need and want it built well, from a single-page launch site to a multi-page company website or an online store.",
            "With 5+ years of experience and 100+ live websites, I work across WordPress, Shopify and custom HTML, CSS and JavaScript, so I can recommend the platform that fits your budget and goals instead of forcing one approach. Every project is planned in clear stages, with scope and timeline agreed before work begins.",
        ],
        "included": ["Business websites and landing pages", "Shopify stores and theme customisation", "WordPress and CMS builds you can edit yourself", "UI/UX design and responsive layouts", "On-page SEO basics: titles, descriptions, clean URLs, structured data", "Maintenance and fixes for existing websites"],
        "process": PROCESS_DEFAULT,
        "projects": ["the-estates", "rs-dental-group", "sbl-corp"],
        "projects_title": "Recent Websites I've Built",
        "faqs": [
            ("Do you work with businesses in Bangalore?", "Yes. I'm based in Bengaluru and work with local startups, small businesses and professionals, as well as clients elsewhere in India and overseas. Most communication happens over calls, chat and email, which keeps projects moving quickly."),
            ("Why hire a freelance web developer instead of an agency?", "You work directly with the person building your site, which means faster answers and fewer layers between you and the work. Agencies can suit very large projects; for most business websites and online stores, a dedicated freelancer is a flexible and practical option."),
            ("What affects the cost of a website?", "Mainly the number of pages, the amount of custom design and functionality, whether you need e-commerce, and how much content is ready. I share a clear scope and quote after understanding your requirements, so there are no surprises."),
            ("How long does a website take to build?", "A focused business website usually takes a few weeks, while online stores and custom builds take longer. I confirm a timeline once the scope is agreed."),
            ("Can you redesign or fix my existing website?", "Yes. I can redesign, speed up or repair existing WordPress, Shopify and custom websites, and provide ongoing website management after launch."),
        ],
        "related": ["web-development", "shopify-development", "cms-development"],
    },
    "freelance-web-developer-india": {
        "path": "/freelance-web-developer-india/",
        "title": "Hire a Freelance Web Developer in India | Dheeraj Kumar",
        "name": "Freelance Web Developer in India",
        "service_type": "Web Development",
        "quote_service": "Web Development",
        "area": [
            {"@type": "Country", "name": "India"},
            {"@type": "Country", "name": "Australia"},
            {"@type": "Country", "name": "United Arab Emirates"},
        ],
        "h1": "Freelance Web Developer in India",
        "desc": "Freelance web developer in India for custom websites, Shopify stores and WordPress. Remote-friendly, serving clients across India, Australia and the UAE.",
        "lead": "Remote-first web development for businesses anywhere in India: custom websites, Shopify stores and WordPress, delivered by one dedicated developer.",
        "body": [
            "I work with clients across India from my base in Bengaluru, whether you're in Mumbai, Delhi NCR, Hyderabad, Chennai, Pune or a smaller city. Projects run online through calls, shared documents and regular progress updates, so location is never a barrier.",
            "Alongside Indian businesses, I've delivered websites for clients in Australia and the UAE, including a bilingual English and Arabic Shopify store with multi-currency pricing. That experience helps when your customers are international as well as local.",
            "You get one point of contact from first call to launch: planning, design, development, testing and handover. I build with WordPress, Shopify or custom code depending on what suits your business, and every site is responsive, fast and set up with a search-friendly structure from the start.",
        ],
        "included": ["Custom business and corporate websites", "Shopify stores for Indian and international customers", "WordPress websites with easy content editing", "Responsive, mobile-first design", "Search-friendly structure and structured data", "Post-launch support and website management"],
        "process": PROCESS_DEFAULT,
        "projects": ["oud-alfaisal", "rs-dental-group", "fifth-designs"],
        "projects_title": "Selected Websites I've Built",
        "faqs": [
            ("Can you work with clients outside Bangalore?", "Yes. Most of my work is done remotely, so I work with businesses across India and abroad. We stay in touch through video calls, chat and email, with clear milestones throughout."),
            ("Do you build online stores?", "Yes. I build Shopify stores, shaping the store structure, product pages and checkout experience around your customers, and connecting the payment and shipping options the platform supports."),
            ("Which technologies do you use?", "WordPress, Shopify, and custom HTML, CSS and JavaScript, chosen according to your goals, budget and how often you want to update content yourself."),
            ("How do we get started?", "Send a short brief through the contact form with what you need, your timeline and any reference websites you like. I'll reply with questions or a proposed scope and next steps."),
            ("Do you also work with international clients?", "Yes. I've worked with clients in Australia and the UAE and can adapt to different time zones."),
        ],
        "related": ["web-development", "shopify-development", "responsive-design"],
    },
}

for slug, svc in LOCATIONS.items():
    out = PUBLIC / slug
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(build_page(slug, svc), encoding="utf-8")
    print("wrote", out / "index.html")

# ---- sitemap ----
today = date.today().isoformat()
entries = [("/", "1.0", "weekly"), ("/portfolio/", "0.9", "weekly"), ("/services/", "0.9", "monthly")]
entries += [(f"/services/{s}/", "0.8", "monthly") for s in SERVICE_ORDER if s in SERVICES]
entries += [(f"/{s}/", "0.9", "monthly") for s in LOCATIONS]
entries += [("/about/", "0.7", "monthly"), ("/contact/", "0.7", "yearly")]
xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
for loc, prio, freq in entries:
    xml += f"  <url>\n    <loc>{{{{SITE_URL}}}}{loc}</loc>\n    <lastmod>{today}</lastmod>\n    <changefreq>{freq}</changefreq>\n    <priority>{prio}</priority>\n  </url>\n"
xml += "</urlset>\n"
(PUBLIC / "sitemap.xml").write_text(xml, encoding="utf-8")
print("wrote sitemap.xml with", len(entries), "URLs")
