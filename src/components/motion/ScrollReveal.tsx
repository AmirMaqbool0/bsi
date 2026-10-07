'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  staggerIndex?: number;
}

export function ScrollReveal({
  children,
  delay = 0,
  className = '',
  staggerIndex = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Safety net: force reveal after 2000ms no matter what
    const safetyTimer = setTimeout(() => {
      setIsIn(true);
      el.classList.add('in');
    }, 2000);

    if (!('IntersectionObserver' in window)) {
      setIsIn(true);
      el.classList.add('in');
      clearTimeout(safetyTimer);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsIn(true);
            el.classList.add('in');
            observer.unobserve(el);
            clearTimeout(safetyTimer);
          }
        });
      },
      {
        rootMargin: '0px 0px -12% 0px',
        threshold: 0.12,
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimeout(safetyTimer);
    };
  }, []);

  const totalDelay = delay + staggerIndex * 0.09;

  return (
    <div
      ref={ref}
      className={`reveal ${isIn ? 'in' : ''} ${className}`}
      style={totalDelay > 0 ? { transitionDelay: `${totalDelay}s` } : undefined}
    >
      {children}
    </div>
  );
}
