export interface ServiceDetail {
  id: string;
  index: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  lead: string;
  body: string[];
  deliverables: string[];
  process: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
  relatedIds: string[];
  featuredProjectIds?: string[];
}

export const SERVICES: ServiceDetail[] = [
  {
    id: 'ui-ux-design',
    index: '01',
    title: 'UI/UX Design',
    h1: 'UI/UX Design for Websites in Bangalore',
    metaTitle: 'UI/UX Design Services in Bangalore | Dheeraj Kumar',
    metaDescription:
      'User-centred UI/UX design in Bengaluru: user flows, wireframes and Adobe XD prototypes that guide visitors to take action on your website.',
    summary: 'User-centered wireframes, interface systems, and visual prototypes crafted to guide visitors effortlessly.',
    lead: 'User-centred wireframes, interface systems and visual prototypes designed to guide visitors towards the action you want them to take.',
    body: [
      'Good design starts with understanding who is using the site and what they need to do. I plan user flows and page structure first, then move into wireframes and visual design, so the final interface is clear, consistent and easy to use.',
      'I hold a BSc in UX Design and Development, so my designs are made with development in mind. That makes the handoff smooth and keeps the finished website true to the design.',
    ],
    deliverables: [
      'User Flows & Site Structure',
      'Wireframes for Key Pages',
      'Adobe XD Clickable Prototypes',
      'Visual Hierarchy & Layout Systems',
      'Responsive Breakpoint Layouts',
      'Development-Ready Handoff',
    ],
    process: [
      { step: 'Understand', detail: 'Define your audience, goals, and the main actions visitors should take.' },
      { step: 'Structure', detail: 'Map user flows and create wireframes to agree on layout before visual design.' },
      { step: 'Design', detail: 'Design the interface system and build a prototype you can click through and review.' },
      { step: 'Refine & Hand Off', detail: 'Refine based on your feedback and prepare the design cleanly for development.' },
    ],
    faqs: [
      {
        q: 'What is the difference between UI and UX design?',
        a: 'UX design is about how a website works and flows for the user. UI design is how it looks. Good websites need both to work together.',
      },
      {
        q: 'Will I get a prototype before development starts?',
        a: 'Yes. I can provide wireframes and a clickable prototype so you can review the experience before anything is built.',
      },
      {
        q: 'Can the same person design and develop my website?',
        a: 'Yes. I do both, which keeps the finished website faithful to the design and avoids handoff problems.',
      },
    ],
    relatedIds: ['web-development', 'responsive-design', 'shopify-development'],
    featuredProjectIds: ['sbl-corp', 'firststage'],
  },
  {
    id: 'web-development',
    index: '02',
    title: 'Web Development',
    h1: 'Custom Web Development in Bangalore',
    metaTitle: 'Web Development Services in Bangalore | Dheeraj Kumar',
    metaDescription:
      'Custom website and web app development in Bengaluru: fast, responsive, SEO-ready builds for businesses in India, Australia and the UAE.',
    summary:
      'Custom websites and web apps for businesses — corporate sites, landing pages, and CMS-driven platforms — engineered for speed, reliability, and clean maintainability.',
    lead: 'Custom websites for businesses that need more than a template: corporate sites, landing pages, service platforms and content-driven websites that load fast and work on every device.',
    body: [
      'I build websites around what your business actually needs to do: explain what you offer, build trust and make it easy for visitors to get in touch or buy. Each build starts from a clear page structure and clean, semantic code, so the site stays quick, accessible and easy to maintain.',
      'With 5+ years of experience and 100+ live websites for clients in India, Australia and the UAE, I handle the work from structure and design handoff through front-end development, forms, testing and launch.',
    ],
    deliverables: [
      'Custom HTML5, CSS3 & JavaScript Builds',
      'Interactive Components & Navigation',
      'Contact & Enquiry Form Workflows',
      'Search-Friendly Markup & Metadata',
      'Performance, Accessibility & Cross-Browser QA',
      'Clean, Documented Codebase',
    ],
    process: [
      { step: 'Discover', detail: 'Talk through goals, audience, content, and deadlines so scope is clear.' },
      { step: 'Plan & Design', detail: 'Map structure and key pages, then agree look and feel before build.' },
      { step: 'Build & Test', detail: 'Build the site, connect forms and integrations, and test on real devices.' },
      { step: 'Launch & Support', detail: 'Take the site live, verify production behavior, and stay available post-launch.' },
    ],
    faqs: [
      {
        q: 'How long does a website take to build?',
        a: 'It depends on the number of pages and features. A focused business website usually takes a few weeks, while larger platforms take longer.',
      },
      {
        q: 'Will my website be SEO friendly?',
        a: 'Yes. I use semantic HTML, fast-loading pages, clean URLs, proper page titles and descriptions, and structured data.',
      },
      {
        q: 'Do you work with clients outside India?',
        a: 'Yes. I have delivered websites for clients in India, Australia and the UAE and work remotely across time zones.',
      },
    ],
    relatedIds: ['shopify-development', 'responsive-design', 'website-management'],
    featuredProjectIds: ['fifth-designs', 'maharshi'],
  },
  {
    id: 'shopify-development',
    index: '03',
    title: 'Shopify Development',
    h1: 'Shopify Developer in Bangalore',
    metaTitle: 'Shopify Developer in Bangalore | Store & Theme Development',
    metaDescription:
      'Shopify developer in Bengaluru building custom stores and themes with multi-language and multi-currency support, from design to launch.',
    summary:
      'End-to-end Shopify stores and custom themes — from design to launch — built to showcase products and convert visitors into customers.',
    lead: 'End-to-end Shopify stores and custom themes, from design to launch, built to showcase your products and turn visitors into customers.',
    body: [
      'A good Shopify store is more than a theme with products added. I set up the store structure, build or customise the theme, and shape product, collection and brand pages so shoppers can find what they want and check out without friction.',
      'I have built Shopify stores for fragrance brands in the UAE, including a bilingual English and Arabic store with multi-currency pricing. I can work from your design files or help shape the storefront from scratch.',
    ],
    deliverables: [
      'Custom Shopify Theme Development',
      'Product, Collection & Brand Pages',
      'Multi-Language (EN/AR) & Multi-Currency Setup',
      'Store Setup, Navigation & Launch',
      'Mobile-First Storefronts',
      'Search-Friendly Collection Structure',
    ],
    process: [
      { step: 'Discover', detail: 'Cover products, brand, target markets, and shopping flows.' },
      { step: 'Design & Structure', detail: 'Plan collections, navigation, and page layouts or match approved files.' },
      { step: 'Build the Store', detail: 'Develop the theme, configure products, languages, and currencies.' },
      { step: 'Test & Launch', detail: 'Test the complete shopping flow on mobile and desktop before launch.' },
    ],
    faqs: [
      {
        q: 'Can you build a Shopify theme from my design?',
        a: 'Yes. I can turn an approved design into a custom Shopify theme and replicate each page as designed.',
      },
      {
        q: 'Do you support Arabic and multiple currencies?',
        a: 'Yes. I have worked on a Shopify store with English and Arabic versions and pricing in AED, QAR, SAR, and USD.',
      },
      {
        q: 'Can you work with an existing Shopify store?',
        a: 'Yes. I can improve or extend an existing store with new pages, layout changes, or theme customisation.',
      },
    ],
    relatedIds: ['web-development', 'ui-ux-design', 'website-management'],
    featuredProjectIds: ['oud-alfaisal', 'house-of-favola'],
  },
  {
    id: 'responsive-design',
    index: '04',
    title: 'Responsive Design',
    h1: 'Responsive, Mobile-First Web Design',
    metaTitle: 'Responsive Web Design Services | Dheeraj Kumar, Bangalore',
    metaDescription:
      'Mobile-first responsive web design from Bengaluru: fluid layouts tested across desktops, tablets and smartphones for smooth usability.',
    summary: 'Fluid, mobile-first layouts tested across desktops, tablets, and smartphones for seamless usability.',
    lead: 'Fluid, mobile-first layouts tested across desktops, tablets and smartphones, so your website works properly wherever visitors open it.',
    body: [
      'Most visitors arrive on a phone, so I design and build for small screens first and scale up. Layouts, typography and navigation adapt smoothly, and touch targets are sized for real thumbs.',
      'I test across a range of devices and browsers before launch, and I can also fix responsive problems on an existing site that looks broken on mobile or tablet.',
    ],
    deliverables: [
      'Fluid Typography & Flexible Grids',
      'Mobile Navigation & Menus',
      'Touch-Friendly Buttons & Forms',
      'Cross-Device & Cross-Browser Testing',
      'Mobile Fixes for Existing Sites',
      'Optimized Image Loading',
    ],
    process: [
      { step: 'Audit', detail: 'Review existing or planned layouts across mobile, tablet, and desktop breakpoints.' },
      { step: 'Fluid System', detail: 'Structure fluid typography, grids, and touch-friendly controls.' },
      { step: 'Refine', detail: 'Test edge screen widths and eliminate horizontal overflow.' },
      { step: 'Verify', detail: 'Check interactions across browsers and real viewport sizes.' },
    ],
    faqs: [
      {
        q: 'Can you make my existing website mobile friendly?',
        a: 'Yes. I can review your current site and fix layout, navigation and usability problems on phones and tablets.',
      },
      {
        q: 'What does mobile-first mean?',
        a: 'It means designing for the smallest screens first and enhancing the layout for larger ones, keeping mobile fast and focused.',
      },
    ],
    relatedIds: ['web-development', 'ui-ux-design', 'website-management'],
    featuredProjectIds: ['complete-care-support', 'beginnings-early-learners'],
  },
  {
    id: 'cms-development',
    index: '05',
    title: 'CMS Development',
    h1: 'WordPress & CMS Website Development',
    metaTitle: 'WordPress & CMS Development in Bangalore | Dheeraj Kumar',
    metaDescription:
      'WordPress and CMS website development in Bengaluru with easy content management, speed optimisation and SEO-ready setup.',
    summary:
      'Tailored WordPress and other CMS-based websites with easy content management, speed optimization, and SEO readiness.',
    lead: 'Tailored WordPress and other CMS-based websites with easy content management, speed optimisation and SEO readiness.',
    body: [
      'If you want to update your own content without a developer, a CMS-based site is the right choice. I build WordPress websites, including custom Elementor layouts and theme customisation, so your team can edit pages confidently while the design stays consistent.',
      'I have delivered CMS-driven websites for real estate, healthcare, retail and care-service businesses. Each one is set up with a clean structure, sensible editing options and a proper handover.',
    ],
    deliverables: [
      'Custom WordPress Builds & Elementor',
      'Theme Customisation',
      'Easy-to-Edit Content Structure',
      'On-Page SEO Setup',
      'Speed Optimisation',
      'CMS Handover & Guidance',
    ],
    process: [
      { step: 'Plan Content Model', detail: 'Identify which pages and fields your team updates regularly.' },
      { step: 'Build CMS Layouts', detail: 'Develop clean WordPress / Elementor templates aligned with your brand.' },
      { step: 'Optimize & Secure', detail: 'Configure on-page SEO basics, speed checks, and sensible editing permissions.' },
      { step: 'Handover', detail: 'Walk through routine editing so your team can manage updates independently.' },
    ],
    faqs: [
      {
        q: 'Will I be able to edit my own pages?',
        a: 'Yes. I build the site so common changes such as text, images and new pages are simple, and I walk you through it at handover.',
      },
      {
        q: 'Do you customise existing WordPress themes?',
        a: 'Yes. I can customise a theme or build a bespoke layout depending on what your project needs.',
      },
    ],
    relatedIds: ['web-development', 'website-management', 'responsive-design'],
    featuredProjectIds: ['the-estates', 'rs-dental-group', 'rolys-mobiles'],
  },
  {
    id: 'website-management',
    index: '06',
    title: 'Website Management',
    h1: 'Website Maintenance & Management',
    metaTitle: 'Website Maintenance & Management Services | Dheeraj Kumar',
    metaDescription:
      'Ongoing website maintenance from Bengaluru: content updates, plugin maintenance, backups, security and speed checks to keep your site running smoothly.',
    summary:
      'Ongoing updates, backups, security hardening, and performance monitoring to keep your site running smoothly.',
    lead: 'Ongoing updates, backups, security hardening and performance monitoring to keep your website running smoothly.',
    body: [
      'A website needs regular care to stay secure, fast and accurate. I take care of the routine work, including content updates, plugin and software updates, backups and performance checks, so you can focus on your business.',
      'Whether I built your site or not, I can review it, fix issues and set up a simple maintenance routine.',
    ],
    deliverables: [
      'Content & Page Updates',
      'Plugin & Software Maintenance',
      'Backups & Uptime Checks',
      'Security Hardening',
      'Speed & Performance Checks',
      'Fixes for Broken Layouts or Forms',
    ],
    process: [
      { step: 'Review', detail: 'Audit current speed, security, backups, and any broken components.' },
      { step: 'Fix & Secure', detail: 'Resolve bugs and establish reliable backups and updates.' },
      { step: 'Maintain', detail: 'Handle routine updates and content changes promptly.' },
      { step: 'Monitor', detail: 'Track speed and uptime and catch issues early.' },
    ],
    faqs: [
      {
        q: 'Do you maintain websites you did not build?',
        a: 'Yes. I start with a review of the site and then take over routine maintenance.',
      },
      {
        q: 'What does website maintenance include?',
        a: 'Content updates, plugin and software updates, backups, security checks and performance checks.',
      },
    ],
    relatedIds: ['cms-development', 'web-development', 'responsive-design'],
    featuredProjectIds: ['1-heart-care', 'rs-dental-group'],
  },
];

