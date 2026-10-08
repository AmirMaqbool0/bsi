'use client';

import { useState } from 'react';
import { gsap, mq, ScrollTrigger } from '@/lib/gsap';
import { useGsap } from './useGsap';

/**
 * Pins a section and advances a discrete step index as the user scrolls through it.
 * Exactly one step is active at any time (no scrubbed in-between states), and the
 * section exposes `--step-progress` (0 → 1) for progress rails in CSS.
 * Desktop/tablet with motion only — elsewhere the section scrolls normally.
 */
export function usePinnedSteps<T extends HTMLElement = HTMLElement>(
  count: number,
  { perStep = 0.75 }: { perStep?: number } = {}
) {
  const [active, setActive] = useState(0);

  const ref = useGsap<T>(
    (_ctx, root) => {
      const mm = gsap.matchMedia();
      mm.add(mq.desktop, () => {
        let current = 0;
        root.style.setProperty('--step-progress', '0');
        ScrollTrigger.create({
          trigger: root,
          start: 'top top',
          end: () => `+=${window.innerHeight * perStep * count}`,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            root.style.setProperty('--step-progress', self.progress.toFixed(4));
            const idx = Math.min(count - 1, Math.floor(self.progress * count));
            if (idx !== current) {
              current = idx;
              setActive(idx);
            }
          },
        });
        return () => {
          root.style.removeProperty('--step-progress');
          setActive(0);
        };
      });
      return () => mm.revert();
    },
    [count, perStep]
  );

  return { ref, active };
}
