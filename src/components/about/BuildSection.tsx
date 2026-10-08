'use client';

import { useEffect, useRef, useState } from 'react';
import { buildCategories } from '@/content/about';
import { ServiceVisual } from '@/components/visuals/ServiceVisual';
import { SectionHeading } from '@/components/ui/Typography';
import { useReveal } from '@/hooks/useMotionHooks';

/**
 * ABOUT · 09 — What we build. Categories of systems (not a service list). On desktop a
 * sticky stage shows the visual for the category crossing the centre of the screen (or the
 * one under the cursor); on mobile each category carries its own visual.
 * Visuals reuse the Home service scenes — no fabricated project imagery.
 */
export function BuildSection() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const revealRef = useReveal<HTMLElement>();

  useEffect(() => {
    const items =
      listRef.current?.querySelectorAll<HTMLElement>('.ab-build__item');
    if (!items?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: '-48% 0px -48% 0px' }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const cat = buildCategories[active];

  return (
    <section
      ref={revealRef}
      className="ab-build"
      aria-labelledby="ab-build-title"
    >
      <div className="container">
        <SectionHeading
          index="08"
          eyebrow="What we build"
          id="ab-build-title"
          title={
            <>
              Not deliverables.{' '}
              <span className="text-silver">Working systems.</span>
            </>
          }
          intro="The categories of things we design, engineer and grow — each one built to connect with the rest."
        />
        <div className="ab-build__body">
          <ol ref={listRef} className="ab-build__list">
            {buildCategories.map((c, i) => (
              <li
                key={c.title}
                data-index={i}
                className={`ab-build__item ${i === active ? 'is-active' : ''}`}
                onPointerEnter={(e) =>
                  e.pointerType === 'mouse' && setActive(i)
                }
              >
                <span className="ab-build__num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="ab-build__title">{c.title}</h3>
                  <p className="ab-build__text">{c.text}</p>
                </div>
                <div className="ab-build__inline-visual" aria-hidden="true">
                  <ServiceVisual active={c.scene} only />
                </div>
              </li>
            ))}
          </ol>
          <div className="ab-build__stage" aria-hidden="true">
            <div className="ab-build__stage-inner">
              <span className="ab-build__stage-label" key={cat.title}>
                {String(active + 1).padStart(2, '0')} — {cat.title}
              </span>
              <div className="ab-build__stage-visual">
                <ServiceVisual active={cat.scene} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
