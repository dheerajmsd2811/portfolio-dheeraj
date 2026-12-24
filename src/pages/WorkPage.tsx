import React, { useMemo, useState } from 'react';
import { PROJECTS, ProjectCategory, ProjectRegion, THEMES_URL } from '../data/portfolio';
import { CtaPillButton } from '../components/BrandMark';
import { ProjectCard } from '../components/ProjectCard';
import { useRouter } from '../components/RouterContext';

const CATEGORIES: ('All' | ProjectCategory)[] = ['All', 'Shopify', 'Development', 'UI/UX & Dev', 'Design'];
const REGIONS: ('All' | ProjectRegion)[] = ['All', 'UAE', 'India', 'Australia'];

export const WorkPage: React.FC = () => {
  const { openContact } = useRouter();
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [region, setRegion] = useState<'All' | ProjectRegion>('All');

  const filtered = useMemo(
    () =>
      PROJECTS.filter((p) => {
        const matchCat = category === 'All' || p.shortCategory === category;
        const matchReg = region === 'All' || p.region === region;
        return matchCat && matchReg;
      }),
    [category, region]
  );

  return (
    <div className="subpage work-page">
      <section className="subpage-hero">
        <div className="container">
          <div className="about-text">Full Archive · {PROJECTS.length} Live Builds</div>
          <h1 className="subpage-h1">
            <span className="hero-kw">Web design portfolio from Bangalore</span>{' '}
            <span className="block">ALL THE</span>{' '}
            <span className="block subpage-h1--orange">GOOD STUFF</span>
          </h1>
          <p className="subpage-lead">
            Online stores, business websites and UI/UX projects for clients in India, the UAE and Australia. See the kind of work I can do for your Bangalore business.
          </p>

          <div className="work-collections">
            <CtaPillButton label="Website Collections" href={THEMES_URL} external />
          </div>

          <div className="filter-bar">
            <div className="filter-group" role="group" aria-label="Filter by discipline">
              {CATEGORIES.map((cat) => (
                <button key={cat} type="button" className={`filter-pill ${category === cat ? 'is-active' : ''}`} onClick={() => setCategory(cat)}>
                  {cat}
                </button>
              ))}
            </div>
            <div className="filter-group" role="group" aria-label="Filter by region">
              {REGIONS.map((reg) => (
                <button key={reg} type="button" className={`filter-pill filter-pill--outline ${region === reg ? 'is-active' : ''}`} onClick={() => setRegion(reg)}>
                  {reg === 'All' ? 'All Regions' : reg}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="work-archive-body">
        {filtered.length > 0 ? (
          <div className="projects-list">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="empty-filter-state">
            <p>No builds match that combo yet.</p>
            <CtaPillButton label="Reset filters" onClick={() => { setCategory('All'); setRegion('All'); }} />
          </div>
        )}

        <div className="projects-end">
          <div className="projects-end-inner-wrapper">
            <p className="projects-end-para">Have a project that needs this energy?</p>
            <CtaPillButton label="Start a project" onClick={() => openContact('New project from Work page')} />
          </div>
        </div>
      </section>
    </div>
  );
};
