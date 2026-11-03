'use client';

import { useState, type ReactNode } from 'react';
import { Plus } from 'lucide-react';
import { servicesFaq } from '@/content/servicesPage';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/**
 * SERVICES · 09 — FAQ. Accessible disclosure accordion (button + region).
 * Also used by /products with its own items; the defaults render the Services FAQ unchanged.
 */
export function ServicesFAQ({
  items = servicesFaq,
  index = '06',
  eyebrow = 'Questions',
  title = (
    <>
      Good to <span className="text-silver">know.</span>
    </>
  ),
  intro,
}: {
  items?: { q: string; a: string }[];
  index?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: string;
} = {}) {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section ref={ref} className="sv2-faq" aria-labelledby="sv2-faq-title">
      <div className="sv2-faq__grid container">
        <div className="sv2-faq__head">
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          <RevealText id="sv2-faq-title" className="sv2-faq__title">
            {title}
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
