'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { markIntroReady } from '@/lib/intro';
import { BrandMark } from '@/components/ui/BrandMark';

/**
 * ~1.2s opening: mark + progress line, then the mark flies into the navbar slot and the
 * curtain lifts to reveal the hero. Only visible when the inline head script added
 * `.intro-pending` (JS on, motion allowed) — so it can never block a no-JS visitor.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const finish = () => {
      html.classList.remove('intro-pending');
      markIntroReady();
    };
    if (!html.classList.contains('intro-pending') || !root.current) {
      finish();
      return;
    }

    const counter = { v: 0 };
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from(mark.current, { autoAlpha: 0, scale: 0.86, duration: 0.5 })
      .to(
        counter,
        {
          v: 100,
          duration: 0.8,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (count.current)
              count.current.textContent = String(
                Math.round(counter.v)
              ).padStart(3, '0');
          },
        },
        0.1
      )
      .fromTo(
        bar.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: 'power2.inOut' },
        0.1
      )
      .add(() => {
        // FLIP the loader mark into the navbar logo position.
        const target = document.querySelector<HTMLElement>(
          '.navbar [data-logo-mark]'
        );
        const m = mark.current;
        if (!target || !m) return;
        const a = m.getBoundingClientRect();
        const b = target.getBoundingClientRect();
        gsap.to(m, {
          x: b.left + b.width / 2 - (a.left + a.width / 2),
          y: b.top + b.height / 2 - (a.top + a.height / 2),
          scale: b.width / a.width,
          duration: 0.75,
          ease: 'expo.inOut',
        });
      })
      .to('.loader__meta', { autoAlpha: 0, duration: 0.25 }, '<')
      .to(
        root.current,
        { clipPath: 'inset(0 0 100% 0)', duration: 0.75, ease: 'expo.inOut' },
        '<0.15'
      )
      .add(finish, '-=0.45')
      .set(root.current, { display: 'none' });

    const failsafe = window.setTimeout(finish, 3500);
    return () => {
      window.clearTimeout(failsafe);
      tl.kill();
    };
  }, []);

  return (
    <div ref={root} className="loader" aria-hidden="true">
      <div ref={mark} className="loader__mark">
        <BrandMark size={128} tone="silver" glow />
      </div>
      <div className="loader__meta">
        <span className="loader__label">BSi Innovation</span>
        <span className="loader__bar">
          <span ref={bar} />
        </span>
        <span ref={count} className="loader__count">
          000
        </span>
      </div>
    </div>
  );
}
