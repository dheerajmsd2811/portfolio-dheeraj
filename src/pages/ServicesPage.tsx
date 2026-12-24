import { ProcessSteps } from '../components/ProcessSteps';
import React from 'react';
import { SERVICES as DETAILED_SERVICES } from '../data/services';
import { SERVICES as VISUAL_SERVICES } from '../data/portfolio';
import { CtaPillButton } from '../components/BrandMark';
import { ServiceIcon } from '../components/Illustrations';
import { useRouter } from '../components/RouterContext';

export const ServicesPage: React.FC = () => {
  const { navigate, openContact } = useRouter();

  return (
    <div className="subpage services-page">
      <section className="subpage-hero">
        <div className="container">
          <div className="about-text">Capabilities · 6 Core Services</div>
          <h1 className="subpage-h1">
            <span className="hero-kw">Website development services in Bangalore</span>{' '}
            <span className="block">THIS IS</span>{' '}
            <span className="block subpage-h1--orange">MY THING</span>
          </h1>
          <p className="subpage-lead">
            Business websites, Shopify stores, WordPress sites and ongoing care for Bangalore startups and small businesses. You work directly with the person who designs and builds them.
          </p>
        </div>
      </section>

      <section className="services-directory">
        <div className="container">
          <div className="services-cards-grid">
            {DETAILED_SERVICES.map((service) => {
              const iconMeta = VISUAL_SERVICES.find((s) => s.id === service.id);
              const href = `/services/${service.id}`;
              return (
                <article key={service.id} className="service-dir-card-wrap">
                  <a
                    href={href}
                    className="service-dir-card"
                    onClick={(e) => {
                      if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate(href);
                      }
                    }}
                  >
                    <div className="service-dir-card__top">
                      <span className="service-dir-card__num">{service.index}</span>
                      {iconMeta && (
                        <div className="service-dir-card__icon">
                          <ServiceIcon type={iconMeta.iconType} />
                        </div>
                      )}
                    </div>
                    <h2 className="service-dir-card__title">{service.title}</h2>
                    <p className="service-dir-card__summary">{service.summary}</p>
                    <div className="service-dir-card__chips">
                      {service.deliverables.slice(0, 3).map((d) => (
                        <span key={d}>{d}</span>
                      ))}
                    </div>
                    <span className="service-dir-card__cta">Explore service ↗</span>
                  </a>
                </article>
              );
            })}
          </div>

          <div className="projects-end">
            <div className="projects-end-inner-wrapper">
              <p className="projects-end-para">Not sure which service fits best?</p>
              <CtaPillButton label="Let’s Talk" onClick={() => openContact('Help scoping a project')} />
            </div>
          </div>
        </div>
      </section>
      <ProcessSteps />
    </div>
  );
};
