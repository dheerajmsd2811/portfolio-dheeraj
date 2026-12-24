import fs from 'node:fs';
import { createServer } from 'vite';

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
});
const load = (f) => vite.ssrLoadModule(`/src/data/${f}.ts`);
const [p, s, b, seo] = await Promise.all(['portfolio', 'services', 'blog', 'seo'].map(load));
await vite.close();

const rawSite =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : seo.DEFAULT_SITE_URL);
const SITE = rawSite.replace(/\/$/, '');

const esc = (t) =>
  String(t ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const absUrl = (path) => (path.startsWith('http') ? path : `${SITE}${path.startsWith('/') ? path : `/${path}`}`);
const today = new Date().toISOString().slice(0, 10);

const latestBlogDate =
  b.BLOG_POSTS.map((post) => post.date).sort().at(-1) || today;

const sameAs = p.PROFILE.socials.map((item) => item.url);

const personEntity = {
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: p.PROFILE.name,
  jobTitle: p.PROFILE.role,
  url: SITE,
  image: absUrl(p.PROFILE.portrait),
  email: `mailto:${p.PROFILE.email}`,
  telephone: p.PROFILE.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: p.PROFILE.education,
  },
  knowsAbout: [
    'Web Development',
    'UI/UX Design',
    'Shopify Development',
    'WordPress Development',
    'Elementor',
    'Responsive Web Design',
    'Technical SEO',
    'Core Web Vitals',
    'React',
    'JavaScript',
    'HTML5',
    'CSS3',
  ],
  sameAs,
};

const businessEntity = {
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#business`,
  name: `${p.PROFILE.name}, Freelance Web Developer`,
  description: seo.HOME_DESC,
  url: SITE,
  image: absUrl(seo.DEFAULT_OG_IMAGE),
  telephone: p.PROFILE.phone,
  email: p.PROFILE.email,
  priceRange: '$$',
  founder: { '@id': `${SITE}/#person` },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Bengaluru' },
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'Australia' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Web Design & Development Services',
    itemListElement: s.SERVICES.map((svc) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: svc.title,
        url: `${SITE}/services/${svc.id}`,
        description: svc.metaDescription,
      },
    })),
  },
  sameAs,
};

const websiteEntity = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: seo.SITE_NAME,
  url: SITE,
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE}/#person` },
};

const breadcrumbSchema = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name,
    item: `${SITE}${path}`,
  })),
});

