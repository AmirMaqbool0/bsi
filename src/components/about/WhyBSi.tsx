'use client';

import { differentiators } from '@/content/about';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/** ABOUT · 15 — Why BSi? Real differentiators as oversized pairings, detail on hover/focus. */
export function WhyBSi() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="ab-diff" aria-labelledby="ab-diff-title">
      <div className="container">
        <Eyebrow index="13">What makes us different</Eyebrow>
        <RevealText id="ab-diff-title" className="h-display">
          Why BSi <span className="text-gradient">Innovation?</span>
        </RevealText>
        <ul className="ab-diff__list">
          {differentiators.map((d, i) => (
            <li key={d.a} className="ab-diff__row" tabIndex={0} data-reveal>
              <span className="ab-diff__num">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="ab-diff__pair">
                <span>{d.a}</span>
                <span className="ab-diff__plus" aria-hidden="true">
                  +
                </span>
                <span className="text-silver">{d.b}</span>
              </h3>
              <p className="ab-diff__text">{d.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
