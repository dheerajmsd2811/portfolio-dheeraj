# Dheeraj Kumar — Multi-Page Dynamic Portfolio & Free Server

A responsive, multi-page dynamic portfolio website paired with a zero-dependency standard-library Python 3 server.

## Pages Included

- `/` (`public/index.html`) — Symmetrical Hero, About preview, Skill counters & flipboxes, Services overview, Featured Portfolio carousel, Experience timeline, and Testimonials
- `/about/` (`public/about/index.html`) — Full background, Digital Services philosophy, core technologies, journey, and testimonials
- `/services/` (`public/services/index.html`) — All 6 service offerings (`UI UX Design`, `Web Development`, `Shopify Development`, `Responsive Design`, `CMS Development`, `Website Management`) with direct inquiry links to `/contact/?service=...`
- `/portfolio/` (`public/portfolio/index.html`) — Selected client projects (12 shown; 100+ sites live in total) with live category filtering, real-time search, and project detail modals
- `/contact/` (`public/contact/index.html`) — Direct email/phone info, embedded Bengaluru map, and interactive `Get In Touch` form persisted via `POST /api/contact`

## Adding Your Real Images from WordPress

All image paths in `public/data/portfolio.json` mirror your WordPress `wp-content/uploads/` structure under `public/assets/uploads/`:

- Copy your WordPress `wp-content/uploads/` folders (`2023/`, `2024/`, `elementor/`) into `public/assets/uploads/`.
- Until those files are copied in, clean visual SVG/card fallbacks render automatically so there are zero broken image icons.

## Run Locally for Free

```powershell
python server.py
```

Then open `http://localhost:8000` in your browser. Contact submissions are saved to `data/messages.jsonl`.

## Run Tests

```powershell
python -m unittest discover -s tests -v
```

## Deploy for Free

- **Full-stack (with `/api/contact` & `/api/projects`):** Push to GitHub and deploy on Render's free tier using `render.yaml`.
- **Static / Edge Hosting:** Deploy `public/` directly on Cloudflare Pages / Workers or Netlify.

## SEO

Every page has a unique title and meta description, canonical URL, Open Graph and Twitter cards (using `public/assets/og-image.png`), geo tags, and JSON-LD structured data (WebSite, Person, ProfessionalService, breadcrumbs; the services and project lists are generated from `portfolio.json`). `sitemap.xml` and `robots.txt` are generated with your real domain.

- Pages use a `{{SITE_URL}}` placeholder that `server.py` replaces at request time. In production set the environment variable `SITE_URL` (for example `https://www.yourdomain.com`) on Render; without it, the domain is taken from the request headers.
- `/about` redirects to `/about/` and `/contact-me/` to `/contact/` (301) so there is one URL per page.
- If you deploy `public/` to static hosting instead, replace `{{SITE_URL}}` in the files with your domain first (e.g. `sed -i 's#{{SITE_URL}}#https://www.yourdomain.com#g'` on the HTML, XML and TXT files).
- After deploying, submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

