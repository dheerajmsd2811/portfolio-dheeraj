export type ProjectCategory = 'Shopify' | 'Development' | 'UI/UX & Dev' | 'Design';
export type ProjectRegion = 'UAE' | 'India' | 'Australia';

export interface Project {
  id: string;
  index: string;
  featured: boolean;
  title: string;
  shortCategory: ProjectCategory;
  category: string;
  region: ProjectRegion;
  year: string;
  accent: string;
  posterBg: string;
  posterInk: string;
  posterSub: string;
  heroBg: string;
  heroInk: string;
  monogram: string;
  domain: string;
  kicker: string;
  image: string | null;
  preferTypographicPoster?: boolean;
  summary: string;
  description: string;
  role: string;
  problem: string;
  solution: string;
  outcome: string;
  highlights: { label: string; value: string }[];
  tags: string[];
  liveUrl: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  leftWord: string;
  rightWord: string;
  title: string;
  pillNote: string;
  summary: string;
  deliverables: string[];
  tilt: number;
  iconType: 'uiux' | 'webdev' | 'shopify' | 'responsive' | 'cms' | 'management';
}

export interface TestimonialItem {
  id: string;
  index: string;
  headline: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  avatarBg: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  actionLabel?: string;
  actionRoute?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location?: string;
  summary: string;
  tags: string[];
}

