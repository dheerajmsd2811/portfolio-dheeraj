import React, { useRef } from 'react';
import gsap from 'gsap';

interface WordmarkProps {
  className?: string;
  color?: string;
  strokeDraw?: boolean;
}

export const BrandWordmark: React.FC<WordmarkProps> = ({
  className = '',
  color = 'var(--brand-primary)',
  strokeDraw = false,
}) => (
  <svg
    className={className}
    viewBox="0 0 360 79"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="DHEERAJ"
    role="img"
  >
    <text
      x="180"
      y="64"
      textAnchor="middle"
      fontFamily="var(--font-primary)"
      fontWeight="800"
      fontSize="76"
      letterSpacing="-0.025em"
      fill={strokeDraw ? 'none' : color}
      stroke={strokeDraw ? color : 'none'}
      strokeWidth={strokeDraw ? 2.4 : 0}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={strokeDraw ? 'preloader-wordmark-text' : undefined}
    >
      DHEERAJ
    </text>
  </svg>
);

export const ArrowCircle: React.FC<{ className?: string; bg?: string; fg?: string }> = ({
  className = '',
  bg = 'var(--brand-primary)',
  fg = 'var(--brand-white)',
}) => (
  <span
    className={`cta-btn-arrow ${className}`}
    style={{ backgroundColor: bg, color: fg }}
    aria-hidden="true"
  >
    <svg viewBox="0 0 12 12" fill="none" className="svg-arrow-cta">
      <path
        d="M2.5 9.5L9.5 2.5M9.5 2.5H3.5M9.5 2.5V8.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

/**
 * Exact two26.studio white nav pill with `.stroke-fill` orange 7-loop zigzag
 * marker draw animation on hover!
 */
interface StrokeNavPillProps {
  href?: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

const MARKER_ZIGZAG_D =
  'M -6 8 L 12 34 L 24 4 L 38 34 L 50 4 L 64 34 L 82 4';

export const StrokeNavPill: React.FC<StrokeNavPillProps> = ({
  label,
  active = false,
  onClick,
  icon,
  className = '',
  href,
}) => {
  const Tag: any = href ? 'a' : 'button';
  const linkProps = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : { type: 'button' };
  const pathRef = useRef<SVGPathElement>(null);

  const onEnter = () => {
    const p = pathRef.current;
    if (!p) return;
    const len = p.getTotalLength();
    gsap.killTweensOf(p);
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, strokeWidth: 24 });
    gsap.to(p, {
      strokeDashoffset: 0,
      duration: 0.42,
      ease: 'power2.out',
    });
  };

  const onLeave = () => {
    const p = pathRef.current;
    if (!p) return;
    const len = p.getTotalLength();
    gsap.killTweensOf(p);
    gsap.to(p, {
      strokeDashoffset: -len,
      duration: 0.36,
      ease: 'power2.in',
      onComplete: () => {
        gsap.set(p, { strokeDashoffset: len, strokeWidth: 0 });
      },
    });
  };

  return (
    <Tag
      {...linkProps}
      className={`navbar-link-btn ${active ? 'is-active' : ''} ${className}`}
      onClick={onClick}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <span className="stroke-fill" aria-hidden="true">
        <svg viewBox="0 0 75 36" preserveAspectRatio="none" className="stroke-fill-code">
          <path
            ref={pathRef}
            d={MARKER_ZIGZAG_D}
            fill="none"
            stroke="var(--brand-primary)"
            strokeWidth="0"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="navlink-inner">
        {icon}
        <span className="navlink-text">{label}</span>
      </span>
    </Tag>
  );
};

/**
 * Exact two26.studio `Let's Talk` black pill button with expanding radial
 * `#FF5400` `.cta-btn-fill-hover` circle flood + subtle text/arrow nudge!
 */
export const CtaPillButton: React.FC<{
  label: string;
  onClick?: () => void;
  href?: string;
  className?: string;
}> = ({ label, onClick, href, className = '' }) => {
  const Tag: any = href ? 'a' : 'button';
  const linkProps = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : { type: 'button' };
  return (
  <Tag {...linkProps} className={`cta-btn ${className}`} onClick={onClick}>
    <span className="cta-btn-fill-hover" aria-hidden="true" />
    <span className="cta-text">{label}</span>
    <span className="cta-btn-arrow" aria-hidden="true">
      <svg viewBox="0 0 12 12" fill="none" className="svg-arrow-cta">
        <path
          d="M2.5 9.5L9.5 2.5M9.5 2.5H3.5M9.5 2.5V8.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  </Tag>
  );
};

export const WaveText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => (
  <span className={`wave-text ${className}`} aria-label={text}>
    {text.split('').map((ch, idx) => (
      <span
        key={`${ch}-${idx}`}
        className="wave-char"
        style={{ transitionDelay: `${idx * 16}ms` }}
        aria-hidden="true"
      >
        {ch === ' ' ? '\u00A0' : ch}
      </span>
    ))}
  </span>
);
