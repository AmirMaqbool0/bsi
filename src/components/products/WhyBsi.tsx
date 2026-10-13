'use client';

import { whyBsi } from '@/content/products';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/** PRODUCTS · 11 — Why BSi. Differentiators only; no awards, stats or testimonials. */
export function WhyBsi() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="pd-why" aria-labelledby="pd-why-title">
      <div className="container">
        <div className="pd-why__head">
          <Eyebrow index="07">Why BSi Innovation</Eyebrow>
          <RevealText id="pd-why-title" className="pd-why__title">
            AI that fits your business.{' '}
            <span className="text-silver">Not the other way around.</span>
          </RevealText>
          <p className="pd-why__lede" data-reveal>
            AI should solve a real problem, not be added because it&rsquo;s
            fashionable. We start with how your business works and build only
            what helps.
          </p>
        </div>
        <ol className="pd-why__list">
          {whyBsi.map((w, i) => (
            <li
              key={w.title}
              data-reveal
              data-reveal-delay={String((i % 4) * 0.06)}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
