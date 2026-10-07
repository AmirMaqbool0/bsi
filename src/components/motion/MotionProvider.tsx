'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

interface MotionContextType {
  prefersReducedMotion: boolean;
  isMounted: boolean;
}

const MotionContext = createContext<MotionContextType>({
  prefersReducedMotion: false,
  isMounted: false,
});

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    // Global fail-safe: add .in to every remaining .reveal element after 2000ms
    const safetyTimeout = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
        el.classList.add('in');
      });
    }, 2000);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
      clearTimeout(safetyTimeout);
    };
  }, []);

  return (
    <MotionContext.Provider value={{ prefersReducedMotion, isMounted }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
