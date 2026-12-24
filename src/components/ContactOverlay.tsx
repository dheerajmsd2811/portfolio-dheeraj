import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { BrandWordmark, WaveText } from './BrandMark';
import { ContactHandIllustration } from './Illustrations';
import { useRouter } from './RouterContext';

// Free key from https://web3forms.com (safe to expose in client code).
const WEB3FORMS_KEY = 'bc7ff2d9-5640-44b0-bcd1-f25e226fb743';

/**
 * Exact two26.studio serpentine DrawSVG wipe transition (`viewBox="0 0 998 901"`,
 * `stroke-width="1600"`) into Signal Cherry Red `#E11D38`.
 */
export const ContactOverlay: React.FC = () => {
  const { isContactOpen, closeContact, contactPreset } = useRouter();
  const wipePathRef = useRef<SVGPathElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [rendered, setRendered] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Web Development');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const pathEl = wipePathRef.current;
    if (isContactOpen) {
      setRendered(true);
      setStatus('idle');
      if (contactPreset) setMessage('');

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.requestAnimationFrame(() => {
        if (!pathEl || prefersReduced) return;
        const len = pathEl.getTotalLength();
        gsap.killTweensOf(pathEl);
        gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(pathEl, {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: 'power3.inOut',
        });
        if (contentRef.current) {
          gsap.fromTo(
            contentRef.current,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.55, delay: 0.36, ease: 'power3.out' }
          );
        }
      });
    } else if (rendered) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!pathEl || prefersReduced) {
        setRendered(false);
        return;
      }
      const len = pathEl.getTotalLength();
      gsap.killTweensOf(pathEl);
      if (contentRef.current) {
        gsap.to(contentRef.current, { opacity: 0, duration: 0.22, ease: 'power2.in' });
      }
      gsap.to(pathEl, {
        strokeDashoffset: len,
        duration: 0.72,
        delay: 0.12,
        ease: 'power3.inOut',
        onComplete: () => setRendered(false),
      });
    }
  }, [isContactOpen]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const honey = new FormData(e.currentTarget).get('_honey');
    if (honey) return; // spam trap
    setStatus('sending');
    try {
      // Web3Forms emails each enquiry to the inbox linked to WEB3FORMS_KEY.
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, name, email, service, message, subject: `[Portfolio] ${service} enquiry from ${name}` }),
        signal: AbortSignal.timeout(10000),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message);
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  if (!rendered && !isContactOpen) return null;

  return (
    <div
      className={`contact-page ${isContactOpen ? 'is-active' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Contact Dheeraj Kumar"
    >
      {/* Full-viewport serpentine SVG wipe */}
      <svg
        className="contact-transition"
        viewBox="0 0 998 901"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          ref={wipePathRef}
          className="svg-tcontact"
          d="M372.5 886C372.5 886 879.181 886 855 766.5C801.982 504.5 19.5 1042.52 19.5 646.5C19.5 316.5 952.535 583.56 978 318.5C1000 89.5 193.6 431.263 111 221C34.6544 26.6589 565 19 565 19"
          stroke="var(--brand-primary)"
          strokeWidth="1600"
          strokeLinecap="round"
        />
      </svg>

      <div ref={contentRef} className="contact-page-inner" data-lenis-prevent>
        {/* Top bar */}
        <div className="contact-top">
          <BrandWordmark className="contact-logo" color="var(--brand-white)" />
          <button
            type="button"
            className="close-btn"
            onClick={closeContact}
            aria-label="Close contact overlay"
          >
            <svg width="8" height="8" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M1 1L9 9M9 1L1 9" stroke="#000" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span>Close</span>
          </button>
        </div>

        {/* Exact 56% / 44% layout */}
        <div className="contact-body">
          <div className="contact-left">
            <h2 className="contact-heading">
              <span>WANT TO</span>
              <span>START A NEW</span>
              <span>PROJECT?</span>
            </h2>
            <p className="contact-para">or just say hello!</p>

              <form className="contact-mini-form" onSubmit={handleSubmit}>
                <div className="contact-mini-form__row">
                  <input type="text" required placeholder="Your name" aria-label="Your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                  <input type="email" required placeholder="Your email" aria-label="Your email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="contact-mini-form__topics">
                  {['Web Development', 'Shopify Store', 'WordPress', 'UI/UX Design'].map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className={`topic-chip ${service === topic ? 'is-selected' : ''}`}
                      onClick={() => setService(topic)}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
                <textarea rows={2} required placeholder="Project goals & timeline..." aria-label="Project goals and timeline" value={message} onChange={(e) => setMessage(e.target.value)} />
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
                <button type="submit" className="contact-submit-btn" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
                <p className="contact-status" role="status">
                  {status === 'sent' && 'Thanks! Your message has been sent.'}
                  {status === 'error' && `Your message wasn’t sent. Please try again, or email ${PROFILE.email}.`}
                </p>
              </form>
            <div className="contact-actions">
              <button
                type="button"
                className="contact-action-pill contact-action-pill--ghost"
                onClick={copyEmail}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied!' : 'Copy email'}</span>
              </button>
            </div>
          </div>

          <div className="contact-right">
            <div className="contact-info-group">
              <div className="email-heading">INQUIRIES &amp; COMMISSIONS</div>
              <a href={`mailto:${PROFILE.email}`} className="email-link">
                <WaveText text={PROFILE.email} />
              </a>
            </div>
            <div className="contact-info-group">
              <div className="email-heading">PHONE &amp; WHATSAPP</div>
              <a href={PROFILE.phoneHref} className="email-link">
                <WaveText text={PROFILE.phone} />
              </a>
            </div>
            <div className="contact-info-group">
              <div className="email-heading">BASE</div>
              <div className="email-link email-link--static">{PROFILE.location}</div>
            </div>
          </div>
        </div>

        {/* Bottom socials */}
        <div className="contact-bottom">
          <div className="contact-socials">
            {PROFILE.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="contact-social">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="contact-img-wrap" aria-hidden="true">
          <ContactHandIllustration />
        </div>
      </div>
    </div>
  );
};
