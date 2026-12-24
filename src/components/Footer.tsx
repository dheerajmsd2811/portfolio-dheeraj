import { SERVICES } from '../data/services';
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE, THEMES_URL } from '../data/portfolio';
import { BrandWordmark, CtaPillButton, WaveText } from './BrandMark';
import { useRouter } from './RouterContext';

gsap.registerPlugin(ScrollTrigger);

function isPlainClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

export const Footer: React.FC = () => {
  const { navigate, openContact } = useRouter();
  const footerRef = useRef<HTMLElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !footerRef.current || !logoWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        logoWrapRef.current,
        { scaleY: 0.15 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
            end: 'bottom bottom',
            scrub: 0.5,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const linkClick = (to: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlainClick(e)) {
      e.preventDefault();
      navigate(to);
    }
  };

  return (
    <footer ref={footerRef} className="footer" id="footer">
      <svg
        className="footer-texture"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-120 180 C160 60, 260 540, 560 360 C860 180, 960 620, 1280 380 C1460 245, 1520 340, 1600 220"
          stroke="#E54600"
          strokeOpacity="0.5"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M-80 680 C240 480, 420 840, 780 600 C1060 412, 1260 720, 1560 520"
          stroke="#E54600"
          strokeOpacity="0.4"
          strokeWidth="36"
          strokeLinecap="round"
        />
      </svg>
      <div className="footer-overlay" aria-hidden="true" />

      <div className="footer-wrapper">
        <div className="footer-top">
          <div className="footer-top-left">
            <h2 className="footer-heading">Okay, that’s enough website</h2>
            <CtaPillButton label="Let’s Talk" onClick={() => openContact('New project inquiry')} />

            <div className="footer-links-block">
              <a
                href="/freelance-web-developer-bangalore"
                className="footer-link"
                onClick={linkClick('/freelance-web-developer-bangalore')}
              >
                Freelance web developer in Bangalore
              </a>
              <a
                href="/freelance-web-developer-india"
                className="footer-link"
                onClick={linkClick('/freelance-web-developer-india')}
              >
                Freelance web developer in India
              </a>
              <a href={`https://wa.me/${PROFILE.phoneHref.replace(/\D/g, '')}`} className="footer-link" target="_blank" rel="noopener noreferrer">
                WhatsApp me
              </a>
            </div>
            <div className="footer-links-block email">
              <div className="footer-link-header">Email me</div>
              <a href={`mailto:${PROFILE.email}`} className="footer-link">
                <WaveText text={PROFILE.email} />
              </a>
            </div>
          </div>

          <div className="footer-top-right">
            <div className="footer-top-right-top">
              <nav className="footer-links-block" aria-label="Footer main menu">
                <div className="footer-link-header">Main Menu</div>
                <a href="/work" onClick={linkClick('/work')} className="footer-link">
                  <WaveText text="Work" />
                </a>
                <a href="/services" onClick={linkClick('/services')} className="footer-link">
                  <WaveText text="Services" />
                </a>
                <a href="/blog" onClick={linkClick('/blog')} className="footer-link">
                  <WaveText text="Blog" />
                </a>
                <a href="/about" onClick={linkClick('/about')} className="footer-link">
                  <WaveText text="About me" />
                </a>
                <a href={THEMES_URL} target="_blank" rel="noopener noreferrer" className="footer-link">
                  <WaveText text="Website Collections" />
                </a>
              </nav>

              <nav className="footer-links-block" aria-label="Footer services">
                <div className="footer-link-header">Services</div>
                {SERVICES.map((s) => (
                  <a
                    key={s.id}
                    href={`/services/${s.id}`}
                    className="footer-link"
                    onClick={linkClick(`/services/${s.id}`)}
                  >
                    {s.title}
                  </a>
                ))}
              </nav>

              <div className="footer-links-block socials">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="social-link"
                  >
                    <span className="footer-link">
                      <WaveText text={s.label} />
                    </span>
                    <svg className="footer-arrow-svg" width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                      <path d="M1.5 8.5L8.5 1.5M8.5 1.5H2.8M8.5 1.5V7.2" stroke="#FDF8F5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-top-right-btm">
              <div className="footer-link footer-link--static">
                Handmade by humans.
                <br />
                Well, digitally
              </div>
              <div className="footer-address">
                Bengaluru,
                <br />
                India
              </div>
            </div>
          </div>
        </div>

        <div className="footer-btm">
          <div className="footer-rights-text">© Copyright 2026 - {PROFILE.name}</div>
          <div ref={logoWrapRef} className="footer-logo-wrap" aria-hidden="true">
            <BrandWordmark className="footer-svg-logo" color="#ECEAE5" />
          </div>
        </div>
      </div>
    </footer>
  );
};