const PRERENDER_CSS = `<style id="pr-css">
html,body{margin:0;padding:0}
.pr-shell{margin:0;min-height:100svh;background:#f8eee8;color:#000;font-family:"Switzer","Instrument Sans",Arial,sans-serif;-webkit-font-smoothing:antialiased}
.pr-header{position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;padding:20px 18px 16px;background:#fae3e2}
.pr-nav{display:flex;flex-wrap:wrap;align-items:center;gap:7px}
.pr-nav a{display:inline-flex;align-items:center;height:38px;padding:0 18px;border-radius:100px;background:#fdf8f5;color:#000;font-size:15px;font-weight:500;text-decoration:none;white-space:nowrap}
.pr-brand{font-family:"Barlow Condensed",Arial,sans-serif;font-weight:800;font-size:40px;line-height:1;letter-spacing:-.025em;color:#ff5400;text-decoration:none;text-align:center}
.pr-cta-wrap{display:flex;justify-content:flex-end}
.pr-cta{display:inline-flex;align-items:center;height:40px;padding:0 20px;border-radius:100px;background:#000;color:#fdf8f5;font-size:15px;font-weight:500;text-decoration:none;white-space:nowrap}
.pr-hero{min-height:calc(100svh - 76px);padding:56px 20px 64px;background:linear-gradient(180deg,#fae3e2 73%,#f8eee8 100%);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;text-align:center;box-sizing:border-box}
.pr-hero--sub{min-height:auto;padding:48px 20px 56px}
.pr-kw{display:block;font-family:"Switzer","Instrument Sans",Arial,sans-serif;font-size:clamp(16px,1.5vw,21px);font-weight:600;line-height:1.4;letter-spacing:0;text-transform:none;color:#000;margin:0 0 12px}
.pr-h1{margin:0;max-width:1100px;font-family:"Barlow Condensed",Arial,sans-serif;font-size:clamp(54px,9vw,128px);font-weight:800;line-height:.84;letter-spacing:-.02em;text-transform:uppercase;color:#ff5400}
.pr-h1--sub{font-size:clamp(42px,6.5vw,84px);line-height:.92}
.pr-lead{max-width:680px;margin:24px auto 0;font-size:18px;line-height:1.55;color:#141414}
.pr-body{max-width:960px;margin:0 auto;padding:48px 20px 64px;line-height:1.65;font-size:17px}
.pr-body h2{font-family:"Barlow Condensed",Arial,sans-serif;font-size:clamp(30px,4vw,46px);font-weight:800;line-height:.95;text-transform:uppercase;color:#000;margin:40px 0 14px}
.pr-body h3{font-size:20px;margin:24px 0 8px}
.pr-body ul,.pr-body ol{padding-left:20px;margin:12px 0 20px}
.pr-body li{margin:8px 0}
.pr-body a{color:#ff5400;font-weight:600;text-decoration:none}
.pr-body blockquote{margin:16px 0;padding:16px 20px;background:#fdf8f5;border-left:4px solid #ff5400;border-radius:10px}
.pr-body pre{overflow:auto;padding:16px;border-radius:12px;background:#141414;color:#fdf8f5}
.pr-footer{padding:36px 20px 28px;background:#ff5400;color:#fdf8f5;text-align:center}
.pr-footer nav{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 18px;margin-bottom:14px}
.pr-footer a{color:#fdf8f5;text-decoration:none;font-size:14px;font-weight:500}
.pr-footer p{margin:0;font-size:13px;opacity:.92}
@media (max-width:991px){.pr-header{grid-template-columns:1fr auto}.pr-nav,.pr-cta-wrap{display:none}.pr-brand{text-align:left;font-size:32px}.pr-hero{padding-top:40px}}
</style>`;

const renderNav = () =>
  `<header class="pr-header"><nav class="pr-nav" aria-label="Primary"><a href="/work">Work</a><a href="/services">Services</a><a href="/blog">Blog</a><a href="/about">About me</a></nav><a href="/" class="pr-brand" aria-label="Dheeraj Kumar — Home">DHEERAJ</a><div class="pr-cta-wrap"><a href="/freelance-web-developer-bangalore" class="pr-cta">Hire Me</a></div></header>`;

const renderFooter = () =>
  `<footer class="pr-footer"><nav aria-label="Footer"><a href="/">Home</a><a href="/work">Work</a><a href="/services">Services</a><a href="/blog">Blog</a><a href="/about">About me</a><a href="/freelance-web-developer-bangalore">Freelance web developer in Bangalore</a><a href="/freelance-web-developer-india">Freelance web developer in India</a>${s.SERVICES.map((svc) => `<a href="/services/${svc.id}">${esc(svc.title)}</a>`).join('')}${p.PROFILE.socials.map((item) => `<a href="${esc(item.url)}">${esc(item.label)}</a>`).join('')}</nav><p>&copy; 2026 ${esc(p.PROFILE.name)} · Bengaluru, India</p></footer>`;

const wrapShell = (mainHtml) => `<div class="pr-shell">${renderNav()}<main>${mainHtml}</main>${renderFooter()}</div>`;

const wrapSubpage = (eyebrow, h1, lead, bodyHtml) =>
  wrapShell(
    `<section class="pr-hero pr-hero--sub"><span class="pr-kw">${esc(eyebrow)}</span><h1 class="pr-h1 pr-h1--sub">${esc(h1)}</h1>${lead ? `<p class="pr-lead">${esc(lead)}</p>` : ''}</section>` +
      `<div class="pr-body">${bodyHtml}</div>`
  );

