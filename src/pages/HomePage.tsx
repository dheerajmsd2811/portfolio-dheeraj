import { SKILLS } from '../data/skills';
import { ProcessSteps } from '../components/ProcessSteps';
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FAQS,
  PROFILE,
  PROJECTS,
  SERVICES,
  TESTIMONIALS, THEMES_URL } from '../data/portfolio';
import { CtaPillButton } from '../components/BrandMark';
import {
  HeroScene,
  PathEndpoint,
  ServiceIcon,
  SleepingCatIllustration,
} from '../components/Illustrations';
import { ProjectCard } from '../components/ProjectCard';
import { useRouter } from '../components/RouterContext';

gsap.registerPlugin(ScrollTrigger);

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured).slice(0, 3);


const EXACT_HERO_MARQUEE_CURVE =
  'M-43.0867 292.81C179.631 174.299 464.078 116.458 712.699 90.6403C934.59 67.5984 1166.5 74.6231 1436.89 105.117 L 1960 176';

/**
 * Clean, sweeping wide-radius S-curve path weaving smoothly between
 * all 6 alternating left/right service nodes without pinched overlaps.
 */
const CLEAN_SERVICES_PATH =
  'M 1340 24 C 1340 220, 280 180, 280 390 C 280 600, 1320 560, 1320 770 C 1320 980, 280 940, 280 1150 C 280 1360, 1320 1320, 1320 1530 C 1320 1740, 320 1710, 240 1980';

const STACK_ANGLES = [0, 6.8, -5.5, 8.2, -8.5];

