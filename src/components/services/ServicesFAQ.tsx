'use client';

import { useContent } from '@/components/common/ContentProvider';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { FaqSection } from '@/content/faqs';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/**
 * The FAQ section of the home, services, products and about pages. Accessible disclosure
 * accordion (button + region). The page passes its own questions (see content/faqs.ts).
 */
export function ServicesFAQ({
  section,
  fallback,
  index = '06',
}: {
  section: 'faqs.home' | 'faqs.services' | 'faqs.products' | 'faqs.about';
  fallback: FaqSection;
  index?: string;
}) {
  const { eyebrow, title, titleAccent, intro, items } = useContent(
    section,
    fallback
  );
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section ref={ref} className="sv2-faq" aria-labelledby="sv2-faq-title">
      <div className="sv2-faq__grid container">
        <div className="sv2-faq__head">
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          <RevealText id="sv2-faq-title" className="sv2-faq__title">
            {title}
            {titleAccent && (
              <>
                {' '}
                <span className="text-silver">{titleAccent}</span>
              </>
            )}
          </RevealText>
          {intro && <p className="sv2-faq__intro">{intro}</p>}
        </div>
        <div className="sv2-faq__list">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`sv2-faq__item ${isOpen ? 'is-open' : ''}`}
                data-reveal
                data-reveal-delay={String(Math.min(i, 4) * 0.04)}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    data-cursor="link"
                  >
                    {f.q}
                    <span className="sv2-faq__icon" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="sv2-faq__a"
                  inert={!isOpen}
                >
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
