import { BLOG_POSTS } from './data/blog';
import { LocationPage } from './pages/LocationPage';
import { LOCATION_PAGES, SERVICES } from './data/services';
import { PAGE_META, HOME_DESC } from './data/seo';
import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RouterProvider, useRouter } from './components/RouterContext';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { ContactOverlay } from './components/ContactOverlay';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { BlogPage } from './pages/BlogPage';
import { BlogArticlePage } from './pages/BlogArticlePage';

gsap.registerPlugin(ScrollTrigger);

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

  // Always snap cleanly to top on route change (works with Lenis & hash navigation!)
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    ScrollTrigger.refresh();
  }, [path]);

  useEffect(() => {
    const meta = PAGE_META[path];
    const loc = Object.values(LOCATION_PAGES).find((p) => p.path === `${path}/`);
    const slug = path.split('/').pop() ?? '';
    const post = path.startsWith('/blog/') ? BLOG_POSTS.find((b) => b.slug === slug) : undefined;
    const service = SERVICES.find((s) => path === `/services/${s.id}`);
    const name = (service && `${service.title} in Bangalore`) ?? post?.title ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    document.title = meta?.[0] ?? loc?.title ?? `${name} | Dheeraj Kumar`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta?.[1] ?? loc?.desc ?? post?.excerpt ?? HOME_DESC);
    const canon = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canon) canon.href = new URL(path, canon.href).href;
  }, [path]);

  const renderPage = () => {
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
    return <HomePage ready={preloaderDone} />;
  };

  return (
    <div className="app-shell">
      <Preloader onDone={() => setPreloaderDone(true)} />
      <Header />
      <main className="app-main">{renderPage()}</main>
      <Footer />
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