const pages = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    lastmod: latestBlogDate,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        websiteEntity,
        personEntity,
        businessEntity,
        {
          '@type': 'FAQPage',
          mainEntity: p.FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        },
      ],
    },
    html: wrapShell(
      `<section class="pr-hero"><h1 class="pr-h1"><span class="pr-kw">Freelance web developer in Bangalore</span>${esc(p.PROFILE.heroLine1)}<br />${esc(p.PROFILE.heroLine2)}</h1>` +
        `<p class="pr-lead">${esc(seo.HOME_DESC)}</p></section>` +
        `<div class="pr-body">` +
        `<p>${esc(p.PROFILE.aboutStatement)}</p>` +
        `<section><h2>Selected Works</h2><ul>${p.PROJECTS.filter((x) => x.featured)
          .slice(0, 3)
          .map((x) => `<li><a href="/work/${x.id}">${esc(x.title)}</a> — ${esc(x.summary)}</li>`)
          .join('')}</ul><p><a href="/work">See all ${p.PROJECTS.length} projects</a></p></section>` +
        `<section><h2>Services</h2><ul>${s.SERVICES.map((svc) => `<li><a href="/services/${svc.id}">${esc(svc.title)}</a> — ${esc(svc.summary)}</li>`).join('')}</ul><p><a href="/services">Explore all services</a></p></section>` +
        `<section><h2>Testimonials</h2>${p.TESTIMONIALS.map((t) => `<blockquote><p>${esc(t.quote)}</p><cite>${esc(t.author)}, ${esc(t.role)}, ${esc(t.company)}</cite></blockquote>`).join('')}</section>` +
        `<section><h2>Frequently Asked Questions</h2>${p.FAQS.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('')}</section>` +
        `</div>`
    ),
  },
  {
    path: '/work',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: latestBlogDate,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'CollectionPage', name: 'Web Design & Development Portfolio', url: `${SITE}/work`, description: seo.PAGE_META['/work'][1] },
        breadcrumbSchema([['Home', '/'], ['Work', '/work']]),
      ],
    },
    html: wrapSubpage(
      'Web design portfolio from Bangalore',
      'ALL THE GOOD STUFF',
      seo.PAGE_META['/work'][1],
      `<ul>${p.PROJECTS.map((x) => `<li><a href="/work/${x.id}">${esc(x.title)}</a> (${esc(x.shortCategory)}, ${esc(x.region)}) — ${esc(x.summary)}</li>`).join('')}</ul>`
    ),
  },
  {
    path: '/services',
    priority: '0.9',
    changefreq: 'monthly',
    lastmod: latestBlogDate,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'CollectionPage', name: 'Website, Shopify & WordPress Services in Bangalore', url: `${SITE}/services`, description: seo.PAGE_META['/services'][1] },
        breadcrumbSchema([['Home', '/'], ['Services', '/services']]),
      ],
    },
    html: wrapSubpage(
      'Website development services in Bangalore',
      'THIS IS MY THING',
      seo.PAGE_META['/services'][1],
      `<ul>${s.SERVICES.map((svc) => `<li><a href="/services/${svc.id}">${esc(svc.title)}</a> — ${esc(svc.lead)}</li>`).join('')}</ul>`
    ),
  },
  {
    path: '/blog',
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: latestBlogDate,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Blog', name: 'Web Development, Shopify & SEO Blog', url: `${SITE}/blog`, description: seo.PAGE_META['/blog'][1], publisher: { '@id': `${SITE}/#person` } },
        breadcrumbSchema([['Home', '/'], ['Blog', '/blog']]),
      ],
    },
    html: wrapSubpage(
      'Website and SEO advice for Bangalore businesses',
      'NOTES, GUIDES & NERDY THINGS',
      seo.PAGE_META['/blog'][1],
      `<ul>${b.BLOG_POSTS.map((post) => `<li><a href="/blog/${post.slug}">${esc(post.title)}</a> — ${esc(post.excerpt)}</li>`).join('')}</ul>`
    ),
  },
  {
    path: '/about',
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: latestBlogDate,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'ProfilePage', mainEntity: { '@id': `${SITE}/#person` }, url: `${SITE}/about` },
        personEntity,
        breadcrumbSchema([['Home', '/'], ['About', '/about']]),
      ],
    },
    html: wrapSubpage(
      'Freelance web developer and UI/UX designer in Bangalore',
      'DESIGNER EYE. BUILDER HANDS.',
      p.PROFILE.aboutLead,
      p.PROFILE.aboutParagraphs.map((para) => `<p>${esc(para)}</p>`).join('') +
        `<h2>Experience</h2><ul>${p.EXPERIENCE.map((e) => `<li><strong>${esc(e.role)}</strong>, ${esc(e.company)} (${esc(e.period)}) — ${esc(e.summary)}</li>`).join('')}</ul>` +
        `<p><a href="/work">See selected work</a> · <a href="/services">Explore services</a></p>`
    ),
  },
];