export const HomePage: React.FC<{ ready: boolean }> = ({ ready }) => {
  const { navigate, openContact } = useRouter();
  const pageRef = useRef<HTMLDivElement>(null);
  const aboutWordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const marqueeWhiteRef = useRef<SVGPathElement>(null);
  const marqueeOrangeRef = useRef<SVGPathElement>(null);
  const marqueeTextRef = useRef<SVGTextElement>(null);
  const servicePathRef = useRef<SVGPathElement>(null);
  const testimonialsPinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);
  const [cursorDir, setCursorDir] = useState<'up' | 'down'>('down');
  const [cursorVisible, setCursorVisible] = useState(false);

  const aboutWords = PROFILE.aboutStatement.split(' ');

  // Smooth cursor follower inside Testimonials stage
  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    const cursor = cursorRef.current;
    if (!el || !cursor) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCursorVisible(true);
    setCursorDir(y < rect.height * 0.5 ? 'up' : 'down');
    gsap.to(cursor, {
      x,
      y,
      duration: 0.22,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('.side-bar')) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const isTopHalf = e.clientY - rect.top < rect.height * 0.5;
    setActiveTestimonial((prev) =>
      isTopHalf
        ? (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
        : (prev + 1) % TESTIMONIALS.length
    );
  };

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      aboutWordsRef.current.forEach((el) => {
        if (el) el.style.color = '#000';
      });
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Hero entrance + MARQUEE DRAW-IN ENTRY ANIMATION
      if (ready) {
        gsap.from('.hero-line-inner', {
          yPercent: 112,
          duration: 0.85,
          ease: 'power4.out',
          stagger: 0.09,
          clearProps: 'transform',
        });
        gsap.from('.hero-pill', {
          scale: 0,
          duration: 0.65,
          ease: 'back.out(1.7)',
          stagger: 0.1,
          delay: 0.24,
          clearProps: 'transform',
        });
        gsap.from('.hero-video-loop', {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: 0.15,
          clearProps: 'transform,opacity',
        });

        // Curved marquee ribbon draws smoothly left-to-right on entry!
        const wPath = marqueeWhiteRef.current;
        const oPath = marqueeOrangeRef.current;
        const mText = marqueeTextRef.current;
        if (wPath && oPath) {
          const len = oPath.getTotalLength();
          gsap.set([wPath, oPath], { strokeDasharray: len, strokeDashoffset: len });
          if (mText) gsap.set(mText, { opacity: 0 });
          const tl = gsap.timeline({ delay: 0.35 });
          tl.to(wPath, { strokeDashoffset: 0, duration: 1.05, ease: 'power3.inOut' }, 0)
            .to(oPath, { strokeDashoffset: 0, duration: 1.05, ease: 'power3.inOut' }, 0.08)
            .to(mText, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 0.72);
        }
      }

      // Flanking orange loop parallax
      gsap.to('.hero-side-loop--left', {
        y: -85,
        rotation: 10,
        ease: 'none',
        scrollTrigger: { trigger: '.section-hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
      gsap.to('.hero-side-loop--right', {
        y: -115,
        rotation: -12,
        ease: 'none',
        scrollTrigger: { trigger: '.section-hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
      });

      // 2. Pinned About statement (2200px pin scrub)
      const wordEls = aboutWordsRef.current.filter(Boolean) as HTMLSpanElement[];
      if (wordEls.length) {
        const aboutTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.section-about-wrapper',
            start: 'top top',
            end: '+=2200',
            scrub: 0.5,
            pin: true,
            anticipatePin: 1,
          },
        });
        aboutTl.to(wordEls, { color: '#000000', stagger: 0.055, duration: 0.22, ease: 'none' });
        aboutTl.fromTo(
          '.about-pill',
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.22, duration: 0.32, ease: 'back.out(1.9)' },
          0.2
        );
      }

      // 3. Selected Works 3-column grid — 3D perspective clip-mask entrance
      gsap.utils.toArray<HTMLElement>('.home-projects-grid .project-item').forEach((card, i) => {
        const col = i % 3;
        const rotZ = col === 0 ? -4 : col === 2 ? 4 : 0;
        const rotY = col === 0 ? -16 : col === 2 ? 16 : 0;
        gsap.fromTo(
          card.querySelector('.project-card'),
          {
            transformPerspective: 800,
            rotation: rotZ,
            rotationY: rotY,
            rotationX: 25,
            scale: 0.86,
            opacity: 0,
            clipPath: 'inset(12% 12% 12% 12% round 1em)',
          },
          {
            rotation: 0,
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0% round 1em)',
            duration: 0.95,
            delay: col * 0.08,
            ease: 'power3.out',
            clearProps: 'transform,clipPath,opacity',
            scrollTrigger: { trigger: card, start: 'top 88%', once: true },
          }
        );
      });


      // 4. Smooth Services S-Curve Scroll Draw
      const pathEl = servicePathRef.current;
      if (pathEl) {
        const length = pathEl.getTotalLength();
        gsap.set(pathEl, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(pathEl, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.section-services-body',
            start: 'top 74%',
            end: 'bottom 80%',
            scrub: 0.55,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('.service-block').forEach((block) => {
        gsap.from(block, {
          y: 36,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: block, start: 'top 86%', once: true },
        });
      });

      // 5. Testimonials pinned scroll deck
      // Phones show a swipe row, so pinning there would only add blank scroll.
      if (testimonialsPinRef.current && window.matchMedia('(min-width: 768px)').matches) {
        ScrollTrigger.create({
          trigger: testimonialsPinRef.current,
          start: 'top top',
          end: `+=${TESTIMONIALS.length * 420}`,
          pin: true,
          anticipatePin: 1,
          scrub: true,
          onUpdate: (self) => {
            const idx = Math.min(
              TESTIMONIALS.length - 1,
              Math.floor(self.progress * TESTIMONIALS.length)
            );
            setActiveTestimonial(idx);
          },
        });
      }
    }, root);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 280);
    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [ready]);

  const marqueeLoopText =
    'LET’S MAKE IT MAKE SENSE  •  GOOD LOOKS INCLUDED  •  100+ LIVE WEBSITES  •  SHOPIFY & WORDPRESS  •  ';

  return (
    <div ref={pageRef} className="home-page">
      {/* ==================== 1. HERO SECTION ==================== */}
      <section className="section-hero" id="top">
        <div className="section-hero-wrapper">
          <svg className="hero-side-loop hero-side-loop--left" viewBox="0 0 260 380" fill="none" aria-hidden="true">
            <path d="M-40 30 C160 10, 210 180, 90 220 C-20 256, 30 370, 160 340 C240 322, 220 220, 130 220" stroke="#FF5400" strokeWidth="22" strokeLinecap="round" />
          </svg>
          <svg className="hero-side-loop hero-side-loop--right" viewBox="0 0 280 400" fill="none" aria-hidden="true">
            <path d="M320 40 C120 20, 50 180, 180 230 C290 272, 230 390, 90 350 C10 326, 40 210, 150 200" stroke="#FF5400" strokeWidth="22" strokeLinecap="round" />
          </svg>

          <div className="hero-text">
            <h1 className="hero-heading">
              <span className="hero-kw">Freelance web developer in Bangalore</span>{' '}
              <span className="hero-line-mask">
                <span className="hero-line-inner">{PROFILE.heroLine1}</span>
              </span>{' '}
              <span className="hero-line-mask">
                <span className="hero-line-inner">{PROFILE.heroLine2}</span>
              </span>
            </h1>
            <span className="hero-pill one" aria-hidden="true"><span className="hero-pill-text">Web &amp; UI/UX</span></span>
            <span className="hero-pill two" aria-hidden="true"><span className="hero-pill-text">Shopify &amp; WordPress</span></span>
            <span className="hero-pill three" aria-hidden="true"><span className="hero-pill-text">Bengaluru · Global</span></span>
          </div>

          <div className="hero-video-bg">
            <div className="hero-video-loop">
              <HeroScene />
            </div>
          </div>
        </div>

        {/* Curved orange marquee with GSAP DrawSVG entry animation */}
        <div className="hero-marquee" aria-hidden="true">
          <svg viewBox="0 0 1440 370" preserveAspectRatio="xMidYMid slice" className="hero-marquee-svg">
            <defs>
              <path id="hero-marquee-curve" d={EXACT_HERO_MARQUEE_CURVE} fill="none" />
            </defs>
            <path d={`${EXACT_HERO_MARQUEE_CURVE} L 1960 440 L -160 440 Z`} fill="var(--brand-secondary)" />
            <path
              ref={marqueeWhiteRef}
              d={EXACT_HERO_MARQUEE_CURVE}
              stroke="#FFFFFF"
              strokeWidth="178"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              ref={marqueeOrangeRef}
              d={EXACT_HERO_MARQUEE_CURVE}
              stroke="#FF5400"
              strokeWidth="154"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <text
              ref={marqueeTextRef}
              className="hero-marquee-text"
              fill="#FFFFFF"
              fontSize="80"
              fontWeight="800"
              style={{ letterSpacing: '0.04em' }}
              dy="26"
            >
              <textPath href="#hero-marquee-curve" startOffset="0%">
                {marqueeLoopText + marqueeLoopText}
                <animate attributeName="startOffset" from="0%" to="-50%" dur="26s" repeatCount="indefinite" />
              </textPath>
            </text>
          </svg>
        </div>
      </section>

      {/* ==================== 2. PINNED ABOUT (2200px SCRUB) ==================== */}
      <section className="section-about" id="about-intro">
        <div className="section-about-wrapper">
          <div className="section-about-text">A BIT ABOUT ME</div>
          <div className="about-para-wrap">
            <p className="about-para">
              {aboutWords.map((word, idx) => (
                <React.Fragment key={`${word}-${idx}`}>
                  <span
                    className="about-word"
                    ref={(el) => { aboutWordsRef.current[idx] = el; }}
                  >
                    {word}
                  </span>{' '}
                </React.Fragment>
              ))}
            </p>
            <span className="about-pill first" aria-hidden="true">Nerding out on UX</span>
            <span className="about-pill second" aria-hidden="true">100+ sites shipped</span>
            <span className="about-pill third" aria-hidden="true">Allergic to bloat</span>
          </div>
        </div>
      </section>

      {/* ==================== 3. TRANSPARENT SKILLS MARQUEE (NO BACKGROUNDS) ==================== */}
      <section className="section-skills-marquee" aria-label="Core skills and capabilities">
        <div className="skills-row skills-row--fwd">
          <div className="skills-track">
            {[...SKILLS, ...SKILLS].map((skill, idx) => (
              <span key={idx} className="skill-logo" aria-hidden={idx >= SKILLS.length}>
                {skill.path ? (
                  <svg viewBox="0 0 24 24" fill={skill.color} aria-hidden="true"><path d={skill.path} /></svg>
                ) : (
                  <b aria-hidden="true">{({ 'Adobe XD': 'Xd', Photoshop: 'Ps', SEO: 'SEO', 'UI/UX Design': 'UX', 'Responsive Design': 'RD', 'Core Web Vitals': 'CWV' } as Record<string, string>)[skill.name]}</b>
                )}
                {skill.name}
              </span>
            ))}
          </div>
        </div>
        <div className="skills-row skills-row--rev">
          <div className="skills-track">
            {[...SKILLS.slice().reverse(), ...SKILLS.slice().reverse()].map((skill, idx) => (
              <span key={idx} className="skill-logo" aria-hidden={idx >= SKILLS.length}>
                {skill.path ? (
                  <svg viewBox="0 0 24 24" fill={skill.color} aria-hidden="true"><path d={skill.path} /></svg>
                ) : (
                  <b aria-hidden="true">{({ 'Adobe XD': 'Xd', Photoshop: 'Ps', SEO: 'SEO', 'UI/UX Design': 'UX', 'Responsive Design': 'RD', 'Core Web Vitals': 'CWV' } as Record<string, string>)[skill.name]}</b>
                )}
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. SELECTED WORKS (3-COLUMN + MARKER WIPE HOVER) ==================== */}
      <section className="section-projects" id="work">
        <div className="projects-header">
          <div className="about-text">Featured Projects</div>
          <h2 className="section-heading less-max-w">SELECTED WORKS</h2>
        </div>

        <div className="projects-vertical-wrapper">
          <div className="projects-list home-projects-grid">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        <div className="projects-more">
          <CtaPillButton href="/work" label={`See all ${PROJECTS.length} projects`} onClick={() => navigate('/work')} />
          <CtaPillButton label="Website Collections" href={THEMES_URL} external />
        </div>
      </section>

      {/* ==================== 5. SERVICES JOURNEY (CLEAN SWEEPING S-CURVE) ==================== */}
      <section className="section-services" id="services">
        <div className="section-services-wrapper">
          <div className="services-header">
            <div className="about-text">My Services</div>
            <h2 className="section-heading">
              <span className="block">THIS IS</span>{' '}
              <span className="block">MY THING</span>
            </h2>
          </div>

          <div className="section-services-body">
            <svg className="services-path-svg" viewBox="0 0 1600 2020" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path d={CLEAN_SERVICES_PATH} stroke="#FF5400" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg className="services-path-svg services-path-svg-dark" viewBox="0 0 1600 2020" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path ref={servicePathRef} d={CLEAN_SERVICES_PATH} stroke="#FF5400" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <PathEndpoint className="blockhole-start" />
            <PathEndpoint className="blackhole-end" />

            <div className="services-layers">
              {SERVICES.map((service, idx) => {
                const posClasses = ['one', 'two', 'three', 'four', 'five', 'six'];
                const serviceHref = `/services/${service.id}`;
                return (
                  <a
                    key={service.id}
                    href={serviceHref}
                    className={`service-block ${posClasses[idx] || ''}`}
                    onClick={(e) => {
                      if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate(serviceHref);
                      }
                    }}
                    aria-label={`Explore ${service.title} service`}
                  >
                    <span className="service-text">{service.leftWord}</span>
                    <ServiceIcon type={service.iconType} />
                    <span className="service-text">{service.rightWord}</span>

                    <div className="service-block-para-wrapper">
                      <p className="service-block-para">{service.pillNote}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="services-cta-center">
            <CtaPillButton href="/services" label="Explore all services" onClick={() => navigate('/services')} />
          </div>
        </div>
      </section>

      {/* ==================== 6. TESTIMONIALS (CURSOR UP/DOWN ARROWS) ==================== */}
      <section className="section-testimonials" id="testimonials">
        <div className="testimonials-section-head">
          <div className="about-text">TESTIMONIALS</div>
          <h2 className="section-heading">APPARENTLY, THEY LIKE ME</h2>
        </div>

        <div ref={testimonialsPinRef} className="section-testimonials-body">
          <div
            ref={stageRef}
            className="testimonials-body-bg"
            onMouseMove={handleStageMouseMove}
            onMouseEnter={() => setCursorVisible(true)}
            onMouseLeave={() => setCursorVisible(false)}
            onClick={handleStageClick}
            role="region"
            aria-label="Testimonials — click top half for previous, bottom half for next"
          >
            {/* Floating cursor-aware direction arrow (top = ↑ back, bottom = ↓ next) */}
            <div
              ref={cursorRef}
              className={`nav-arrow ${cursorVisible ? 'is-visible' : ''} ${cursorDir === 'up' ? 'is-up' : 'is-down'}`}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="none" className="nav-arrow-svg">
                <path
                  d="M12 5V19M12 19L6 13M12 19L18 13"
                  stroke="#FDF8F5"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="testimonial-list">
              {TESTIMONIALS.map((item, idx) => {
                const offset = idx - activeTestimonial;
                const isPast = offset < 0;
                const stackIdx = Math.max(0, offset);
                const rot = isPast ? -8 : STACK_ANGLES[stackIdx] ?? 0;
                const yMove = isPast ? -125 : 0;
                const zIndex = TESTIMONIALS.length - idx;

                return (
                  <article
                    key={item.id}
                    className={`testimonial-item ${idx === activeTestimonial ? 'is-active' : ''}`}
                    style={{
                      transform: `translateY(${yMove}%) rotate(${rot}deg)`,
                      opacity: isPast ? 0 : 1,
                      zIndex,
                    }}
                  >
                    <div className="testimonial-card">
                      <div className="testimonial-card-left">
                        <h3 className="testimonial-heading">{item.headline}</h3>
                        <div className="testimonial-pfp">
                          <div className="testimonial-img-wrap" style={{ backgroundColor: item.avatarBg }} aria-hidden="true">
                            {item.initials}
                          </div>
                          <div>
                            <div className="testimonial-pfp-name">{item.author}</div>
                            <div className="testimonial-pfp-designation">
                              {item.role}, {item.company}
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="testimonial-card-para">{item.quote}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="side-bar" role="tablist" aria-label="Testimonials navigation">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeTestimonial}
                  aria-label={`Show testimonial from ${t.author}`}
                  className={`sidebar-tick ${idx === activeTestimonial ? 'is-active' : ''}`}
                  onClick={() => setActiveTestimonial(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps />

      {/* ==================== 7. FAQ (40/60 STICKY SPLIT) ==================== */}
      <section className="section-faq" id="faq">
        <div className="section-faq-wrapper">
          <div className="faq-left">
            <div>
              <div className="about-text">Frequently Asked Questions</div>
              <h2 className="section-heading faq-heading">
                <span className="block">THINGS</span>{' '}
                <span className="block">YOU MIGHT</span>{' '}
                <span className="block">ASK</span>
              </h2>
            </div>
            <div className="cat-svg-wrap">
              <SleepingCatIllustration />
            </div>
            <CtaPillButton label="Ask something else" onClick={() => openContact('Quick question')} />
          </div>

          <div className="faq-right" role="list">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className={`faq-block ${isOpen ? 'is-open' : ''}`} role="listitem">
                  <button
                    type="button"
                    className="question-block"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-ques">{faq.question}</span>
                    <span className="faq-plus" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  <div className="faq-block-btm" aria-hidden={!isOpen}>
                    <div className="faq-btm-inner">
                      <div className="answer-row">
                        <div className="answer-block">
                          <p className="faq-answer">{faq.answer}</p>
                          {faq.actionLabel && faq.actionRoute && (
                            <a
                              href={faq.actionRoute}
                              className="faq-action-link"
                              onClick={(e) => {
                                if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                  e.preventDefault();
                                  navigate(faq.actionRoute!);
                                }
                              }}
                            >
                              {faq.actionLabel} ↗
                            </a>
                          )}
                        </div>
                        <div className="faq-logo" aria-hidden="true">DK</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
