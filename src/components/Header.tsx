import { SERVICES } from '../data/services';
import React, { useEffect, useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { PROFILE, THEMES_URL } from '../data/portfolio';
import { BrandWordmark, CtaPillButton, StrokeNavPill } from './BrandMark';
import { useRouter } from './RouterContext';

function isPlainClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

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

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 992) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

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
            href={backTarget.to}
            label={backTarget.label}
            icon={<ArrowLeft size={14} strokeWidth={2.2} />}
            onClick={() => navigate(backTarget.to)}
            className="navbar-link-btn--back"
          />

          <a
            href="/"
            className="navbar-logo-btn navbar-logo-btn--hide-sm"
            onClick={(e) => {
              if (isPlainClick(e)) {
                e.preventDefault();
                navigate('/');
              }
            }}
            aria-label="Dheeraj Kumar — Go to homepage"
          >
            <BrandWordmark
              className="navbar-logo"
              color={path.startsWith('/work/') || overFooter ? 'var(--brand-white)' : 'var(--brand-primary)'}
            />
          </a>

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
          <nav className="navbar-links" aria-label="Primary">
            <StrokeNavPill href="/work" label="Work" active={path === '/work'} onClick={() => handleNav('/work')} />
            <div className="nav-sub">
              <StrokeNavPill
                href="/services"
                label="Services"
                icon={<ChevronDown size={14} strokeWidth={2.2} className="nav-sub__caret" />}
                active={path === '/services' || path.startsWith('/services/')}
                onClick={() => handleNav('/services')}
              />
              <div className="nav-sub__menu-wrap">
                <div className="nav-sub__menu">
                  {SERVICES.map((s) => (
                    <a
                      key={s.id}
                      href={`/services/${s.id}`}
                      onClick={(e) => {
                        if (isPlainClick(e)) {
                          e.preventDefault();
                          e.currentTarget.blur();
                          handleNav(`/services/${s.id}`);
                        }
                      }}
                    >
                      {s.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <StrokeNavPill href="/blog" label="Blog" active={path === '/blog'} onClick={() => handleNav('/blog')} />
            <StrokeNavPill href="/about" label="About me" active={path === '/about'} onClick={() => handleNav('/about')} />
          </nav>

          <a
            href="/"
            className="navbar-logo-btn"
            onClick={(e) => {
              if (isPlainClick(e)) {
                e.preventDefault();
                handleNav('/');
              }
            }}
            aria-label="Dheeraj Kumar — Home"
          >
            <BrandWordmark
              className="navbar-logo"
              color={overFooter && !menuOpen ? 'var(--brand-white)' : 'var(--brand-primary)'}
            />
          </a>

          <div className="navbar-right">
            <CtaPillButton label="Website Collections" href={THEMES_URL} external className="cta-btn--collections" />
            <CtaPillButton label="Let’s Talk" onClick={() => openContact('New project inquiry')} />
          </div>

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

      <div className={`ham-navbar ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="hamburger-links" aria-label="Mobile menu">
          <a href="/" onClick={(e) => { if (isPlainClick(e)) { e.preventDefault(); handleNav('/'); } }} className="ham-link">Home</a>
          <a href="/work" onClick={(e) => { if (isPlainClick(e)) { e.preventDefault(); handleNav('/work'); } }} className="ham-link">Work</a>
          <a href="/services" onClick={(e) => { if (isPlainClick(e)) { e.preventDefault(); handleNav('/services'); } }} className="ham-link">Services</a>
          <div className="ham-sub">
            {SERVICES.map((s) => (
              <a
                key={s.id}
                href={`/services/${s.id}`}
                onClick={(e) => {
                  if (isPlainClick(e)) {
                    e.preventDefault();
                    handleNav(`/services/${s.id}`);
                  }
                }}
              >
                {s.title}
              </a>
            ))}
          </div>
          <a href="/blog" onClick={(e) => { if (isPlainClick(e)) { e.preventDefault(); handleNav('/blog'); } }} className="ham-link">Blog</a>
          <a href="/about" onClick={(e) => { if (isPlainClick(e)) { e.preventDefault(); handleNav('/about'); } }} className="ham-link">About me</a>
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
