export type BlogCategory =
  | 'WordPress Development'
  | 'Frontend Development'
  | 'JavaScript & React'
  | 'Web Design & UI/UX'
  | 'Website Performance'
  | 'SEO & Optimization'
  | 'Developer Tools'
  | 'Tutorials & Guides'
  | 'Developer Journey'
  | 'Experiments & Ideas';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'WordPress Development',
  'Frontend Development',
  'JavaScript & React',
  'Web Design & UI/UX',
  'Website Performance',
  'SEO & Optimization',
  'Developer Tools',
  'Tutorials & Guides',
  'Developer Journey',
  'Experiments & Ideas',
];

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: {
    language: string;
    filename: string;
    snippet: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: BlogCategory;
  tags: string[];
  date: string;
  readingTime: string;
  coverImage: string;
  featured?: boolean;
  editorialBadge: 'Editorial Guide' | 'Demo Technical Note';
  excerpt: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'hire-freelance-web-developer-bangalore',
    title: 'How to Hire a Freelance Web Developer in Bangalore',
    subtitle: 'What to check, ask and agree on before you pay an advance.',
    category: 'Tutorials & Guides',
    tags: ['Freelance', 'Bangalore', 'Hiring', 'Web Development'],
    date: '2026-12-23',
    readingTime: '4 min read',
    coverImage: '/images/blog/hire-freelance-web-developer-bangalore.webp',
    editorialBadge: 'Editorial Guide',
    excerpt:
      'A practical checklist for Bangalore startups and business owners choosing a freelance web developer—covering portfolios, scope, ownership, SEO basics, and post-launch care.',
    sections: [
      {
        id: 'check-work',
        heading: 'Check Live Work on Your Phone First',
        paragraphs: [
          'Screenshots rarely tell the full story. Open two or three live websites from a developer’s portfolio on your own phone over mobile data. Check how quickly the first screen loads, whether text is easy to read without pinching, and whether menus, forms, and WhatsApp or call buttons feel effortless to tap.',
          'Ask specifically which parts the developer designed or built themselves—layout, theme customisation, content upload, speed tuning, or ongoing maintenance—and ask if you can verify a past client project.',
        ],
        bullets: [
          'Test navigation, contact forms, and mobile menus at real thumb reach.',
          'Look for clean typography, consistent spacing, and zero horizontal overflow.',
          'Check whether the portfolio covers sites similar to yours (corporate, Shopify store, or WordPress CMS).',
        ],
      },
      {
        id: 'choose-platform',
        heading: 'Pick a Platform That Matches How Often You Edit',
        paragraphs: [
          'Before comparing quotes, decide who will update the site after launch. A Shopify store suits product-led e-commerce and multi-currency selling. WordPress with a clean Elementor layout works well when marketing teams update service pages, clinics, or listings regularly. A custom HTML, CSS, JavaScript, or React site fits focused brand sites that prioritise speed and bespoke interactions.',
          'A dependable freelancer recommends the platform that fits your business workflow—not just the one they happen to prefer for every client.',
        ],
      },
      {
        id: 'agree-scope',
        heading: 'Agree the Scope and Ownership in Writing',
        paragraphs: [
          'Most website delays happen because scope was discussed casually on a call instead of written down. A clear one-page scope protects both you and the developer and keeps timelines predictable.',
        ],
        bullets: [
          'Exact pages, features, integrations (forms, WhatsApp, payments, multilingual setup), and revision rounds included.',
          'Milestones tied to deliverables (wireframe/design approval, staging build, launch handover).',
          'Explicit ownership: the domain, hosting account, repository/code, CMS admin login, and media assets stay in your name.',
          'On-page SEO baseline included: titles, meta descriptions, clean URLs, canonicals, sitemap, and mobile responsiveness.',
          'What post-launch support covers—bug fixes, handover walkthrough, backups, or optional maintenance.',
        ],
      },
      {
        id: 'freelancer-or-agency',
        heading: 'Freelancer or Agency in Bengaluru?',
        paragraphs: [
          'A freelance web developer works best for focused business sites, Shopify storefronts, WordPress builds, and redesigns where direct communication matters. You speak straight to the person designing and coding the site, so feedback loops stay short and nothing disappears inside account-manager handoffs.',
          'An agency can make sense when a large campaign simultaneously requires dedicated copywriters, photographers, paid media buyers, and several engineers working in parallel.',
        ],
      },
      {
        id: 'questions-to-ask',
        heading: 'Five Questions Worth Asking on the Discovery Call',
        paragraphs: [
          'You do not need technical jargon to evaluate a developer well. Ask how they structure mobile layouts, how they handle backups and launch testing, who provides final copy and images, how they measure page speed, and how quickly they respond after the site goes live.',
          'Clear, plain-English answers are usually the strongest sign that the project itself will run smoothly.',
        ],
      },
    ],
  },
  {
    slug: 'wordpress-vs-custom-frontend-builds',
    title: 'WordPress with Elementor or a Custom HTML/CSS/JS Build?',
    subtitle: 'Choosing the right web architecture based on editing frequency, performance budget, and team ownership.',
    category: 'WordPress Development',
    tags: ['WordPress', 'Elementor', 'Architecture', 'CMS'],
    date: '2026-11-18',
    readingTime: '3 min read',
    coverImage: '/images/blog/wordpress-vs-custom-frontend-builds.webp',
    featured: true,
    editorialBadge: 'Editorial Guide',
    excerpt:
      'A practical decision framework from building both WordPress CMS websites and custom static frontends across healthcare, real estate, and corporate projects.',
    sections: [
      {
        id: 'when-wordpress-wins',
        heading: 'When WordPress & Elementor Fit Best',
        paragraphs: [
          'For teams publishing regular updates—such as property listings, clinic service changes, or seasonal promotions—WordPress paired with disciplined Elementor templates gives non-developers safe autonomy.',
          'The key is keeping widget nesting shallow and avoiding heavy multi-purpose plugin stacks that bloat CSS and DOM depth.',
        ],
        bullets: [
          'Frequent landing page or editorial publishing without developer bottlenecks.',
          'Structured service pages with reusable global style tokens.',
          'Straightforward client handover with clear role permissions.',
        ],
      },
      {
        id: 'when-custom-code-wins',
        heading: 'When a Custom Frontend Architecture Wins',
        paragraphs: [
          'When a brand site rarely changes copy week-to-week or requires bespoke spatial interactions, semantic HTML, modern CSS, and lightweight JavaScript deliver near-instant first paint and minimal maintenance overhead.',
        ],
        code: {
          language: 'css',
          filename: 'layout-tokens.css',
          snippet: `:root {
  --space-section: clamp(4rem, 7vw, 6.5rem);
  --measure-copy: 62ch;
}

.editorial-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) min(var(--measure-copy), 100%);
  gap: clamp(1.5rem, 3vw, 3.5rem);
}`,
        },
      },
      {
        id: 'decision-checklist',
        heading: 'Practical Architecture Checklist',
        paragraphs: [
          'Evaluate editing cadence, hosting simplicity, and long-term maintenance before selecting a stack. Never pick a CMS out of habit when a lightweight static build serves the business cleaner.',
        ],
      },
      {
        id: 'cost-and-care',
        heading: 'Think About Upkeep, Not Just the Build',
        paragraphs: [
          'WordPress needs regular core, theme and plugin updates plus backups. A static build has fewer moving parts, but content changes usually go through a developer. Ask who will do that work before you choose.',
        ],
      },
    ],
  },
  {
    slug: 'bilingual-multi-currency-shopify-uae',
    title: 'Bilingual & Multi-Currency Shopify Stores for the UAE & GCC',
    subtitle: 'Engineering English and Arabic RTL layouts alongside AED, QAR, SAR, and USD pricing clarity.',
    category: 'Tutorials & Guides',
    tags: ['Shopify', 'RTL', 'Multi-Currency', 'UAE'],
    date: '2026-11-10',
    readingTime: '3 min read',
    coverImage: '/images/blog/bilingual-multi-currency-shopify-uae.webp',
    editorialBadge: 'Editorial Guide',
    excerpt:
      'Key layout, directional CSS, and currency-formatting lessons from delivering luxury fragrance e-commerce storefronts in the UAE.',
    sections: [
      {
        id: 'rtl-logical-properties',
        heading: 'Use CSS Logical Properties From Day One',
        paragraphs: [
          'Supporting English (LTR) and Arabic (RTL) on the same Shopify theme breaks quickly when spacing relies on margin-left or text-align: left. Logical CSS properties adapt automatically when dir="rtl" activates.',
        ],
        code: {
          language: 'css',
          filename: 'rtl-logical.css',
          snippet: `.product-meta-row {
  padding-inline-start: 1rem;
  border-inline-start: 2px solid currentColor;
  text-align: start;
}`,
        },
      },
      {
        id: 'currency-ux',
        heading: 'Regional Currency Clarity Without Friction',
        paragraphs: [
          'Cross-border Gulf shoppers expect immediate price clarity in AED, QAR, SAR, or USD without surprises at checkout. Keep the language and currency selector accessible in the top header and mobile drawer.',
        ],
      },
      {
        id: 'test-both',
        heading: 'Test Both Languages Through to Checkout',
        paragraphs: [
          'Check product pages, cart and checkout in English and Arabic on a phone. Look for mirrored icons, clipped text, untranslated app widgets and prices that change format between steps.',
        ],
      },
    ],
  },
  {
    slug: 'speed-up-shopify-store-core-web-vitals',
    title: 'Improving Core Web Vitals on Content-Rich Shopify Storefronts',
    subtitle: 'Practical steps to protect LCP, CLS, and interaction responsiveness without stripping visual craft.',
    category: 'Website Performance',
    tags: ['Performance', 'Core Web Vitals', 'Shopify', 'LCP'],
    date: '2026-10-28',
    readingTime: '3 min read',
    coverImage: '/images/blog/speed-up-shopify-store-core-web-vitals.webp',
    editorialBadge: 'Editorial Guide',
    excerpt:
      'How image dimensions, font preloading, and disciplined third-party script loading keep hero sections crisp and fast on mobile connections.',
    sections: [
      {
        id: 'protect-lcp',
        heading: 'Prioritize the Above-the-Fold Hero Asset',
        paragraphs: [
          'Never lazy-load the primary hero image. Explicitly define width and height attributes to eliminate Cumulative Layout Shift (CLS) while preloading critical display fonts and converting heavy PNG banners to WebP.',
        ],
        code: {
          language: 'html',
          filename: 'hero-preload.html',
          snippet: `<img
  src="/images/hero-collection.webp"
  width="1440"
  height="900"
  fetchpriority="high"
  decoding="async"
  alt="Signature fragrance collection"
/>`,
        },
      },
      {
        id: 'audit-app-scripts',
        heading: 'Audit Third-Party Storefront Apps',
        paragraphs: [
          'Unused review widgets, chat overlays, and analytics pixels frequently dominate main-thread blocking time. Remove orphaned script tags whenever an app is uninstalled.',
        ],
      },
      {
        id: 'targets',
        heading: 'The Numbers to Aim For',
        paragraphs: [
          'Google rates a page as good when these are met for at least 75% of visits. INP replaced First Input Delay in March 2024.',
        ],
        bullets: [
          'Largest Contentful Paint: 2.5 seconds or less.',
          'Interaction to Next Paint: 200 milliseconds or less.',
          'Cumulative Layout Shift: 0.1 or less.',
        ],
      },
    ],
  },
  {
    slug: 'responsive-ergonomics-real-devices',
    title: 'Responsive Design That Works on Real Phones: Fluid Type & Tap Targets',
    subtitle: 'Moving beyond narrow desktop previews to build interfaces comfortable for real thumbs.',
    category: 'Frontend Development',
    tags: ['Responsive', 'CSS', 'Mobile-First', 'Accessibility'],
    date: '2026-10-15',
    readingTime: '2 min read',
    coverImage: '/images/blog/responsive-ergonomics-real-devices.webp',
    editorialBadge: 'Editorial Guide',
    excerpt:
      'Why clamp() typography, 44px minimum touch targets, and zero horizontal overflow matter more than decorative desktop animations.',
    sections: [
      {
        id: 'fluid-type-scale',
        heading: 'Fluid Typography Without Breakpoint Jumps',
        paragraphs: [
          'Using CSS clamp() creates smooth visual rhythm between 360px smartphones and 1440px monitors without jarring step changes.',
        ],
        code: {
          language: 'css',
          filename: 'fluid-type.css',
          snippet: `.display-headline {
  font-size: clamp(2.1rem, 4.8vw + 0.5rem, 4.5rem);
  line-height: 1.04;
  letter-spacing: -0.03em;
}`,
        },
      },
      {
        id: 'thumb-ergonomics',
        heading: 'Touch Targets & Form Ergonomics',
        paragraphs: [
          'Keep interactive navigation pills, filter chips, and accordion triggers at least 44px tall with generous spacing so mobile visitors never mis-tap.',
        ],
      },
      {
        id: 'mobile-first',
        heading: 'Why This Matters for Search',
        paragraphs: [
          'Google indexes the mobile version of a site, so content hidden or missing on phones can cost you visibility. Test on a real handset over mobile data, not only a resized browser window.',
        ],
      },
    ],
  },
  {
    slug: 'information-architecture-before-code',
    title: 'Information Architecture First: Why Structure Outlasts Visual Trends',
    subtitle: 'Applying BSc UX Design principles to wireframes, user flows, and navigation clarity.',
    category: 'Web Design & UI/UX',
    tags: ['UI/UX', 'Information Architecture', 'Wireframes'],
    date: '2026-10-02',
    readingTime: '3 min read',
    coverImage: '/images/blog/information-architecture-before-code.webp',
    editorialBadge: 'Editorial Guide',
    excerpt:
      'Why mapping user questions, service pages, and decision paths before opening a visual editor produces calmer, higher-converting, and better-ranking websites.',
    sections: [
      {
        id: 'map-questions',
        heading: 'Start With Visitor Questions, Not Sections',
        paragraphs: [
          'Every strong website answers four visitor questions within seconds: what you offer, who it is for, why it is credible, and how to take the next step.',
          'When you map those questions onto wireframes first, headlines get sharper, navigation gets shorter, and unnecessary decorative sections disappear before development ever starts.',
        ],
      },
      {
        id: 'restraint-in-ui',
        heading: 'Visual Restraint Creates Perceived Quality',
        paragraphs: [
          'Generous whitespace, clear typographic contrast, and consistent spacing make content feel effortless to scan on both desktop monitors and phones. Users judge clarity faster than they notice animation.',
        ],
      },
      {
        id: 'pages-and-search',
        heading: 'Give Each Search Intent Its Own Page',
        paragraphs: [
          'A visitor searching for Shopify store development should land on a dedicated page about Shopify development—not a generic homepage paragraph buried halfway down the scroll.',
          'Listing every core service, location, and case study alongside the exact question it answers creates both a clearer site menu and stronger internal linking for search engines.',
        ],
        bullets: [
          'One primary topic and H1 per URL.',
          'Descriptive internal anchor text between related services, case studies, and guides.',
          'Plain-language URL slugs without unnecessary dates or stop words.',
        ],
      },
    ],
  },
  {
    slug: 'on-page-seo-checklist-small-business-website',
    title: 'On-Page SEO Checklist for Business & Service Websites',
    subtitle: 'Semantic HTML, crawlable links, canonical tags, Open Graph metadata, and Schema.org JSON-LD in production.',
    category: 'SEO & Optimization',
    tags: ['SEO', 'Schema.org', 'Structured Data', 'Metadata'],
    date: '2026-09-20',
    readingTime: '4 min read',
    coverImage: '/images/blog/on-page-seo-checklist-small-business-website.webp',
    editorialBadge: 'Editorial Guide',
    excerpt:
      'A repeatable technical and on-page SEO checklist so search engines actually crawl, index, understand, and rank every service page on your business website.',
    sections: [
      {
        id: 'crawlability-and-links',
        heading: 'Make Every Page Crawlable With Real Links and a Sitemap',
        paragraphs: [
          'Search engines discover pages through standard HTML anchor tags (<a href="...">) and your XML sitemap. Interactive JavaScript buttons or clickable div cards look fine to humans but can leave important service pages, case studies, and blog posts completely orphaned from crawlers.',
          'Pair clean internal anchor links in your header, footer, and body copy with a live sitemap.xml referenced from robots.txt.',
        ],
        bullets: [
          'Use real <a href> elements for every route change—reserve <button> for modals and state toggles.',
          'Serve robots.txt at the domain root with an absolute Sitemap: URL.',
          'Return HTTP 404 (and noindex) for missing URLs rather than rendering the homepage with HTTP 200.',
        ],
      },
      {
        id: 'canonical-and-headings',
        heading: 'Unique Titles, Meta Descriptions, One H1 & Clean Canonicals',
        paragraphs: [
          'Every indexable route should resolve to a single canonical URL without trailing-slash duplicates or unreplaced environment variables. Write a unique title (around 50–60 characters) and meta description (around 140–160 characters) tailored to what that specific page delivers.',
          'Add Open Graph and Twitter Card tags with an absolute HTTPS image URL so links shared on WhatsApp, LinkedIn, and X render sharp previews.',
        ],
        code: {
          language: 'json',
          filename: 'person-schema.json',
          snippet: `{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Dheeraj Kumar",
  "jobTitle": "Web Developer & UI/UX Designer",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bengaluru",
    "addressCountry": "IN"
  }
}`,
        },
      },
      {
        id: 'structured-data-and-speed',
        heading: 'Add Accurate Schema.org Data & Fast WebP Images',
        paragraphs: [
          'Use JSON-LD structured data to clearly identify your business entity, services, articles, breadcrumbs, and FAQs. Keep every field honest and visible on the page—never add invented ratings or hidden keywords.',
          'Compress hero, project, and blog photography to WebP, set explicit width and height attributes to prevent layout shifts, and keep initial JavaScript bundles lean so mobile visitors see real content fast.',
        ],
      },
      {
        id: 'local-seo',
        heading: 'Local SEO for Bangalore Businesses',
        paragraphs: [
          'On-page fixes make your site eligible to rank; off-page trust signals decide how high you climb in competitive Bengaluru search results.',
        ],
        bullets: [
          'Set up and verify a Google Business Profile aligned with your exact services.',
          'Keep your name, location, email, and phone number identical across your site, LinkedIn, GitHub, and directories.',
          'Ask happy real clients for honest Google reviews and portfolio credits.',
          'Submit your sitemap in Google Search Console and Bing Webmaster Tools, then inspect indexing status after launch.',
        ],
      },
    ],
  },
  {
    slug: 'spatial-ui-patterns-in-modern-react',
    title: 'Engineering Spatial UI Transitions in React Without Heavy 3D Overhead',
    subtitle: 'Layering perspective, backdrop-filter, keyboard focus, and reduced-motion safeguards in ordinary browsers.',
    category: 'JavaScript & React',
    tags: ['React', 'TypeScript', 'Spatial UI', 'Motion'],
    date: '2026-12-04',
    readingTime: '2 min read',
    coverImage: '/images/blog/responsive-ergonomics-real-devices.webp',
    editorialBadge: 'Editorial Guide',
    excerpt:
      'Exploring how CSS 3D perspective, pointer parallax, and accessible React state create spatial depth at 60fps.',
    sections: [
      {
        id: 'css-depth-vs-webgl',
        heading: 'When CSS Perspective Beats Full WebGL Scenes',
        paragraphs: [
          'Text legibility, screen-reader accessibility, and mobile battery life stay pristine when interface panels use native DOM elements with GPU-composited transforms instead of rendering UI inside a canvas.',
        ],
        code: {
          language: 'tsx',
          filename: 'useReducedMotion.ts',
          snippet: `export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}`,
        },
      },
      {
        id: 'performance',
        heading: 'Keep Motion Cheap',
        paragraphs: [
          'Animate transform and opacity, avoid animating width or top, and test on a mid-range phone. Depth effects should never delay the content people came for.',
        ],
      },
    ],
  },
  {
    slug: 'developer-workflow-handoff-checklist',
    title: 'Design-to-Development Handoff: Tools & QA Routine Before Launch',
    subtitle: 'Practical pre-launch checks covering Adobe XD specs, responsive breakpoints, forms, SEO, and backups.',
    category: 'Developer Tools',
    tags: ['Adobe XD', 'QA', 'Launch Checklist', 'Workflow'],
    date: '2026-09-05',
    readingTime: '3 min read',
    coverImage: '/images/blog/hire-freelance-web-developer-bangalore.webp',
    editorialBadge: 'Editorial Guide',
    excerpt:
      'A pre-launch quality gate for verifying typography scale, form states, favicons, canonicals, OG tags, and backups before shipping any client website.',
    sections: [
      {
        id: 'pre-flight-qa',
        heading: 'Pre-Launch Quality Gate',
        paragraphs: [
          'Before pointing DNS or sharing a live URL, verify every interactive form state, 404 fallback, canonical tag, and mobile menu interaction across narrow phone, tablet, and desktop widths.',
        ],
        bullets: [
          'Test contact form validation, sending, success, and failure recovery states.',
          'Inspect browser console and network tabs for 404 images, fonts, or blocked scripts.',
          'Confirm keyboard Tab order, visible focus outlines, and Escape key behavior on modals.',
          'Verify robots.txt, sitemap.xml, canonical links, and social preview images resolve with HTTP 200.',
        ],
      },
      {
        id: 'after-launch',
        heading: 'After the Site Goes Live',
        paragraphs: [
          'Submit the sitemap in Google Search Console, confirm analytics is recording real pageviews, send a live test enquiry, and take a fresh backup. Recheck Search Console coverage and Core Web Vitals after a week to catch any crawl or mobile issues early.',
        ],
      },
    ],
  },
  {
    slug: 'bridging-ux-design-and-web-engineering',
    title: 'From BSc UX Design & Development to 100+ Live Websites',
    subtitle: 'Reflections on working across agency teams and freelance collaborations from Bengaluru.',
    category: 'Developer Journey',
    tags: ['Career', 'UX Design', 'Bengaluru', 'Freelance'],
    date: '2026-08-22',
    readingTime: '3 min read',
    coverImage: '/images/blog/hire-freelance-web-developer-bangalore.webp',
    editorialBadge: 'Editorial Guide',
    excerpt:
      'How formal UX foundations and five years across agency and product teams shaped a clarity-first approach to web engineering.',
    sections: [
      {
        id: 'agency-to-product',
        heading: 'Lessons Across Agency & Product Environments',
        paragraphs: [
          'Building websites across agency teams (Brandshark, Buzzzcraft, Shopamarketing) and product environments (Bova Technologies) taught me that healthcare clinics in Australia, fragrance houses in the UAE, and growing businesses in India all share one requirement: visitors need clarity immediately.',
          'Trends age quickly, heavy animations slow down mid-range phones, and cluttered menus quietly cost enquiries. Clear hierarchy, dependable speed, and honest copy outlast ornament every time.',
        ],
      },
      {
        id: 'working-together',
        heading: 'What That Means for Your Project',
        paragraphs: [
          'Holding a BSc in UX Design & Development means I think about user flows, wireframes, responsive breakpoints, accessibility, and SEO while designing—not as an afterthought after launch. You work directly with one person from first conversation to live site.',
        ],
      },
    ],
  },
  {
    slug: 'ambient-glass-material-experiment',
    title: 'Designing Subtle Light-First Glassmorphism That Stays Readable',
    subtitle: 'Balancing backdrop blur, specular hairline borders, and WCAG contrast on warm neutral canvases.',
    category: 'Experiments & Ideas',
    tags: ['Design System', 'Glassmorphism', 'Contrast', 'Spatial'],
    date: '2026-12-08',
    readingTime: '2 min read',
    coverImage: '/images/blog/information-architecture-before-code.webp',
    editorialBadge: 'Editorial Guide',
    excerpt:
      'A design experiment showing why warm off-white canvases (#F7F7F5), subtle translucency, and hairline borders outperform heavy neon blur.',
    sections: [
      {
        id: 'light-first-restraint',
        heading: 'Why Restraint Makes Glass Believable',
        paragraphs: [
          'Glass feels physical when paired with a quiet matte surface beneath it, a 1px specular top edge, and high-contrast ink (#101114) for effortless reading.',
        ],
        code: {
          language: 'css',
          filename: 'spatial-glass.css',
          snippet: `.glass-panel {
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(24px) saturate(160%);
  border: 1px solid rgba(16, 17, 20, 0.08);
  box-shadow:
    0 12px 36px -14px rgba(16, 17, 20, 0.09),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}`,
        },
      },
      {
        id: 'contrast',
        heading: 'Check Contrast Over the Busiest Background',
        paragraphs: [
          'WCAG AA asks for a 4.5:1 ratio for normal text and 3:1 for large text. Measure it where the backdrop is darkest or busiest, and provide a solid fallback.',
        ],
      },
    ],
  },
];
