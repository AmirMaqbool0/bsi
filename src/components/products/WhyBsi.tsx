'use client';

import { whyBsiCopy } from '@/content/copy/products';
import { useContent } from '@/components/common/ContentProvider';
import { whyBsi as whyBsiDefault } from '@/content/products';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/** PRODUCTS · 11 — Why BSi. Differentiators only; no awards, stats or testimonials. */
export function WhyBsi() {
  const copy = useContent('copy.products.whyBsi', whyBsiCopy);
  const whyBsi = useContent('products.whyBsi', whyBsiDefault);
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="pd-why" aria-labelledby="pd-why-title">
      <div className="container">
        <div className="pd-why__head">
          <Eyebrow index="07">{copy.smallLabel}</Eyebrow>
          <RevealText id="pd-why-title" className="pd-why__title">
            {copy.heading}{' '}
            <span className="text-silver">{copy.headingAccent}</span>
          </RevealText>
          <p className="pd-why__lede" data-reveal>
            {copy.text}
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
