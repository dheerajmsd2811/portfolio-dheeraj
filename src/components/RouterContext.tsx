import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  path: string;
  navigate: (to: string, opts?: { hash?: string }) => void;
  isContactOpen: boolean;
  openContact: (presetSubject?: string) => void;
  closeContact: () => void;
  contactPreset: string;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(raw: string): string {
  const hash = raw.replace(/^#/, '');
  if (!hash || hash === '/') return '/';
  return hash.startsWith('/') ? hash : `/${hash}`;
}

function getInitialPath(): string {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('/')) return hash.replace(/(.)\/+$/, '$1');
  const pn = window.location.pathname;
  if (pn && pn !== '/' && pn !== '/index.html') return pn.replace(/\/+$/, '');
  return '/';
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(() => getInitialPath());
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactPreset, setContactPreset] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      setPath(normalizePath(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    const onPop = () => setPath(getInitialPath());
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onPop);
    };
  }, []);

  const navigate = useCallback((to: string, opts?: { hash?: string }) => {
    const next = normalizePath(to);
    setIsContactOpen(false);
    const samePage = getInitialPath() === next;
    if (!samePage) window.history.pushState(null, '', next);
    setPath(next);

    if (opts?.hash) {
      const targetId = opts.hash.replace(/^#/, '');
      const delay = samePage ? 40 : 120;
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, delay);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const openContact = useCallback((presetSubject = '') => {
    setContactPreset(presetSubject);
    setIsContactOpen(true);
  }, []);

  const closeContact = useCallback(() => {
    setIsContactOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isContactOpen) {
        closeContact();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isContactOpen, closeContact]);

  useEffect(() => {
    document.body.classList.toggle('overlay-open', isContactOpen);
  }, [isContactOpen]);

  return (
    <RouterContext.Provider
      value={{ path, navigate, isContactOpen, openContact, closeContact, contactPreset }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used within RouterProvider');
  return ctx;
}
