import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { CtaPillButton } from '../components/BrandMark';
import { ProjectCard } from '../components/ProjectCard';
import { useRouter } from '../components/RouterContext';

interface CaseStudyPageProps {
  projectId: string;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ projectId }) => {
  const { navigate, openContact } = useRouter();
  const project = PROJECTS.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="subpage case-not-found">
        <div className="container">
          <h1 className="subpage-h1">Project not found</h1>
          <CtaPillButton href="/work" label="Back to work" onClick={() => navigate('/work')} />
        </div>
      </div>
    );
  }

  const related = PROJECTS.filter((p) => p.id !== project.id && p.featured).slice(0, 2);

  return (
    <article className="case-page">
      <section className="case-hero" style={{ background: project.heroBg, color: project.heroInk }}>
        <div className="container">
          <div className="case-hero__meta">
            <span>{project.index} · {project.region}</span>
            <span>{project.year}</span>
            <span>{project.shortCategory}</span>
          </div>
          <h1 className="case-hero__title">{project.title}</h1>
          <p className="case-hero__kicker">{project.kicker}</p>
          <div className="case-hero__actions">
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="case-live-btn">
              <span>Visit live site ({project.domain})</span>
              <ExternalLink size={14} />
            </a>
            <button type="button" className="case-ghost-btn" onClick={() => openContact(`Project like ${project.title}`)}>
              Build something similar
            </button>
          </div>
        </div>
      </section>

      <section className="case-body">
        <div className="container">
          <div className="case-meta-strip">
            <div className="case-tags">
              {project.tags.map((tag) => <span key={tag} className="case-tag-pill">{tag}</span>)}
            </div>
            <div className="case-role-meta"><small>Role</small><strong>{project.role}</strong></div>
            <div className="case-role-meta"><small>Year</small><strong>{project.year}</strong></div>
          </div>

          {project.image && !project.preferTypographicPoster ? (
            <div className="case-showcase-frame" style={{ backgroundColor: project.posterBg }}>
              <div className="case-browser-mock">
                <div className="case-browser-mock__bar">
                  <span /><span /><span />
                  <small>https://{project.domain}</small>
                </div>
                <img src={project.image} alt={`${project.title} screenshot`} width={1024} height={640} fetchPriority="high" decoding="async" />
              </div>
            </div>
          ) : (
            <div className="case-showcase-typo" style={{ backgroundColor: project.posterBg, color: project.posterInk }}>
              <span className="case-showcase-typo__mono">{project.monogram}</span>
              <p>{project.kicker}</p>
            </div>
          )}

          <div className="case-narrative">
            <div className="case-narrative__block">
              <div className="about-text">The Context</div>
              <p className="case-narrative__lead">{project.summary}</p>
              <p>{project.problem}</p>
            </div>
            <div className="case-narrative__block">
              <div className="about-text">The Solution</div>
              <p className="case-narrative__lead">{project.solution}</p>
              <p>{project.description}</p>
            </div>
          </div>

          <div className="case-highlights">
            {project.highlights.map((h) => (
              <div key={h.label} className="case-highlight-card">
                <span className="case-highlight-card__val">{h.value}</span>
                <span className="case-highlight-card__label">{h.label}</span>
              </div>
            ))}
          </div>

          <div className="case-outcome-box">
            <div className="about-text">The Outcome</div>
            <p>{project.outcome}</p>
          </div>
        </div>
      </section>

      <section className="case-more">
        <div className="container">
          <div className="section-heading--row">
            <div>
              <div className="about-text">Keep Exploring</div>
              <h2 className="section-heading">MORE WORKS</h2>
            </div>
            <CtaPillButton href="/work" label="See all projects" onClick={() => navigate('/work')} />
          </div>
          <div className="projects-list projects-list--2">
            {related.map((rel) => <ProjectCard key={rel.id} project={rel} />)}
          </div>
        </div>
      </section>
    </article>
  );
};
