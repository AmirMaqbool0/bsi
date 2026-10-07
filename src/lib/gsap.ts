'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Centralised motion language — fast for UI, medium for sections, slow for cinema. */
export const motion = {
  ease: {
    out: 'expo.out',
    inOut: 'power3.inOut',
    soft: 'power2.out',
    cinema: 'power4.inOut',
  },
  duration: {
    ui: 0.35,
    reveal: 0.9,
    section: 1.2,
    cinema: 1.6,
  },
  stagger: {
    chars: 0.022,
    words: 0.06,
    items: 0.08,
  },
} as const;

/** Media queries used with gsap.matchMedia() so heavy scenes only run where they should. */
export const mq = {
  desktop: '(min-width: 680px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 679.98px) and (prefers-reduced-motion: no-preference)',
  motion: '(prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
} as const;

export { gsap, ScrollTrigger, SplitText };
