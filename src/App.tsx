import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RouterProvider, useRouter } from './components/RouterContext';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { ContactOverlay } from './components/ContactOverlay';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { HomePage } from './pages/HomePage';
import { LOCATION_PAGES } from './data/services';
import { DEFAULT_SITE_URL, getRouteMeta } from './data/seo';

const WorkPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })));
const BlogArticlePage = lazy(() => import('./pages/BlogArticlePage').then((m) => ({ default: m.BlogArticlePage })));
const LocationPage = lazy(() => import('./pages/LocationPage').then((m) => ({ default: m.LocationPage })));

gsap.registerPlugin(ScrollTrigger);

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

const NotFoundView: React.FC = () => {
  const { navigate } = useRouter();
  const go = (to: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      navigate(to);
    }
  };
  return (
    <div className="subpage case-not-found">
      <div className="container">
        <div className="about-text">404 · Not Found</div>
        <h1 className="subpage-h1">This page moved or doesn’t exist.</h1>
        <p className="subpage-lead">
          Try the homepage, explore services, browse case studies, or read practical guides.
        </p>
        <div className="about-hero-actions">
          <a href="/" className="navbar-link-btn" onClick={go('/')}>
            <span className="navlink-inner"><span className="navlink-text">Home</span></span>
          </a>
          <a href="/services" className="navbar-link-btn" onClick={go('/services')}>
            <span className="navlink-inner"><span className="navlink-text">Services</span></span>
          </a>
          <a href="/work" className="navbar-link-btn" onClick={go('/work')}>
            <span className="navlink-inner"><span className="navlink-text">Work</span></span>
          </a>
          <a href="/blog" className="navbar-link-btn" onClick={go('/blog')}>
            <span className="navlink-inner"><span className="navlink-text">Blog</span></span>
          </a>
        </div>
      </div>
    </div>
  );
};

const AppShell: React.FC = () => {
  const { path, isContactOpen } = useRouter();
  const [preloaderDone, setPreloaderDone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const rafCb = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(rafCb);
    gsap.ticker.lagSmoothing(0);

    if (isContactOpen) lenis.stop();

    return () => {
      lenisRef.current = null;
      gsap.ticker.remove(rafCb);
      lenis.destroy();
    };
  }, [isContactOpen]);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    ScrollTrigger.refresh();
  }, [path]);

  useEffect(() => {
    const meta = getRouteMeta(path);
    const origin =
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href
        ? new URL(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href).origin
        : window.location.origin || DEFAULT_SITE_URL;
    const canonicalUrl = `${origin}${meta.canonicalPath}`;
    const absoluteImage = meta.ogImage.startsWith('http') ? meta.ogImage : `${origin}${meta.ogImage}`;

    document.title = meta.title;
    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    setMetaTag('meta[name="robots"]', 'name', 'robots', meta.robots);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', absoluteImage);
    setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', meta.ogImageAlt);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);
    setMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', meta.ogImageAlt);

    let canon = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!meta.isNotFound) {
      if (!canon) {
        canon = document.createElement('link');
        canon.setAttribute('rel', 'canonical');
        document.head.appendChild(canon);
      }
      canon.setAttribute('href', canonicalUrl);
    } else if (canon) {
      canon.remove();
    }
  }, [path]);

  const renderPage = () => {
    if (path === '/') return <HomePage ready={preloaderDone} />;
    const loc = path.slice(1) as keyof typeof LOCATION_PAGES;
    if (loc in LOCATION_PAGES) return <LocationPage id={loc} />;
    if (path === '/work') return <WorkPage />;
    if (path.startsWith('/work/')) {
      const slug = path.replace(/^\/work\//, '').replace(/\/+$/, '');
      return <CaseStudyPage projectId={slug} />;
    }
    if (path === '/services') return <ServicesPage />;
    if (path.startsWith('/services/')) {
      const id = path.replace(/^\/services\//, '').replace(/\/+$/, '');
      return <ServiceDetailPage serviceId={id} />;
    }
    if (path === '/blog') return <BlogPage />;
    if (path.startsWith('/blog/')) {
      const slug = path.replace(/^\/blog\//, '').replace(/\/+$/, '');
      return <BlogArticlePage slug={slug} />;
    }
    if (path === '/about') return <AboutPage />;
    return <NotFoundView />;
  };

  return (
    <div className="app-shell">
      <Preloader onDone={() => setPreloaderDone(true)} />
      <Header />
      <main className="app-main">
        <Suspense fallback={<div className="subpage" aria-busy="true" />}>
          {renderPage()}
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
      <ContactOverlay />
    </div>
  );
};

export const App: React.FC = () => (
  <RouterProvider>
    <AppShell />
  </RouterProvider>
);

export default App;
