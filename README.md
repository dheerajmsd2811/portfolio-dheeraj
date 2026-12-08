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
