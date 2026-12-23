import { SERVICES } from '../data/services';
import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PROFILE, THEMES_URL } from '../data/portfolio';
import { BrandWordmark, CtaPillButton, StrokeNavPill } from './BrandMark';
import { useRouter } from './RouterContext';

export const Header: React.FC = () => {
  const { path, navigate, openContact } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [overFooter, setOverFooter] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isCaseStudy =
    (path.startsWith('/work/') && path.length > '/work/'.length) ||
    (path.startsWith('/services/') && path.length > '/services/'.length) ||
    (path.startsWith('/blog/') && path.length > '/blog/'.length);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const footer = document.getElementById('footer');
      if (footer) {
        const rect = footer.getBoundingClientRect();
        setOverFooter(rect.top < 84);
      } else {
        setOverFooter(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen);
    return () => document.body.classList.remove('nav-open');
  }, [menuOpen]);

  const handleNav = (to: string) => {
    setMenuOpen(false);
    navigate(to);
  };

  if (isCaseStudy) {
    const backTarget = path.startsWith('/services/')
      ? { to: '/services', label: 'Back to services' }
      : path.startsWith('/blog/')
        ? { to: '/blog', label: 'Back to blog' }
        : { to: '/work', label: 'Back to our work' };

    return (
      <header className={`header header--minimal ${overFooter ? 'is-over-footer' : ''}`} aria-label="Detail navigation">
        <div className="navbar-wrap">
          <StrokeNavPill
            label={backTarget.label}
            icon={<ArrowLeft size={14} strokeWidth={2.2} />}
            onClick={() => navigate(backTarget.to)}
            className="navbar-link-btn--back"
          />

          <button
            type="button"
            className="navbar-logo-btn navbar-logo-btn--hide-sm"
            onClick={() => navigate('/')}
            aria-label="Go to homepage"
          >
            <BrandWordmark
              className="navbar-logo"
              color={path.startsWith('/work/') || overFooter ? 'var(--brand-white)' : 'var(--brand-primary)'}
            />
          </button>

          <div className="navbar-right">
            <CtaPillButton label="Let’s Talk" onClick={() => openContact('New project inquiry')} />
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${overFooter ? 'is-over-footer' : ''}`}>
        <div className="navbar-wrap">
          {/* Left zigzag-marker-hover pills */}
          <nav className="navbar-links" aria-label="Primary">
            <StrokeNavPill label="Work" active={path === '/work'} onClick={() => handleNav('/work')} />
            <div className="nav-sub">
              <StrokeNavPill label="Services" active={path === '/services'} onClick={() => handleNav('/services')} />
              <div className="nav-sub__menu">
                {SERVICES.map((s) => (
                  <a key={s.id} href={`/services/${s.id}`} onClick={(e) => { e.preventDefault(); e.currentTarget.blur(); handleNav(`/services/${s.id}`); }}>{s.title}</a>
                ))}
              </div>
            </div>
            <StrokeNavPill label="Blog" active={path === '/blog'} onClick={() => handleNav('/blog')} />
            <StrokeNavPill label="About me" active={path === '/about'} onClick={() => handleNav('/about')} />
          </nav>

          {/* Center wordmark */}
          <button
            type="button"
            className="navbar-logo-btn"
            onClick={() => handleNav('/')}
            aria-label="Dheeraj Kumar — Home"
          >
            <BrandWordmark
              className="navbar-logo"
              color={overFooter ? 'var(--brand-white)' : 'var(--brand-primary)'}
            />
          </button>

          {/* Right call to action */}
          <div className="navbar-right">
            <CtaPillButton label="Website Collections" href={THEMES_URL} className="cta-btn--collections" />
            <CtaPillButton label="Let’s Talk" onClick={() => openContact('New project inquiry')} />
          </div>

          {/* Mobile square toggle button */}
          <button
            type="button"
            className={`two26-nav-toggle-btn ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <svg viewBox="0 0 28 28" fill="none" className="two26-toggle-svg" aria-hidden="true">
              <path className="t-line t-line--1" d="M5 9H23" stroke="var(--brand-primary)" strokeWidth="2.6" strokeLinecap="round" />
              <path className="t-line t-line--2" d="M5 14H23" stroke="var(--brand-primary)" strokeWidth="2.6" strokeLinecap="round" />
              <path className="t-line t-line--3" d="M5 19H23" stroke="var(--brand-primary)" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      {/* Full-screen blush mobile drawer */}
      <div className={`ham-navbar ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="hamburger-links" aria-label="Mobile menu">
          <button type="button" onClick={() => handleNav('/')} className="ham-link">Home</button>
          <button type="button" onClick={() => handleNav('/work')} className="ham-link">Work</button>
          <button type="button" onClick={() => handleNav('/services')} className="ham-link">Services</button>
          <div className="ham-sub">
            {SERVICES.map((s) => (
              <button key={s.id} type="button" onClick={() => handleNav(`/services/${s.id}`)}>{s.title}</button>
            ))}
          </div>
          <button type="button" onClick={() => handleNav('/blog')} className="ham-link">Blog</button>
          <button type="button" onClick={() => handleNav('/about')} className="ham-link">About me</button>
          <a href={THEMES_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className="ham-link">Website Collections</a>
          <div className="ham-cta">
            <CtaPillButton
              label="Let’s Talk"
              onClick={() => {
                setMenuOpen(false);
                openContact('New project inquiry');
              }}
            />
          </div>
        </nav>

        <div className="ham-bottom">
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </>
  );
};
