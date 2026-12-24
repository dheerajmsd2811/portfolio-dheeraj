import { BLOG_POSTS } from './blog';
import { PROJECTS } from './portfolio';
import { LOCATION_PAGES, SERVICES } from './services';

export const DEFAULT_SITE_URL = 'https://dheeraj-the-developer.vercel.app';
export const SITE_NAME = 'Dheeraj Kumar';
export const DEFAULT_OG_IMAGE = '/og-image.png';
export const HOME_TITLE = 'Freelance Web Developer in Bangalore | Dheeraj Kumar';
export const HOME_DESC =
  'Freelance web developer in Bangalore for business websites, Shopify stores and WordPress. 5+ years, 100+ live sites. Talk directly to the developer.';

export const PAGE_META: Record<string, [string, string]> = {
  '/': [HOME_TITLE, HOME_DESC],
  '/work': [
    'Web Design & Development Portfolio | Dheeraj Kumar, Bangalore',
    'Case studies of custom websites, Shopify stores and WordPress builds delivered by Dheeraj Kumar for clients in India, the UAE and Australia.',
  ],
  '/about': [
    'About Dheeraj Kumar | Web Developer & UI/UX Designer, Bengaluru',
    'Bengaluru web developer and UI/UX designer with 5+ years of experience, a BSc in UX Design & Development, and 100+ live websites shipped.',
  ],
  '/services': [
    'Website, Shopify & WordPress Services in Bangalore | Dheeraj Kumar',
    'UI/UX design, custom web development, Shopify stores, WordPress CMS, responsive design and website maintenance in Bangalore.',
  ],
  '/blog': [
    'Web Development, Shopify & SEO Blog | Dheeraj Kumar',
    'Practical guides on hiring a web developer in Bangalore, Shopify storefronts, WordPress architecture, Core Web Vitals and local SEO.',
  ],
};

export interface RouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  robots: string;
  isNotFound?: boolean;
}

const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export function getRouteMeta(rawPath: string): RouteMeta {
  const path = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '') || '/';

  if (path in PAGE_META) {
    const [title, description] = PAGE_META[path];
    return {
      title,
      description,
      canonicalPath: path,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: `${SITE_NAME} — Freelance Web Developer in Bangalore`,
      robots: INDEX_ROBOTS,
    };
  }

  const loc = Object.values(LOCATION_PAGES).find((l) => l.path.replace(/\/+$/, '') === path);
  if (loc) {
    return {
      title: loc.title,
      description: loc.desc,
      canonicalPath: path,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: loc.h1,
      robots: INDEX_ROBOTS,
    };
  }

  if (path.startsWith('/services/')) {
    const id = path.slice('/services/'.length);
    const service = SERVICES.find((s) => s.id === id);
    if (service) {
      return {
        title: service.metaTitle,
        description: service.metaDescription,
        canonicalPath: `/services/${service.id}`,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageAlt: service.h1,
        robots: INDEX_ROBOTS,
      };
    }
  }

  if (path.startsWith('/work/')) {
    const id = path.slice('/work/'.length);
    const project = PROJECTS.find((p) => p.id === id);
    if (project) {
      return {
        title: `${project.title} — ${project.shortCategory} Case Study | ${SITE_NAME}`,
        description: project.summary,
        canonicalPath: `/work/${project.id}`,
        ogType: 'article',
        ogImage: project.image || DEFAULT_OG_IMAGE,
        ogImageAlt: `${project.title} — ${project.kicker}`,
        robots: INDEX_ROBOTS,
      };
    }
  }

  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    const post = BLOG_POSTS.find((b) => b.slug === slug);
    if (post) {
      return {
        title: `${post.title} | ${SITE_NAME}`,
        description: post.excerpt,
        canonicalPath: `/blog/${post.slug}`,
        ogType: 'article',
        ogImage: post.coverImage || DEFAULT_OG_IMAGE,
        ogImageAlt: post.title,
        robots: INDEX_ROBOTS,
      };
    }
  }

  return {
    title: `Page Not Found | ${SITE_NAME}`,
    description: 'The requested page could not be found. Browse web development services, portfolio case studies, or practical guides by Dheeraj Kumar.',
    canonicalPath: path,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: SITE_NAME,
    robots: 'noindex, nofollow',
    isNotFound: true,
  };
}
