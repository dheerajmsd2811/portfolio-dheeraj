import React from 'react';
import { EXPERIENCE, PROFILE, TOOLKIT_GROUPS, THEMES_URL } from '../data/portfolio';
import { CtaPillButton, StrokeNavPill } from '../components/BrandMark';
import { useRouter } from '../components/RouterContext';

export const AboutPage: React.FC = () => {
  const { navigate, openContact } = useRouter();

  return (
    <div className="subpage about-page">
      <section className="subpage-hero">
        <div className="container about-hero-grid">
          <div>
            <div className="about-text">About Me · {PROFILE.location}</div>
            <h1 className="subpage-h1">
              <span className="hero-kw">Freelance web developer and UI/UX designer in Bangalore</span>{' '}
              <span className="block">DESIGNER EYE.</span>{' '}
              <span className="block subpage-h1--orange">BUILDER HANDS.</span>
            </h1>
            <p className="subpage-lead">{PROFILE.aboutLead}</p>
            <p className="subpage-lead">I’m based in Bengaluru, so Bangalore clients can reach me in their own working day, and you deal with me from the first call to launch.</p>
            <div className="about-hero-actions">
              <CtaPillButton label="Let’s Talk" onClick={() => openContact('Let’s collaborate')} />
              <StrokeNavPill href="/work" label="See selected work" onClick={() => navigate('/work')} />
              <StrokeNavPill label="Website Collections" href={THEMES_URL} external />
            </div>
          </div>

          <div className="about-portrait-card">
            <div className="about-portrait-card__frame">
              <img src={PROFILE.portrait} alt="Dheeraj Kumar, Web Developer and UI/UX Designer" width={800} height={1200} decoding="async" />
            </div>
            <span className="about-portrait-card__sticker" aria-hidden="true">BLR · 12.91° N</span>
          </div>
        </div>
      </section>

      <section className="about-stats-section">
        <div className="container">
          <div className="about-stats-grid">
            <div className="stat-pill-card"><strong>{PROFILE.yearsExperience}</strong><span>Hands-on Experience</span></div>
            <div className="stat-pill-card"><strong>{PROFILE.websitesLive}</strong><span>Live Websites Delivered</span></div>
            <div className="stat-pill-card"><strong>{PROFILE.regionsCount}</strong><span>Regions (IN · UAE · AU)</span></div>
            <div className="stat-pill-card"><strong>BSc UX</strong><span>Design &amp; Development</span></div>
          </div>
        </div>
      </section>

      <section className="about-story-section">
        <div className="container about-story-grid">
          <div className="about-story-copy">
            <div className="about-text">The Backstory</div>
            <h2 className="section-heading">HOW I WORK</h2>
            {PROFILE.aboutParagraphs.map((para, i) => <p key={i}>{para}</p>)}
          </div>
          <div className="about-pillars">
            {PROFILE.pillars.map((pillar) => (
              <article key={pillar.num} className="pillar-card">
                <span className="pillar-card__num">{pillar.num}</span>
                <div><h3>{pillar.title}</h3><p>{pillar.detail}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-experience-section">
        <div className="container">
          <div className="about-text">Career Track</div>
          <h2 className="section-heading" style={{ marginBottom: '0.4em' }}>EXPERIENCE</h2>
          <div className="experience-list">
            {EXPERIENCE.map((item) => (
              <article key={item.id} className="experience-row">
                <div className="experience-row__period">{item.period}</div>
                <div className="experience-row__body">
                  <h3>{item.role}</h3>
                  <p className="experience-row__company">{item.company}{item.location ? ` · ${item.location}` : ''}</p>
                  <p className="experience-row__summary">{item.summary}</p>
                </div>
                <div className="experience-row__tags">
                  {item.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-toolkit-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="about-text">Tools &amp; Stack</div>
          <h2 className="section-heading">WHAT’S IN THE BAG</h2>
          <div className="toolkit-grid" style={{ textAlign: 'left' }}>
            {TOOLKIT_GROUPS.map((group) => (
              <div key={group.title} className="toolkit-card">
                <h3>{group.title}</h3>
                <div className="toolkit-chips">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