export const PROFILE = {
  name: 'Dheeraj Kumar',
  shortName: 'DHEERAJ',
  initials: 'DK',
  role: 'Web Developer & UI/UX Designer',
  location: 'Bengaluru, India',
  timezone: 'Asia/Kolkata',
  hoursLabel: 'Mon–Fri',
  hoursTime: '10:00 – 19:00 IST',
  email: 'dheerajmsd2404@gmail.com',
  phone: '+91 8074 887 687',
  phoneHref: 'tel:+918074887687',
  availability: 'Open for select projects',
  yearsExperience: '5+ Years',
  websitesLive: '100+',
  regionsCount: '3',
  education: 'BSc UX Design & Development',
  heroLine1: 'BUILT TO LOOK',
  heroLine2: 'SUSPICIOUSLY GOOD',
  heroBadges: [
    { label: 'Web & UI/UX', rotate: -7, top: '26%', left: '14%' },
    { label: 'Shopify & WordPress', rotate: 4, top: '8%', left: '50%' },
    { label: 'Bengaluru · Worldwide', rotate: -5, top: '66%', left: '66%' },
  ],
  marqueeItems: [
    'GOOD LOOKS INCLUDED',
    '100+ LIVE WEBSITES',
    'SHOPIFY & WORDPRESS',
    'UI/UX & FRONTEND',
    'INDIA · UAE · AUSTRALIA',
    'LET’S MAKE SENSE',
  ],
  aboutStatement:
    'I believe great websites need focus and craft. That’s why I keep my process sharp and hands-on, pairing UX structure with Shopify, WordPress, and frontend engineering—so every launch gets full attention.',
  aboutBadges: [
    { label: 'Structure first', rotate: -7, top: '20%', left: '14%' },
    { label: '100+ sites shipped', rotate: 6, top: '46%', left: '72%' },
    { label: 'Allergic to bloat', rotate: -5, top: '76%', left: '34%' },
  ],
  aboutLead:
    'I’m Dheeraj Kumar — a Bengaluru-based Web Developer & UI/UX Designer turning complex ideas into clear, fast, and memorable websites.',
  aboutParagraphs: [
    'Holding a Bachelor of Science in UX Design & Development, I bridge visual hierarchy with practical front-end, Shopify, and CMS engineering so websites look intentional and load reliably on every device.',
    'Over 5 years across product and agency teams (Bova Technologies, Shopamarketing, Buzzzcraft, Brandshark) and freelance collaborations, I’ve delivered 100+ live websites for fragrance, real estate, healthcare, retail, and enterprise clients across India, Australia, and the UAE.',
    'My focus stays consistent across every build: structured layout systems, responsive precision, clean CMS handoff, and thoughtful interactive details that serve the visitor rather than distract.',
  ],
  pillars: [
    {
      num: '01',
      title: 'Structure Before Pixels',
      detail: 'Information architecture, user flows, and clear content hierarchy come before styling or code.',
    },
    {
      num: '02',
      title: 'Design-to-Code Fidelity',
      detail: 'Formal UX training means prototypes translate directly into sharp, maintainable interfaces without handoff drift.',
    },
    {
      num: '03',
      title: 'Built to Own & Scale',
      detail: 'Mobile-first responsiveness, clean on-page SEO, fast load behavior, and intuitive CMS editing after launch.',
    },
  ],
  socials: [
    { label: 'GitHub', url: 'https://github.com/dheerajmsd2811', handle: '@dheerajmsd2811' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dheerajmsd/', handle: '/in/dheerajmsd' },
    { label: 'Instagram', url: 'https://instagram.com/dheeraj_klaus/', handle: '@dheeraj_klaus' },
    { label: 'Facebook', url: 'https://facebook.com/dheeraj2811/', handle: '/dheeraj2811' },
  ],
  portrait: '/images/dheeraj-portrait.webp',
  cutout: '/images/dheeraj-cutout.png',
} as const;

export const PROJECTS: Project[] = [
  {
    id: 'oud-alfaisal',
    index: '01',
    featured: true,
    title: 'Oud Alfaisal',
    shortCategory: 'Shopify',
    category: 'E-commerce · Fragrance',
    region: 'UAE',
    year: '2025',
    accent: '#C99A4E',
    posterBg: '#C8A570',
    posterInk: '#1E150A',
    posterSub: 'EN / AR · 4 Currencies',
    heroBg: 'linear-gradient(155deg, #2D2111 0%, #5F4621 55%, #B99254 100%)',
    heroInk: '#FFF6E8',
    monogram: 'OA',
    domain: 'oudalfaisalll.com',
    kicker: 'Bilingual Luxury Fragrance Storefront',
    image: '/images/projects/oud-alfaisal.webp',
    summary:
      'Bilingual English & Arabic Shopify storefront for a Gulf oud and fragrance house, featuring multi-currency pricing and curated gifting collections.',
    description:
      'Built the Oud Alfaisal Shopify store with English and Arabic versions, AED, QAR, SAR and USD currency support, and clearly organised collections for oud, perfumes, bakhoor, home fragrances, and gifting.',
    role: 'Shopify Storefront Developer',
    problem:
      'The brand needed a single luxury fragrance storefront serving both English and Arabic shoppers across Gulf and international markets with effortless regional currency clarity.',
    solution:
      'Engineered a bilingual English/Arabic Shopify architecture with seamless RTL switching, AED/QAR/SAR/USD currency support, and clean editorial collections for oud, bakhoor, and gifting.',
    outcome:
      'Live multi-language, multi-currency Shopify storefront operating smoothly across desktop and mobile shoppers across the GCC and beyond.',
    highlights: [
      { label: 'Languages', value: 'EN / AR' },
      { label: 'Currencies', value: '4 Live' },
      { label: 'Platform', value: 'Shopify' },
    ],
    tags: ['Shopify', 'E-commerce', 'Bilingual EN/AR', 'Multi-Currency'],
    liveUrl: 'https://oudalfaisalll.com/',
  },
  {
    id: 'house-of-favola',
    index: '02',
    featured: true,
    title: 'House of Favola',
    shortCategory: 'Shopify',
    category: 'Perfumery · Brand Story',
    region: 'UAE',
    year: '2025',
    accent: '#23344D',
    posterBg: '#23344D',
    posterInk: '#F9ECE2',
    posterSub: 'Story-Led Storefront',
    heroBg: 'linear-gradient(155deg, #1B293E 0%, #314869 55%, #C9B1A0 100%)',
    heroInk: '#FFF5EC',
    monogram: 'HF',
    domain: 'houseofavola.com',
    kicker: 'Editorial Perfumery E-commerce',
    image: '/images/projects/house-of-favola.webp',
    summary:
      'Story-led Shopify experience for a niche perfume house, pairing atmospheric editorial pages with a friction-free shopping flow.',
    description:
      'Developed the House of Favola Shopify site around its brand narrative, with dedicated pages for the perfumery, discovery sets, and upcoming collections alongside a streamlined cart experience.',
    role: 'Shopify Developer',
    problem:
      'A niche perfumery needed expressive editorial storytelling space without compromising a direct, frictionless checkout journey for discovery sets and signature scents.',
    solution:
      'Structured narrative-driven storefront pages pairing atmospheric photography and typography with a streamlined collection browser and cart flow.',
    outcome:
      'Launched a refined UAE perfumery storefront balancing brand storytelling with intuitive e-commerce discovery.',
    highlights: [
      { label: 'Region', value: 'UAE' },
      { label: 'Focus', value: 'Editorial UX' },
      { label: 'Platform', value: 'Shopify' },
    ],
    tags: ['Shopify', 'Brand Storytelling', 'Theme Setup', 'Mobile-First'],
    liveUrl: 'https://houseofavola.com/',
  },
  {
    id: 'fifth-designs',
    index: '03',
    featured: true,
    title: 'Fifth Designs',
    shortCategory: 'Development',
    category: 'Creative Agency',
    region: 'UAE',
    year: '2024',
    accent: '#D9AE59',
    posterBg: '#161616',
    posterInk: '#F5E7C8',
    posterSub: 'UAE Agency Platform',
    heroBg: 'linear-gradient(155deg, #0D0D0D 0%, #24211B 65%, #7C6231 100%)',
    heroInk: '#FFF4DF',
    monogram: 'FD',
    domain: 'fifthdesigns.com/ae',
    kicker: 'Creative & Technology Partner',
    image: '/images/projects/fifth-designs.webp',
    summary:
      'Agency website for Fifth Designs’ UAE presence, presenting multidisciplinary services, case studies, and direct client enquiry paths.',
    description:
      'Worked on the Fifth Designs UAE website, structuring its services, portfolio case studies, and contact flow into a crisp, high-contrast responsive experience for prospective clients.',
    role: 'Web Developer',
    problem:
      'Fifth Designs needed a sharp regional UAE web presence capable of presenting multidisciplinary services and case studies cleanly across devices.',
    solution:
      'Structured high-contrast service sections, clear case study architecture, and responsive enquiry paths with disciplined visual hierarchy.',
    outcome:
      'Live regional agency platform elevating credibility and client inquiry clarity across desktop and mobile.',
    highlights: [
      { label: 'Market', value: 'UAE' },
      { label: 'Format', value: 'Multi-Page' },
      { label: 'Build', value: 'Responsive' },
    ],
    tags: ['Web Development', 'Agency', 'Responsive', 'UI Engineering'],
    liveUrl: 'https://fifthdesigns.com/ae/',
  },
  {
    id: 'sbl-corp',
    index: '04',
    featured: true,
    title: 'SBL Corp',
    shortCategory: 'UI/UX & Dev',
    category: 'Enterprise · AI Systems',
    region: 'India',
    year: '2024',
    accent: '#6FCF44',
    posterBg: '#0E2433',
    posterInk: '#ECFBF0',
    posterSub: 'UI/UX & Corporate Build',
    heroBg: 'linear-gradient(155deg, #081520 0%, #0E2A3D 60%, #1F6B54 100%)',
    heroInk: '#F0FFF5',
    monogram: 'SB',
    domain: 'sblcorp.com',
    kicker: 'Enterprise Digital Architecture',
    image: '/images/projects/sbl-corp.webp',
    summary:
      'End-to-end UI/UX architecture and corporate web platform built for enterprise credibility, division discovery, and cross-device reach.',
    description:
      'Designed the complete visual structure and production website for SBL Corp, balancing authoritative enterprise storytelling with intuitive navigation across service divisions and inquiry touchpoints.',
    role: 'UI/UX Designer & Web Developer',
    problem:
      'An enterprise organization with multiple AI and transformation divisions needed a cohesive visual system and effortless navigation for global partners.',
    solution:
      'Architected end-to-end UI/UX wireframes and built the responsive corporate site around structured division pathways, trust metrics, and clear inquiry CTAs.',
    outcome:
      'Delivered a unified enterprise corporate website serving visitors cleanly across desktop and mobile.',
    highlights: [
      { label: 'Scope', value: 'UI/UX + Dev' },
      { label: 'Sector', value: 'Enterprise' },
      { label: 'Reach', value: 'Global' },
    ],
    tags: ['UI/UX Design', 'Website Development', 'Enterprise', 'Responsive'],
    liveUrl: 'https://sblcorp.com/',
  },
  {
    id: 'rs-dental-group',
    index: '05',
    featured: true,
    title: 'RS Dental Group',
    shortCategory: 'Development',
    category: 'Healthcare · Clinics',
    region: 'Australia',
    year: '2024',
    accent: '#0A74C0',
    posterBg: '#0A74C0',
    posterInk: '#FFFFFF',
    posterSub: 'Patient Booking UX',
    heroBg: 'linear-gradient(155deg, #063C66 0%, #0A74C0 60%, #4FB0E8 100%)',
    heroInk: '#F5FBFF',
    monogram: 'RS',
    domain: 'rsdentalgroup.com.au',
    kicker: 'Multi-Location Dental Practice',
    image: '/images/projects/rs-dental-group.webp',
    summary:
      'Patient-centered WordPress website for RS Dental Group in Australia with clear treatment categories, clinic details, and direct appointment booking.',
    description:
      'Designed a welcoming, accessible multi-location dental clinic website making treatments, clinic hours, and appointment inquiries effortless for patients on mobile and desktop.',
    role: 'WordPress Developer',
    problem:
      'Patients visiting clinic websites often struggle to quickly locate specific treatments, addresses, phone numbers, and booking actions on mobile.',
    solution:
      'Created a calm, high-trust WordPress layout featuring persistent location headers, structured treatment pages, and frictionless booking pathways.',
    outcome:
      'Live Australian dental group site built for clarity, warmth, and quick mobile patient access.',
    highlights: [
      { label: 'Locations', value: '2 Clinics' },
      { label: 'Region', value: 'Australia' },
      { label: 'Platform', value: 'WordPress' },
    ],
    tags: ['WordPress', 'Healthcare', 'Accessibility', 'SEO Basics'],
    liveUrl: 'https://rsdentalgroup.com.au/',
  },
  {
    id: 'rolys-mobiles',
    index: '06',
    featured: true,
    title: "Roly's Mobiles",
    shortCategory: 'Development',
    category: 'Retail · Telecom',
    region: 'Australia',
    year: '2024',
    accent: '#F29F05',
    posterBg: '#F29F05',
    posterInk: '#10243C',
    posterSub: 'Retail & Device Services',
    heroBg: 'linear-gradient(155deg, #0F3761 0%, #165594 55%, #DF910A 100%)',
    heroInk: '#FFF9EC',
    monogram: 'RM',
    domain: 'rolysmobiles.com.au',
    kicker: 'Local Telecom Partner & Repairs',
    image: '/images/projects/rolys-mobiles.webp',
    summary:
      'Conversion-oriented retail and mobile service website built for quick local browsing across Shepparton and Cobram stores.',
    description:
      'Crafted a sharp, easy-to-navigate retail website highlighting Telstra plans, devices, repair offerings, and immediate store contact details.',
    role: 'WordPress & Elementor Developer',
    problem:
      'Local retail and repair customers look for fast answers on devices, services, and immediate store phone numbers without hunting through menus.',
    solution:
      'Built a focused WordPress and Elementor site structuring devices, services, and multi-store contact links for fast mobile scanning.',
    outcome:
      'Live Australian retail platform built for quick local discovery and direct store inquiries.',
    highlights: [
      { label: 'Stores', value: '2 AU Towns' },
      { label: 'Builder', value: 'Elementor' },
      { label: 'Focus', value: 'Local SEO' },
    ],
    tags: ['WordPress', 'Elementor', 'Retail', 'Conversion UX'],
    liveUrl: 'https://rolysmobiles.com.au/',
  },
  {
    id: 'beginnings-early-learners',
    index: '07',
    featured: false,
    title: 'Beginnings Early Learners',
    shortCategory: 'Design',
    category: 'Early Education',
    region: 'Australia',
    year: '2024',
    accent: '#37737B',
    posterBg: '#EBD9C8',
    posterInk: '#254C52',
    posterSub: 'Parent-Friendly UX',
    heroBg: 'linear-gradient(155deg, #275359 0%, #3F7A82 65%, #D9BCA6 100%)',
    heroInk: '#FFF7F0',
    monogram: 'BE',
    domain: 'beginningsearlylearners.com.au',
    kicker: 'Early Childhood Education',
    image: '/images/projects/beginnings-early-learners.webp',
    summary:
      'Warm, parent-friendly website design showcasing early learning programs, spaces, and effortless tour booking.',
    description:
      'Created an inviting layout highlighting curriculum, learning environments, and straightforward enrolment and tour inquiries for parents.',
    role: 'UI/UX & Web Designer',
    problem:
      'Parents evaluating early learning centres want warmth, clear curriculum details, and an effortless way to book a centre tour.',
    solution:
      'Designed an approachable, playful responsive layout organising centres, curriculum info, and direct tour requests.',
    outcome:
      'Live Australian early childhood design anchored in clarity and family warmth.',
    highlights: [
      { label: 'Region', value: 'Australia' },
      { label: 'Focus', value: 'UI/UX Design' },
      { label: 'Audience', value: 'Families' },
    ],
    tags: ['Website Design', 'UI/UX', 'Responsive'],
    liveUrl: 'https://beginningsearlylearners.com.au/',
  },
  {
    id: 'complete-care-support',
    index: '08',
    featured: false,
    title: 'Complete Care Support',
    shortCategory: 'Development',
    category: 'Community Care',
    region: 'Australia',
    year: '2024',
    accent: '#0E7985',
    posterBg: '#0E7985',
    posterInk: '#F4FBF6',
    posterSub: 'Accessible Care Platform',
    heroBg: 'linear-gradient(155deg, #094D54 0%, #0E7985 60%, #62A347 100%)',
    heroInk: '#F6FFF8',
    monogram: 'CC',
    domain: 'completecaresupportservices.au',
    kicker: 'NDIS & Support Services Platform',
    image: '/images/projects/complete-care.webp',
    summary:
      'Dedicated support services web platform built for trust, accessible readability, and fast mobile navigation.',
    description:
      'Developed a clean, responsive service website enabling participants and families to review support options and request quotes smoothly.',
    role: 'Web Developer',
    problem:
      'Support seekers and families need calm hierarchy, readable typography, and direct contact paths without visual clutter.',
    solution:
      'Built an accessible responsive WordPress platform structuring care services, NDIS guidance, and clear call/quote CTAs.',
    outcome:
      'Live Australian support platform designed for speed, accessibility, and mobile ease.',
    highlights: [
      { label: 'Region', value: 'Australia' },
      { label: 'Focus', value: 'Accessibility' },
      { label: 'Platform', value: 'WordPress' },
    ],
    tags: ['Website Development', 'Accessibility', 'Responsive'],
    liveUrl: 'https://completecaresupportservices.au/',
  },
  {
    id: 'the-estates',
    index: '09',
    featured: false,
    title: 'The Estates',
    shortCategory: 'Development',
    category: 'Real Estate',
    region: 'India',
    year: '2023',
    accent: '#2D6A4F',
    posterBg: '#2D5A45',
    posterInk: '#F5EFE3',
    posterSub: 'Luxury Property Showcase',
    heroBg: 'linear-gradient(155deg, #1B3B2D 0%, #2D5A45 65%, #8A9A5B 100%)',
    heroInk: '#F7F3EA',
    monogram: 'TE',
    domain: 'theestates.in',
    kicker: 'Architectural Real Estate Showcase',
    image: null,
    preferTypographicPoster: true,
    summary:
      'Custom real estate showcase crafted for 50-acre plotted living, architectural storytelling, and qualified buyer inquiries.',
    description:
      'Created a structured, visually driven WordPress and Elementor experience for The Estates highlighting masterplan plots, metrics, and direct consultation forms.',
    role: 'WordPress & Elementor Developer',
    problem:
      'Luxury property presentations need calm editorial breathing room alongside crisp plot specifications and direct buyer inquiry forms.',
    solution:
      'Built a custom WordPress and Elementor showcase emphasizing property stories, visual atmosphere, and easy client content updates.',
    outcome:
      'Live real estate showcase driving structured buyer inquiries across desktop and mobile.',
    highlights: [
      { label: 'Scale', value: '172 Plots' },
      { label: 'Area', value: '50 Acres' },
      { label: 'Platform', value: 'WordPress' },
    ],
    tags: ['WordPress', 'Elementor', 'Real Estate'],
    liveUrl: 'https://theestates.in/',
  },
  {
    id: 'maharshi',
    index: '10',
    featured: false,
    title: 'Maharshi',
    shortCategory: 'Development',
    category: 'Industrial Systems',
    region: 'India',
    year: '2023',
    accent: '#D1453B',
    posterBg: '#C84336',
    posterInk: '#FFF5F0',
    posterSub: 'Global Industrial Platform',
    heroBg: 'linear-gradient(155deg, #331817 0%, #7E2720 60%, #D1453B 100%)',
    heroInk: '#FFF6F2',
    monogram: 'MA',
    domain: 'maharshi.com',
    kicker: 'Industrial Systems & Brand',
    image: null,
    preferTypographicPoster: true,
    summary:
      'Responsive corporate platform structured for industrial product discovery and consistent global brand presentation.',
    description:
      'Developed and launched the Maharshi corporate web presence with clear information architecture, clean typography, and reliable mobile performance.',
    role: 'Frontend & Web Developer',
    problem:
      'Industrial catalogs often overwhelm visitors with dense navigation and clunky mobile layouts.',
    solution:
      'Built a crisp semantic HTML/CSS platform with clear product discovery paths and responsive typography.',
    outcome:
      'Consistent global corporate web presence running smoothly across desktop and mobile devices.',
    highlights: [
      { label: 'Reach', value: 'Global' },
      { label: 'Stack', value: 'HTML / CSS' },
      { label: 'Sector', value: 'Industrial' },
    ],
    tags: ['Website Development', 'HTML / CSS', 'Responsive'],
    liveUrl: 'https://maharshi.com/',
  },
  {
    id: 'firststage',
    index: '11',
    featured: false,
    title: 'Firststage',
    shortCategory: 'UI/UX & Dev',
    category: 'Business & Advisory',
    region: 'India',
    year: '2023',
    accent: '#E03D2E',
    posterBg: '#1E2A3A',
    posterInk: '#F7F1E8',
    posterSub: 'UX Planning & Web Build',
    heroBg: 'linear-gradient(155deg, #161F2B 0%, #2C4159 60%, #B83D32 100%)',
    heroInk: '#FFF7F2',
    monogram: 'FS',
    domain: 'firststage.in',
    kicker: 'Modern Brand & Web Build',
    image: null,
    preferTypographicPoster: true,
    summary:
      'UI/UX design and full website build giving Firststage a clear, conversion-ready digital presence.',
    description:
      'Combined UX planning and front-end engineering to deliver a responsive corporate website tailored to Firststage’s advisory clients.',
    role: 'UI/UX Designer & Frontend Developer',
    problem:
      'Firststage needed a structured digital presence translating complex business and audit services into clear client journeys.',
    solution:
      'Paired UX architecture with responsive HTML, CSS, and JavaScript execution for a focused, readable build.',
    outcome:
      'Live brand website built from initial wireframes through responsive production.',
    highlights: [
      { label: 'Scope', value: 'UX + Dev' },
      { label: 'Region', value: 'India' },
      { label: 'Stack', value: 'JS / CSS' },
    ],
    tags: ['UI/UX Design', 'Web Development', 'JavaScript'],
    liveUrl: 'https://firststage.in/',
  },
  {
    id: '1-heart-care',
    index: '12',
    featured: false,
    title: '1 Heart Care Services',
    shortCategory: 'Development',
    category: 'Disability Care',
    region: 'Australia',
    year: '2024',
    accent: '#7E57C2',
    posterBg: '#5C3D99',
    posterInk: '#FAF5FF',
    posterSub: 'Accessible WordPress Site',
    heroBg: 'linear-gradient(155deg, #321F5A 0%, #5C3D99 60%, #9F7AEA 100%)',
    heroInk: '#FBF8FF',
    monogram: '1H',
    domain: '1heartcare.com.au',
    kicker: 'Disability & Community Care',
    image: null,
    preferTypographicPoster: true,
    summary:
      'Compassionate community care website focused on trust, calm readability, and accessible family contact.',
    description:
      'Structured a warm, readable WordPress website helping families explore support services and reach care coordinators effortlessly.',
    role: 'WordPress Developer',
    problem:
      'Community care sites need to convey genuine warmth, legible hierarchy, and effortless accessibility for every visitor.',
    solution:
      'Delivered a clean WordPress experience grounded in calm typography, clear service breakdowns, and simple inquiry flows.',
    outcome:
      'Accessible Australian community care platform built for trust and effortless navigation.',
    highlights: [
      { label: 'Region', value: 'Australia' },
      { label: 'Focus', value: 'Accessibility' },
      { label: 'Platform', value: 'WordPress' },
    ],
    tags: ['WordPress', 'Accessibility', 'Web Design'],
    liveUrl: 'https://1heartcare.com.au/',
  },
];

export const SHOWCASE_REEL = [
  {
    id: 'reel-1',
    projectId: 'oud-alfaisal',
    title: 'Oud Alfaisal',
    label: 'Bilingual Shopify',
    bg: '#C8A570',
    ink: '#1E150A',
    image: '/images/projects/oud-alfaisal.webp',
  },
  {
    id: 'reel-2',
    projectId: 'house-of-favola',
    title: 'House of Favola',
    label: 'Perfumery Story',
    bg: '#F2E3D4',
    ink: '#23344D',
    image: '/images/projects/house-of-favola.webp',
  },
  {
    id: 'reel-3',
    projectId: 'fifth-designs',
    title: 'Fifth Designs',
    label: 'UAE Agency',
    bg: '#161616',
    ink: '#F5E7C8',
    image: '/images/projects/fifth-designs.webp',
  },
  {
    id: 'reel-4',
    projectId: 'sbl-corp',
    title: 'SBL Corp',
    label: 'Enterprise AI',
    bg: '#0E2433',
    ink: '#ECFBF0',
    image: '/images/projects/sbl-corp.webp',
  },
  {
    id: 'reel-5',
    projectId: 'rs-dental-group',
    title: 'RS Dental Group',
    label: 'Healthcare UX',
    bg: '#0A74C0',
    ink: '#FFFFFF',
    image: '/images/projects/rs-dental-group.webp',
  },
  {
    id: 'reel-6',
    projectId: 'rolys-mobiles',
    title: "Roly's Mobiles",
    label: 'Retail & Telecom',
    bg: '#F29F05',
    ink: '#10243C',
    image: '/images/projects/rolys-mobiles.webp',
  },
  {
    id: 'reel-7',
    projectId: 'beginnings-early-learners',
    title: 'Beginnings Early',
    label: 'Education Design',
    bg: '#EBD9C8',
    ink: '#254C52',
    image: '/images/projects/beginnings-early-learners.webp',
  },
  {
    id: 'reel-8',
    projectId: 'complete-care-support',
    title: 'Complete Care',
    label: 'Support Platform',
    bg: '#0E7985',
    ink: '#F4FBF6',
    image: '/images/projects/complete-care.webp',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ui-ux-design',
    index: '01',
    leftWord: 'UI/UX',
    rightWord: 'DESIGN',
    title: 'UI/UX Design',
    pillNote: 'Flows & prototypes before a single line of code',
    summary: 'User-centered wireframes, visual systems, and clickable Adobe XD prototypes designed to guide visitors smoothly.',
    deliverables: ['User Flows', 'Wireframes', 'Adobe XD Prototypes', 'Visual Hierarchy'],
    tilt: -3,
    iconType: 'uiux',
  },
  {
    id: 'web-development',
    index: '02',
    leftWord: 'WEB',
    rightWord: 'DEVELOPMENT',
    title: 'Web Development',
    pillNote: 'Fast, clean builds — zero mystery templates',
    summary: 'Custom business websites, corporate platforms, and landing pages engineered with semantic HTML, CSS, and JavaScript.',
    deliverables: ['HTML5 / CSS3 / JS', 'Interactive UI', 'Form Workflows', 'On-Page SEO'],
    tilt: 2.5,
    iconType: 'webdev',
  },
  {
    id: 'shopify-development',
    index: '03',
    leftWord: 'SHOPIFY',
    rightWord: 'STORES',
    title: 'Shopify Development',
    pillNote: 'EN/AR bilingual & multi-currency ready',
    summary: 'End-to-end Shopify storefronts and theme customizations built to showcase collections and convert across global markets.',
    deliverables: ['Custom Themes', 'Product Collections', 'EN/AR RTL Setup', 'Multi-Currency'],
    tilt: -2.5,
    iconType: 'shopify',
  },
  {
    id: 'responsive-design',
    index: '04',
    leftWord: 'RESPONSIVE',
    rightWord: 'DESIGN',
    title: 'Responsive Design',
    pillNote: 'Tested on real screens, real thumbs',
    summary: 'Fluid, mobile-first layouts tuned across smartphones, tablets, and wide monitors so nothing breaks or overflows.',
    deliverables: ['Fluid Grids', 'Mobile Navigation', 'Touch Ergonomics', 'Cross-Browser QA'],
    tilt: 3,
    iconType: 'responsive',
  },
  {
    id: 'cms-development',
    index: '05',
    leftWord: 'CMS &',
    rightWord: 'WORDPRESS',
    title: 'CMS Development',
    pillNote: 'Edit your own site without breaking it',
    summary: 'Tailored WordPress and Elementor builds structured cleanly for effortless team edits, speed, and search visibility.',
    deliverables: ['Custom WordPress', 'Elementor Layouts', 'SEO Setup', 'CMS Handover'],
    tilt: -2,
    iconType: 'cms',
  },
  {
    id: 'website-management',
    index: '06',
    leftWord: 'SITE',
    rightWord: 'MANAGEMENT',
    title: 'Website Management',
    pillNote: 'Backups, updates & calm nights',
    summary: 'Ongoing content updates, plugin care, backups, security hardening, and speed checks so your site stays sharp post-launch.',
    deliverables: ['Content Updates', 'Plugin Care', 'Backups & Uptime', 'Speed Checks'],
    tilt: 2.5,
    iconType: 'management',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'chaital-shah',
    index: '01',
    headline: 'A genuine game-changer for our online presence.',
    author: 'Chaital Shah',
    role: 'CEO',
    company: 'Buzzzcraft',
    initials: 'CS',
    avatarBg: '#141414',
    quote:
      'Working with Dheeraj was a game-changer for our online presence. His expertise and creativity transformed our website into a user-friendly, visually stunning platform that perfectly aligns with our brand. Exceptional work and timely delivery.',
  },
  {
    id: 'ashok-s',
    index: '02',
    headline: 'Creativity that elevates the whole team.',
    author: 'Ashok S',
    role: 'WordPress Designer',
    company: 'Shopamarketing',
    initials: 'AS',
    avatarBg: '#23344D',
    quote:
      'Working alongside Dheeraj has been an absolute pleasure. His dedication and work ethic are truly commendable. Not only is Dheeraj a hard worker, but his creativity shines through in every task he undertakes—swiftly grasping new concepts and elevating our collective work.',
  },
  {
    id: 'bhargav',
    index: '03',
    headline: 'Sleek, responsive, and beyond expectations.',
    author: 'Bhargav',
    role: 'Designer',
    company: 'ABC Tech Solutions',
    initials: 'BH',
    avatarBg: '#0E7985',
    quote:
      'Dheeraj surpassed our expectations in web development. His attention to detail, problem-solving skills, and commitment to excellence resulted in a sleek, responsive website that truly represents the quality of our products.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'cost-bangalore',
    question: 'How much does a website cost in Bangalore?',
    answer:
      'It depends on the number of pages, the platform and features such as payments or bookings. Send me those details and I’ll reply with a quote for your project.',
  },
  {
    id: 'freelancer-vs-agency',
    question: 'Why hire a freelance web developer instead of an agency?',
    answer:
      'You talk to the person who designs and builds your site, so decisions are quicker and nothing gets lost between teams.',
  },
  {
    id: 'freelance-availability',
    question: 'Are you available for freelance projects right now?',
    answer:
      'Yep! I take on freelance websites, Shopify stores, WordPress builds, and UI/UX work. Hit “Let’s Talk” or email dheerajmsd2404@gmail.com and tell me what you’re building.',
  },
  {
    id: 'remote-regions',
    question: 'Do you only work with clients in Bengaluru?',
    answer:
      'Nope. I’m based in Bengaluru, India, and I’ve shipped 100+ live websites for clients across India, Australia, and the UAE—working comfortably across time zones.',
    actionLabel: 'See all projects',
    actionRoute: '/work',
  },
  {
    id: 'platforms-stack',
    question: 'What platforms do you actually build on?',
    answer:
      'Shopify for online stores (including bilingual EN/AR and multi-currency setups), WordPress + Elementor for flexible CMS sites, and clean HTML, CSS, JavaScript, and React for custom builds.',
  },
  {
    id: 'ui-ux-vs-dev',
    question: 'Can one person handle both design and development?',
    answer:
      'That’s kind of my whole thing. With a BSc in UX Design & Development, I map user flows, wireframes, and Adobe XD prototypes—then build the production site myself so nothing gets lost in handoff.',
    actionLabel: 'More about me',
    actionRoute: '/about',
  },
  {
    id: 'shopify-arabic',
    question: 'Do you support Arabic RTL and multi-currency Shopify?',
    answer:
      'Yes! I built the Oud Alfaisal Shopify store in the UAE with both English and Arabic versions plus live AED, QAR, SAR, and USD pricing.',
    actionLabel: 'View Oud Alfaisal',
    actionRoute: '/work/oud-alfaisal',
  },
  {
    id: 'project-timeline',
    question: 'How long does a website usually take?',
    answer:
      'A focused business site usually wraps up in a few weeks. Larger e-commerce stores or custom platforms take longer depending on content readiness and scope. I’ll give you a straight timeline up front.',
  },
  {
    id: 'cms-self-editing',
    question: 'Will I be able to edit my own pages after launch?',
    answer:
      'Always. WordPress and Shopify sites are structured so updating copy, images, products, or new pages feels simple—and I walk you through it at handover.',
  },
  {
    id: 'seo-readiness',
    question: 'Will my website be SEO friendly out of the box?',
    answer:
      'Yes—semantic HTML, fast-loading assets, clean URLs, meta titles/descriptions, mobile-first structure, and Schema.org foundations are baked in from day one.',
  },
  {
    id: 'maintenance-existing',
    question: 'Can you maintain or fix a site you didn’t build?',
    answer:
      'Sure thing. I jump into existing websites for content updates, plugin care, mobile fixes, backups, security hardening, and speed tuning.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'bova-technologies',
    period: '2026 – Present',
    role: 'Web Developer',
    company: 'Bova Technologies (KlipIt)',
    location: 'Bengaluru, India',
    summary:
      'Building and shipping web experiences for KlipIt with clean front-end architecture, responsive ergonomics, and reliable production speed.',
    tags: ['Web Dev', 'Responsive UI', 'Performance'],
  },
  {
    id: 'shopamarketing',
    period: '2023 – 2025',
    role: 'WordPress Developer',
    company: 'Shopamarketing',
    summary:
      'Delivered conversion-focused WordPress websites, custom Elementor layouts, on-page SEO basics, and ongoing care across international accounts.',
    tags: ['WordPress', 'Elementor', 'Conversion UX'],
  },
  {
    id: 'buzzzcraft',
    period: '2022 – 2023',
    role: 'Web Developer',
    company: 'Buzzzcraft',
    summary:
      'Translated brand direction into clear, engaging multi-page websites aligned with business goals and tight launch schedules.',
    tags: ['Web Design', 'Frontend', 'Brand Sites'],
  },
  {
    id: 'brandshark',
    period: '2021 – 2022',
    role: 'Web Developer',
    company: 'Brandshark',
    summary:
      'Engineered responsive HTML, CSS, and JavaScript interfaces, UI/UX improvements, and cross-device QA across agency client briefs.',
    tags: ['HTML5 / CSS3', 'UI/UX', 'QA'],
  },
];

export const TOOLKIT_GROUPS = [
  { title: 'Frontend & Code', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap', 'Fluid Grids'] },
  { title: 'CMS & Commerce', items: ['Shopify', 'WordPress', 'Elementor', 'EN/AR RTL', 'Multi-Currency'] },
  { title: 'UI/UX & Craft', items: ['User Flows', 'Wireframes', 'Adobe XD', 'Photoshop', 'Prototyping'] },
  { title: 'Speed & SEO', items: ['On-Page SEO', 'Schema JSON-LD', 'Core Web Vitals', 'Backups', 'Accessibility'] },
];

export const THEMES_URL = 'https://dheeraj-theme-collection.vercel.app/';
