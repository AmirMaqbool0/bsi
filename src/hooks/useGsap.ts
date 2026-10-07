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
    const ctx = gsap.context((self) => {
      cleanup = setup(self, root);
    }, root);
    return () => {
      if (typeof cleanup === 'function') cleanup();
      ctx.revert();
    };
  }, deps);
  return ref;
}
