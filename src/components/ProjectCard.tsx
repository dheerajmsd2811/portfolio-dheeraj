import React from 'react';
import { Project } from '../data/portfolio';
import { ArrowCircle } from './BrandMark';
import { useRouter } from './RouterContext';

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, className = '' }) => {
  const { navigate } = useRouter();
  const hasPhoto = Boolean(project.image && !project.preferTypographicPoster);

  return (
    <article
      className={`project-item ${className}`}
      onClick={() => navigate(`/work/${project.id}`)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/work/${project.id}`);
        }
      }}
      role="link"
      tabIndex={0}
      aria-label={`View case study: ${project.title}`}
    >
      <div className="project-card">
        <div
          className="project-card-img-wrapper"
          style={{ backgroundColor: project.posterBg, color: project.posterInk }}
        >
          {/* Default Primary View */}
          <div className="project-face project-face--front">
            <div className="project-poster-meta">
              <span>{project.index}</span>
              <span>{project.region}</span>
            </div>

            {hasPhoto ? (
              <div className="project-poster-frame-wrap">
                <div className="project-poster-browser">
                  <div className="project-poster-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <small>{project.domain}</small>
                  </div>
                  <div className="project-poster-img">
                    <img
                      src={project.image!}
                      alt={`${project.title} live website`}
                      loading="lazy"
                    />
                  </div>
                </div>
                <span className="project-poster-pill">{project.posterSub}</span>
              </div>
            ) : (
              <div className="project-poster-typo">
                <span className="project-poster-mono">{project.monogram}</span>
                <span className="project-poster-kicker">{project.kicker}</span>
              </div>
            )}
          </div>

          {/* Alternate Hover Reveal View (revealed under the thick marker wipe!) */}
          <div className="project-face project-face--back" aria-hidden="true">
            <div className="project-back-top">
              <span>{project.year}</span>
              <span>{project.shortCategory}</span>
            </div>
            <div className="project-back-body">
              <div className="project-back-title">{project.title}</div>
              <p>{project.summary}</p>
              <div className="project-back-stats">
                {project.highlights.map((h) => (
                  <div key={h.label}>
                    <strong>{h.value}</strong>
                    <small>{h.label}</small>
                  </div>
                ))}
              </div>
              <span className="project-back-cta">View Case Study ↗</span>
            </div>
          </div>
        </div>
      </div>

      <div className="project-detail">
        <div className="project-detail-left">
          <div
            className="project-logo"
            style={{ backgroundColor: project.posterBg, color: project.posterInk }}
            aria-hidden="true"
          >
            {project.monogram}
          </div>
          <div className="project-name-stack">
            <h3 className="project-name-text">{project.title}</h3>
            <div className="project-detail-text">{project.category}</div>
          </div>
        </div>
        <ArrowCircle className="projects-arrow" />
      </div>
    </article>
  );
};