for (const [id, l] of Object.entries(s.LOCATION_PAGES)) {
  const path = `/${id}`;
  const relatedProjects = p.PROJECTS.filter((x) => l.projectIds.includes(x.id));
  pages.push({
    path,
    priority: '0.9',
    changefreq: 'monthly',
    lastmod: latestBlogDate,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          ...businessEntity,
          '@id': `${SITE}${path}#service`,
          url: `${SITE}${path}`,
          name: l.h1,
          description: l.desc,
          areaServed: id.includes('bangalore') ? 'Bengaluru, Karnataka, India' : 'India',
        },
        breadcrumbSchema([['Home', '/'], [l.h1, path]]),
      ],
    },
    html: wrapSubpage(
      'Bengaluru · India',
      l.h1,
      l.lead,
      l.body.map((t) => `<p>${esc(t)}</p>`).join('') +
        `<h2>What you can hire me for</h2><ul>${l.included.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` +
        `<h2>Explore services</h2><ul>${s.SERVICES.map((svc) => `<li><a href="/services/${svc.id}">${esc(svc.title)}</a> — ${esc(svc.summary)}</li>`).join('')}</ul>` +
        `<h2>Recent client work</h2><ul>${relatedProjects.map((x) => `<li><a href="/work/${x.id}">${esc(x.title)}</a> — ${esc(x.summary)}</li>`).join('')}</ul>`
    ),
  });
}

for (const svc of s.SERVICES) {
  const path = `/services/${svc.id}`;
  const relatedProjects = p.PROJECTS.filter((x) => (svc.featuredProjectIds || []).includes(x.id));
  pages.push({
    path,
    priority: '0.85',
    changefreq: 'monthly',
    lastmod: latestBlogDate,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: svc.h1,
          serviceType: svc.title,
          description: svc.metaDescription,
          url: `${SITE}${path}`,
          provider: { '@id': `${SITE}/#business` },
          areaServed: ['Bengaluru', 'India', 'United Arab Emirates', 'Australia'],
        },
        ...(svc.faqs?.length
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: svc.faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
              },
            ]
          : []),
        breadcrumbSchema([['Home', '/'], ['Services', '/services'], [svc.title, path]]),
      ],
    },
    html: wrapSubpage(
      `Service ${svc.index} · ${svc.title}`,
      svc.h1,
      svc.lead,
      svc.body.map((para) => `<p>${esc(para)}</p>`).join('') +
        `<h2>What’s Included</h2><ul>${svc.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` +
        `<h2>The Process</h2><ol>${svc.process.map((step) => `<li><strong>${esc(step.step)}</strong> — ${esc(step.detail)}</li>`).join('')}</ol>` +
        (svc.faqs?.length ? `<h2>FAQ</h2>${svc.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : '') +
        (relatedProjects.length ? `<h2>Related Work</h2><ul>${relatedProjects.map((x) => `<li><a href="/work/${x.id}">${esc(x.title)}</a> — ${esc(x.summary)}</li>`).join('')}</ul>` : '')
    ),
  });
}

for (const post of b.BLOG_POSTS) {
  const path = `/blog/${post.slug}`;
  pages.push({
    path,
    priority: '0.75',
    changefreq: 'monthly',
    lastmod: post.date,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: [absUrl(post.coverImage)],
          datePublished: post.date,
          dateModified: post.date,
          articleSection: post.category,
          keywords: post.tags.join(', '),
          mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE}${path}` },
          author: { '@id': `${SITE}/#person`, '@type': 'Person', name: p.PROFILE.name, url: SITE },
          publisher: { '@id': `${SITE}/#person`, '@type': 'Person', name: p.PROFILE.name, url: SITE },
        },
        breadcrumbSchema([['Home', '/'], ['Blog', '/blog'], [post.title, path]]),
      ],
    },
    html: wrapSubpage(
      `${post.category} · ${post.date} · ${post.readingTime}`,
      post.title,
      post.subtitle,
      `<p>${esc(post.excerpt)}</p>` +
        post.sections
          .map(
            (sec) =>
              `<section><h2>${esc(sec.heading)}</h2>` +
              (sec.paragraphs || []).map((para) => `<p>${esc(para)}</p>`).join('') +
              (sec.bullets?.length ? `<ul>${sec.bullets.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : '') +
              (sec.code ? `<pre><code>${esc(sec.code.snippet)}</code></pre>` : '') +
              `</section>`
          )
          .join('') +
        `<p>Need help with your website? Hire a <a href="/freelance-web-developer-bangalore">freelance web developer in Bangalore</a> or remotely across <a href="/freelance-web-developer-india">India</a>.</p>`
    ),
  });
}

for (const project of p.PROJECTS) {
  const path = `/work/${project.id}`;
  pages.push({
    path,
    priority: '0.75',
    changefreq: 'yearly',
    lastmod: `${project.year}-01-01`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.summary,
          url: `${SITE}${path}`,
          ...(project.image ? { image: absUrl(project.image) } : {}),
          creator: { '@id': `${SITE}/#person` },
          dateCreated: project.year,
          keywords: project.tags.join(', '),
          sameAs: project.liveUrl,
        },
        breadcrumbSchema([['Home', '/'], ['Work', '/work'], [project.title, path]]),
      ],
    },
    html: wrapSubpage(
      `${project.index} · ${project.region} · ${project.year} · ${project.shortCategory}`,
      project.title,
      project.kicker,
      `<p>${esc(project.summary)}</p>` +
        `<h2>The Context</h2><p>${esc(project.problem)}</p>` +
        `<h2>The Solution</h2><p>${esc(project.solution)}</p><p>${esc(project.description)}</p>` +
        `<h2>The Outcome</h2><p>${esc(project.outcome)}</p>` +
        `<p><a href="${esc(project.liveUrl)}" rel="noopener noreferrer">Visit live site (${esc(project.domain)})</a> · <a href="/work">See all projects</a></p>`
    ),
  });
}

