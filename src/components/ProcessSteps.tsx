import React from 'react';

const STEPS = [
  ['Tell me what you need', 'Share your business, the pages you want and any sites you like.'],
  ['Scope and quote', 'You get the scope, timeline and price in writing before work starts.'],
  ['Design and build', 'You review progress along the way and ask for changes early.'],
  ['Launch and support', 'I test on phones and desktop, publish the site and walk you through it.'],
];

export const ProcessSteps: React.FC = () => (
  <section className="process-steps">
    <div className="process-steps__intro">
      <h2>How your website gets built</h2>
      <p>Four steps, and you know what happens at each one.</p>
    </div>
    <ol>
      {STEPS.map(([title, text], i) => (
        <li key={title}>
          <span aria-hidden="true">{i + 1}</span>
          <div><h3>{title}</h3><p>{text}</p></div>
        </li>
      ))}
    </ol>
  </section>
);
