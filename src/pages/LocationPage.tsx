import React from 'react';
import { LOCATION_PAGES, SERVICES } from '../data/services';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { useRouter } from '../components/RouterContext';

export const LocationPage: React.FC<{ id: keyof typeof LOCATION_PAGES }> = ({ id }) => {
  const page = LOCATION_PAGES[id];
  const { navigate, openContact } = useRouter();
  const projects = PROJECTS.filter((p) => (page.projectIds as readonly string[]).includes(p.id));
  const otherId =
    id === 'freelance-web-developer-bangalore'
      ? 'freelance-web-developer-india'
      : 'freelance-web-developer-bangalore';
  const other = LOCATION_PAGES[otherId];

  const handleLink = (to: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      navigate(to);
    }
  };

  return (
    <article className="location-page">
      <h1>{page.h1}</h1>
      <p>{page.lead}</p>
      {page.body.map((t) => (
        <p key={t}>{t}</p>
      ))}

      <h2>What you can hire me for</h2>
      <ul>
        {page.included.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <h2>Explore services</h2>
      <ul>
        {SERVICES.map((s) => (
          <li key={s.id}>
            <a href={`/services/${s.id}`} onClick={handleLink(`/services/${s.id}`)}>
              {s.title}
            </a>{' '}
            — {s.summary}
          </li>
        ))}
      </ul>

      {projects.length > 0 && (
        <>
          <h2>Recent client work</h2>
          <ul>
            {projects.map((p) => (
              <li key={p.id}>
                <a href={`/work/${p.id}`} onClick={handleLink(`/work/${p.id}`)}>
                  {p.title}
                </a>{' '}
                ({p.shortCategory}, {p.region}) — {p.summary}
              </li>
            ))}
          </ul>
        </>
      )}

      <h2>Helpful guides</h2>
      <ul>
        <li>
          <a
            href="/blog/hire-freelance-web-developer-bangalore"
            onClick={handleLink('/blog/hire-freelance-web-developer-bangalore')}
          >
            How to Hire a Freelance Web Developer in Bangalore
          </a>
        </li>
        <li>
          <a
            href="/blog/on-page-seo-checklist-small-business-website"
            onClick={handleLink('/blog/on-page-seo-checklist-small-business-website')}
          >
            On-Page SEO Checklist for Business &amp; Service Websites
          </a>
        </li>
        <li>
          <a href={`/${otherId}`} onClick={handleLink(`/${otherId}`)}>
            {other.h1}
          </a>
        </li>
      </ul>

      <p>
        <button type="button" onClick={() => openContact(`Inquiry from ${page.h1}`)}>
          Get a quote
        </button>
        <a
          href={`https://wa.me/${PROFILE.phoneHref.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp me
        </a>
        <a href={PROFILE.phoneHref}>Call {PROFILE.phone}</a>
        <a href="/work" onClick={handleLink('/work')}>
          See full portfolio
        </a>
      </p>
    </article>
  );
};
