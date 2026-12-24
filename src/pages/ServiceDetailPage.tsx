import React, { useState } from 'react';
import { SERVICES as DETAILED_SERVICES } from '../data/services';
import { PROJECTS, SERVICES as VISUAL_SERVICES } from '../data/portfolio';
import { CtaPillButton } from '../components/BrandMark';
import { ServiceIcon } from '../components/Illustrations';
import { ProjectCard } from '../components/ProjectCard';
import { useRouter } from '../components/RouterContext';

interface ServiceDetailPageProps {
  serviceId: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId }) => {
  const { navigate, openContact } = useRouter();
  const service = DETAILED_SERVICES.find((s) => s.id === serviceId);
  const [openFaq, setOpenFaq] = useState<number>(0);

  if (!service) {
    return (
      <div className="subpage case-not-found">
        <div className="container">
          <h1 className="subpage-h1">Service not found</h1>
          <CtaPillButton href="/services" label="All services" onClick={() => navigate('/services')} />
        </div>
      </div>
    );
  }

  const iconMeta = VISUAL_SERVICES.find((s) => s.id === service.id);
  const relatedProjects = PROJECTS.filter((p) => service.featuredProjectIds?.includes(p.id));
  const relatedServices = DETAILED_SERVICES.filter((s) => service.relatedIds.includes(s.id));

  return (
    <article className="subpage service-detail-page">
      <section className="subpage-hero service-detail-hero">
        <div className="container service-detail-hero__grid">
          <div>
            <div className="about-text">Service {service.index} · {service.title}</div>
            <h1 className="subpage-h1">
              <span className="block subpage-h1--orange">{service.title}</span>{' '}
              <span className="hero-kw">{service.title} services in Bangalore</span>
            </h1>
            <p className="subpage-lead">{service.lead}</p>
            <div className="about-hero-actions">
              <CtaPillButton
                label={`Book ${service.title}`}
                onClick={() => openContact(`${service.title} inquiry`)}
              />
            </div>
          </div>

          {iconMeta && (
            <div className="service-detail-hero__icon">
              <ServiceIcon type={iconMeta.iconType} />
            </div>
          )}
        </div>
      </section>

      <section className="service-detail-body">
        <div className="container">
          {/* Editorial overview + Deliverables */}
          <div className="service-overview-grid">
            <div className="service-overview-copy">
              <div className="about-text">Overview</div>
              <h2 className="section-heading">{service.h1}</h2>
              {service.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="service-deliverables-box">
              <div className="about-text">What’s Included</div>
              <ul>
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <span className="deliv-dot" aria-hidden="true">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 4-step process */}
          <div className="service-process-block">
            <div className="about-text">How It Works</div>
            <h2 className="section-heading">THE PROCESS</h2>
            <div className="process-grid">
              {service.process.map((p, idx) => (
                <div key={p.step} className="process-card">
                  <span className="process-card__num">0{idx + 1}</span>
                  <h3>{p.step}</h3>
                  <p>{p.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Service FAQs */}
          {service.faqs.length > 0 && (
            <div className="service-faqs-block">
              <div className="about-text">Quick Answers</div>
              <h2 className="section-heading">FAQ</h2>
              <div className="service-faq-list">
                {service.faqs.map((f, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={f.q} className={`faq-block ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="question-block"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                      >
                        <span className="faq-ques">{f.q}</span>
                        <span className="faq-plus" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                      </button>
                      <div className="faq-block-btm" aria-hidden={!isOpen}>
                        <div className="faq-btm-inner">
                          <div className="answer-row">
                            <div className="answer-block">
                              <p className="faq-answer">{f.a}</p>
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
          )}

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div className="service-related-projects">
              <div className="section-heading--row">
                <div>
                  <div className="about-text">Proof in Production</div>
                  <h2 className="section-heading">RELATED WORK</h2>
                </div>
                <CtaPillButton href="/work" label="See all work" onClick={() => navigate('/work')} />
              </div>
              <div className="projects-list projects-list--2">
                {relatedProjects.slice(0, 2).map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </div>
          )}

          {/* Related Services */}
          <div className="service-related-strip">
            <div className="about-text">Also Worth Exploring</div>
            <div className="related-service-pills">
              {relatedServices.map((rs) => {
                const href = `/services/${rs.id}`;
                return (
                  <a
                    key={rs.id}
                    href={href}
                    className="related-service-pill"
                    onClick={(e) => {
                      if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate(href);
                      }
                    }}
                  >
                    <span>{rs.index}</span>
                    <strong>{rs.title}</strong>
                    <span>↗</span>
                  </a>
                );
              })}
              <a
                href="/freelance-web-developer-bangalore"
                className="related-service-pill"
                onClick={(e) => {
                  if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/freelance-web-developer-bangalore');
                  }
                }}
              >
                <span>BLR</span>
                <strong>Hire in Bangalore</strong>
                <span>↗</span>
              </a>
              <a
                href="/freelance-web-developer-india"
                className="related-service-pill"
                onClick={(e) => {
                  if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/freelance-web-developer-india');
                  }
                }}
              >
                <span>IN</span>
                <strong>Hire in India</strong>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};
