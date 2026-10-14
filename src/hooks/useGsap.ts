'use client';

import {
  useEffect,
  useLayoutEffect,
  useRef,
  type DependencyList,
  type RefObject,
} from 'react';
import { gsap } from '@/lib/gsap';

export const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Scoped GSAP context bound to a container ref. Every tween / ScrollTrigger / matchMedia
 * created inside `setup` is reverted automatically on unmount or when deps change.
 *
 * Sections near the viewport are set up synchronously (no flash before their intro).
 * Sections further down are set up in their own task right after hydration: running every
 * section's tweens and ScrollTriggers inside React's single commit produced one long
 * main-thread task (each setup forces a style/layout pass). Deferred setups queue in commit
 * order, so ScrollTrigger creation order — which pinned sections depend on — is unchanged.
 */
export function useGsap<T extends HTMLElement = HTMLElement>(
  setup: (ctx: gsap.Context, root: T) => void | (() => void),
  deps: DependencyList = []
): RefObject<T | null> {
  const ref = useRef<T>(null);
  useIsomorphicLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    let cleanup: void | (() => void);
    let ctx: gsap.Context | null = null;
    const run = () => {
      ctx = gsap.context((self) => {
        cleanup = setup(self, root);
      }, root);
    };
    const far = root.getBoundingClientRect().top > window.innerHeight * 1.5;
    const timer = far ? window.setTimeout(run, 0) : 0;
    if (!far) run();
    return () => {
      window.clearTimeout(timer);
      if (typeof cleanup === 'function') cleanup();
      ctx?.revert();
    };
  }, deps);
  return ref;
}
