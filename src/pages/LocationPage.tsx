import React from 'react';
import { LOCATION_PAGES } from '../data/services';
import { PROFILE } from '../data/portfolio';
import { useRouter } from '../components/RouterContext';

export const LocationPage: React.FC<{ id: keyof typeof LOCATION_PAGES }> = ({ id }) => {
  const page = LOCATION_PAGES[id];
  const { openContact } = useRouter();
  return (
    <article className="location-page">
      <h1>{page.h1}</h1>
      <p>{page.lead}</p>
      {page.body.map((t) => <p key={t}>{t}</p>)}
      <h2>What you can hire me for</h2>
      <ul>{page.included.map((t) => <li key={t}>{t}</li>)}</ul>
      <p>
        <button type="button" onClick={() => openContact()}>Get a quote</button>
        <a href={`https://wa.me/${PROFILE.phoneHref.replace(/\D/g, '')}`}>WhatsApp me</a>
        <a href={PROFILE.phoneHref}>Call {PROFILE.phone}</a>
      </p>
    </article>
  );
};