export const LOCATION_PAGES = {
  'freelance-web-developer-bangalore': {
    path: '/freelance-web-developer-bangalore/',
    title: 'Hire a Freelance Web Developer in Bangalore | Dheeraj Kumar',
    h1: 'Freelance Web Developer in Bangalore',
    desc: 'Hire a freelance web developer in Bangalore for business websites, Shopify stores and WordPress. Direct communication, clear timelines, 100+ sites delivered.',
    lead: 'A Bengaluru-based freelance web developer for startups, small businesses and brands that want a fast, professional website without agency overhead.',
    body: [
      "I'm based in Bengaluru and work directly with business owners, founders and marketing teams. You speak to the person who designs and builds your site, so decisions are quick, nothing gets lost in handoffs and you always know where the project stands.",
      'Hiring a freelancer rather than an agency usually means more direct communication and a flexible way of working—ideal from a focused launch site to a multi-page company website or online store.',
      'With 5+ years of experience and 100+ live websites, I work across WordPress, Shopify and custom HTML, CSS and JavaScript, recommending the platform that fits your budget and goals.',
    ],
    included: [
      'Business websites and landing pages',
      'Shopify stores and theme customisation',
      'WordPress and CMS builds you can edit yourself',
      'UI/UX design and responsive layouts',
      'On-page SEO basics and structured data',
      'Maintenance and fixes for existing websites',
    ],
    projectIds: ['the-estates', 'rs-dental-group', 'sbl-corp'],
  },
  'freelance-web-developer-india': {
    path: '/freelance-web-developer-india/',
    title: 'Hire a Freelance Web Developer in India | Dheeraj Kumar',
    h1: 'Freelance Web Developer in India',
    desc: 'Freelance web developer in India for custom websites, Shopify stores and WordPress. Remote-friendly, serving clients across India, Australia and the UAE.',
    lead: 'Remote-first web development for businesses anywhere in India: custom websites, Shopify stores and WordPress, delivered by one dedicated developer.',
    body: [
      "I work with clients across India from my base in Bengaluru—whether you're in Mumbai, Delhi NCR, Hyderabad, Chennai, Pune or elsewhere—through calls, shared documents and clear milestones.",
      "Alongside Indian businesses, I've delivered websites for clients in Australia and the UAE, including a bilingual English and Arabic Shopify store with multi-currency pricing.",
      'You get one point of contact from discovery to launch: planning, design, development, testing and handover.',
    ],
    included: [
      'Custom business and corporate websites',
      'Shopify stores for Indian and international customers',
      'WordPress websites with easy content editing',
      'Responsive, mobile-first design',
      'Search-friendly structure and structured data',
      'Post-launch support and website management',
    ],
    projectIds: ['oud-alfaisal', 'rs-dental-group', 'fifth-designs'],
  },
} as const;
