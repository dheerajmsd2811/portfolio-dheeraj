import fs from 'node:fs';
import { createServer } from 'vite';
const SITE = (process.env.SITE_URL || 'https://dheeraj-the-developer.vercel.app').replace(/\/$/, '');const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
const load = (f) => vite.ssrLoadModule(`/src/data/${f}.ts`);
const [p, s, b, { PAGE_META }] = await Promise.all(['portfolio', 'services', 'blog', 'seo'].map(load));
await vite.close();
const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const pages = Object.entries(PAGE_META).map(([path, [title, desc]]) => ({ path, title, desc }));
for (const l of Object.values(s.LOCATION_PAGES)) pages.push({ path: l.path.replace(/\/$/, ''), title: l.title, desc: l.desc, body: [l.lead, ...l.body, ...l.included] });
const add = (list, base) => (list || []).forEach((x) => {
  const id = x.slug ?? x.id;
  const name = (x.title ?? x.name) + (base === '/services' ? ' in Bangalore' : '');
  pages.push({ path: `${base}/${id}`, title: `${name} | Dheeraj Kumar`, desc: x.excerpt ?? x.summary ?? x.description ?? name, body: (x.sections || []).flatMap((q) => [q.heading, ...(q.paragraphs || []), ...(q.bullets || [])]) });
});
add(s.SERVICES, '/services');
add(b.BLOG_POSTS ?? b.BLOGS ?? b.ARTICLES, '/blog');
add(p.PROJECTS, '/work');
const template = fs.readFileSync('dist/index.html', 'utf8');
const business = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Dheeraj Kumar, Freelance Web Developer', telephone: p.PROFILE.phone, email: p.PROFILE.email, address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' }, areaServed: 'Bengaluru', ...(SITE && { url: SITE }) };
for (const g of pages) {
  const head = (SITE ? `<link rel="canonical" href="${SITE}${g.path}" /><meta property="og:url" content="${SITE}${g.path}" />` : '') + `<script type="application/ld+json">${JSON.stringify(business)}</script>`;
  const body = `<h1>${esc(g.title)}</h1><p>${esc(g.desc)}</p>${(g.body || []).map((t) => `<p>${esc(t)}</p>`).join('')}`;
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(g.title)}</title>`)
    .replace(/(name="description"\s+content=")[^"]*/, (_, a) => a + esc(g.desc))
    .replace(/content="\/og-image.png"/, `content="${SITE}/og-image.png"`)
    .replace('</head>', () => `${head}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  fs.mkdirSync(`dist${g.path}`, { recursive: true });
  fs.writeFileSync(`dist${g.path === '/' ? '' : g.path}/index.html`, html);
}
if (SITE) {
  fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((g) => `<url><loc>${SITE}${g.path}</loc></url>`).join('')}</urlset>`);
} else console.warn('SITE_URL not set: no canonical tags or sitemap.');
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${SITE ? `Sitemap: ${SITE}/sitemap.xml\n` : ''}`);
console.log(`Prerendered ${pages.length} pages`);