const template = fs.readFileSync('dist/index.html', 'utf8');

const injectPage = (meta, htmlBody, schemaObj, includeCanonical = true) => {
  const canonicalUrl = `${SITE}${meta.canonicalPath}`;
  const ogImg = absUrl(meta.ogImage);
  const headAdditions =
    PRERENDER_CSS +
    (includeCanonical ? `<link rel="canonical" href="${esc(canonicalUrl)}" />` : '') +
    `<meta property="og:url" content="${esc(canonicalUrl)}" />` +
    (schemaObj ? `<script type="application/ld+json">${JSON.stringify(schemaObj)}</script>` : '');

  return template
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(meta.title)}</title>`)
    .replace(/(name="description"\s+content=")[^"]*/, (_, a) => a + esc(meta.description))
    .replace(/(name="robots"\s+content=")[^"]*/, (_, a) => a + esc(meta.robots))
    .replace(/(property="og:type"\s+content=")[^"]*/, (_, a) => a + esc(meta.ogType))
    .replace(/(property="og:title"\s+content=")[^"]*/, (_, a) => a + esc(meta.title))
    .replace(/(property="og:description"\s+content=")[^"]*/, (_, a) => a + esc(meta.description))
    .replace(/(property="og:image"\s+content=")[^"]*/, (_, a) => a + esc(ogImg))
    .replace(/(property="og:image:alt"\s+content=")[^"]*/, (_, a) => a + esc(meta.ogImageAlt))
    .replace(/(name="twitter:title"\s+content=")[^"]*/, (_, a) => a + esc(meta.title))
    .replace(/(name="twitter:description"\s+content=")[^"]*/, (_, a) => a + esc(meta.description))
    .replace(/(name="twitter:image"\s+content=")[^"]*/, (_, a) => a + esc(ogImg))
    .replace(/(name="twitter:image:alt"\s+content=")[^"]*/, (_, a) => a + esc(meta.ogImageAlt))
    .replace('</head>', () => `${headAdditions}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${htmlBody}</div>`);
};

for (const page of pages) {
  const meta = seo.getRouteMeta(page.path);
  const html = injectPage(meta, page.html, page.schema, true);
  const outDir = page.path === '/' ? 'dist' : `dist${page.path}`;
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(`${outDir}/index.html`, html);
}

// Generate 404.html with noindex
const notFoundMeta = seo.getRouteMeta('/__404__');
fs.writeFileSync(
  'dist/404.html',
  injectPage(
    notFoundMeta,
    wrapSubpage(
      '404 · Not Found',
      'Page Not Found',
      'This page moved or does not exist.',
      `<p><a href="/">Back to home</a> · <a href="/services">Explore services</a> · <a href="/work">See portfolio</a></p>`
    ),
    null,
    false
  )
);

// Generate sitemap.xml (no trailing slashes on subpages, matching vercel.json)
const sitemapXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages
    .map(
      (page) =>
        `  <url><loc>${esc(SITE + page.path)}</loc><lastmod>${esc(page.lastmod)}</lastmod><changefreq>${page.changefreq}</changefreq><priority>${page.priority}</priority></url>`
    )
    .join('\n') +
  `\n</urlset>\n`;
fs.writeFileSync('dist/sitemap.xml', sitemapXml);

// Generate robots.txt welcoming search & AI retrieval crawlers
const robotsTxt = [
  'User-agent: *',
  'Allow: /',
  '',
  'User-agent: Googlebot',
  'Allow: /',
  '',
  'User-agent: Bingbot',
  'Allow: /',
  '',
  'User-agent: GPTBot',
  'Allow: /',
  '',
  'User-agent: OAI-SearchBot',
  'Allow: /',
  '',
  'User-agent: PerplexityBot',
  'Allow: /',
  '',
  'User-agent: ClaudeBot',
  'Allow: /',
  '',
  `Sitemap: ${SITE}/sitemap.xml`,
  '',
].join('\n');
fs.writeFileSync('dist/robots.txt', robotsTxt);

// Generate llms.txt for AI search / answer engines
const llmsTxt = [
  `# ${p.PROFILE.name} — Freelance Web Developer in Bangalore`,
  '',
  `> ${seo.HOME_DESC}`,
  '',
  `- Location: ${p.PROFILE.location}`,
  `- Experience: ${p.PROFILE.yearsExperience} (${p.PROFILE.websitesLive} live websites across India, UAE, Australia)`,
  `- Education: ${p.PROFILE.education}`,
  `- Contact: ${p.PROFILE.email} | ${p.PROFILE.phone}`,
  `- Profiles: ${p.PROFILE.socials.map((x) => `${x.label} (${x.url})`).join(', ')}`,
  '',
  '## Core Pages',
  `- [Home](${SITE}/): Overview, featured work, services, testimonials, process, FAQs`,
  `- [Freelance Web Developer in Bangalore](${SITE}/freelance-web-developer-bangalore): Local Bengaluru service page`,
  `- [Freelance Web Developer in India](${SITE}/freelance-web-developer-india): Remote India-wide service page`,
  `- [Work](${SITE}/work): Full portfolio archive (${p.PROJECTS.length} case studies)`,
  `- [Services](${SITE}/services): All 6 core services`,
  `- [About](${SITE}/about): Background, experience, and toolkit`,
  `- [Blog](${SITE}/blog): Practical guides on web dev, Shopify, WordPress, performance, and SEO`,
  '',
  '## Services',
  ...s.SERVICES.map((svc) => `- [${svc.title}](${SITE}/services/${svc.id}): ${svc.metaDescription}`),
  '',
  '## Selected Case Studies',
  ...p.PROJECTS.map((x) => `- [${x.title}](${SITE}/work/${x.id}) (${x.shortCategory}, ${x.region}): ${x.summary}`),
  '',
  '## Guides & Articles',
  ...b.BLOG_POSTS.map((post) => `- [${post.title}](${SITE}/blog/${post.slug}) (${post.date}): ${post.excerpt}`),
  '',
].join('\n');
fs.writeFileSync('dist/llms.txt', llmsTxt);

console.log(`SITE=${SITE}`);
console.log(`Prerendered ${pages.length} pages + 404.html, sitemap.xml, robots.txt, llms.txt`);
