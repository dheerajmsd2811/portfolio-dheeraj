import React, { useEffect } from 'react';

interface PreloaderProps {
  onDone: () => void;
}

/**
 * The prerendered HTML shell already paints the branded header and blush hero
 * on first byte, so an opaque loading curtain only creates a visual flash and
 * hurts LCP. Immediately hand off to the interactive React app.
 */
export const Preloader: React.FC<PreloaderProps> = ({ onDone }) => {
  useEffect(() => {
    onDone();
  }, [onDone]);

  return null;
};
