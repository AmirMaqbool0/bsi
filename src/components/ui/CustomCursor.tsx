'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';

type CursorState = '' | 'link' | 'view' | 'drag' | 'media' | 'text';

const LABELS: Partial<Record<CursorState, string>> = {
  view: 'View project',
  drag: 'Drag',
  media: 'Explore',
};

/**
 * Desktop-only cursor: a precise dot + a lagging ring that morphs by context.
 * Set `data-cursor="link|view|drag|media"` on any element to change its state.
 * Disabled for touch, coarse pointers and reduced motion.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>('');
  const [pressed, setPressed] = useState(false);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mql = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );
    const update = () => setEnabled(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    document.documentElement.classList.add('has-cursor');
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'none' });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'none' });
    const rx = gsap.quickTo(ring.current, 'x', {
      duration: 0.45,
      ease: 'power3.out',
    });
    const ry = gsap.quickTo(ring.current, 'y', {
      duration: 0.45,
      ease: 'power3.out',
    });
    let last: CursorState = '';
    let visible = false;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!visible) {
        visible = true;
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY });
        gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const target = (e.target as Element | null)?.closest<HTMLElement>(
        '[data-cursor], input, textarea'
      );
      let next: CursorState = '';
      if (target) {
        if (target.matches('input, textarea')) next = 'text';
        else next = (target.dataset.cursor as CursorState) || 'link';
      }
      if (next !== last) {
        last = next;
        setState(next);
      }
    };
    const leave = () => {
      visible = false;
      gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.2 });
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, [enabled]);

  if (!enabled) return null;
  const label = LABELS[state];
  return (
    <div className="cursor" aria-hidden="true">
      <div ref={dot} className={`cursor__dot ${state ? `is-${state}` : ''}`} />
      <div
        ref={ring}
        className={`cursor__ring ${state ? `is-${state}` : ''} ${pressed ? 'is-pressed' : ''}`}
      >
        <span className="cursor__label">
          {label}
          {state === 'view' && ' →'}
          {state === 'drag' && ' ↔'}
        </span>
      </div>
    </div>
  );
}
