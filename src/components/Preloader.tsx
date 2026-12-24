import React, { useEffect, useState } from 'react';
import { BrandWordmark } from './BrandMark';

interface PreloaderProps {
  onDone: () => void;
}

const SESSION_KEY = 'dk_intro_seen';

export const Preloader: React.FC<PreloaderProps> = ({ onDone }) => {
  const [phase, setPhase] = useState<'drawing' | 'exit' | 'gone'>(() => {
    if (typeof window === 'undefined') return 'gone';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'gone';
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') return 'gone';
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
    return 'drawing';
  });

  useEffect(() => {
    if (phase === 'gone') {
      onDone();
      return;
    }
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors.
    }
    const t1 = window.setTimeout(() => setPhase('exit'), 280);
    const t2 = window.setTimeout(() => {
      setPhase('gone');
      onDone();
    }, 620);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div
      className={`loader ${phase === 'exit' ? 'loader--exit' : ''}`}
      onClick={() => {
        setPhase('exit');
        window.setTimeout(() => {
          setPhase('gone');
          onDone();
        }, 240);
      }}
      role="status"
      aria-label="Loading portfolio"
    >
      <svg className="loader__bg-stroke" viewBox="0 0 1440 900" fill="none" aria-hidden="true">
        <path
          d="M-120 680 C240 280, 520 820, 860 360 C1120 12, 1340 420, 1580 180"
          stroke="#FF5400"
          strokeOpacity="0.11"
          strokeWidth="28"
          strokeLinecap="round"
        />
      </svg>

      <div className="loader__center">
        <BrandWordmark className="loader__logo-svg" color="#FF5400" strokeDraw />
      </div>
    </div>
  );
};
