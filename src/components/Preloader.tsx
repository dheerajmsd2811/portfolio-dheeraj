import React, { useEffect, useState } from 'react';
import { BrandWordmark } from './BrandMark';

interface PreloaderProps {
  onDone: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onDone }) => {
  const [phase, setPhase] = useState<'drawing' | 'exit' | 'gone'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'gone';
    }
    return 'drawing';
  });

  useEffect(() => {
    if (phase === 'gone') {
      onDone();
      return;
    }
    const t1 = window.setTimeout(() => setPhase('exit'), 1050);
    const t2 = window.setTimeout(() => {
      setPhase('gone');
      onDone();
    }, 1600);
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
        }, 400);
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
