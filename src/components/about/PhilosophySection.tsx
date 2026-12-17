'use client';

import { philosophySectionCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import { principles as principlesDefault } from '@/content/about';
import { usePinnedSteps } from '@/hooks/usePinnedSteps';
import { PrincipleArt } from '@/components/visuals/AboutGlyphs';
import { Eyebrow } from '@/components/ui/Typography';

/**
 * ABOUT · 08 — How we think. Pinned: exactly one principle dominates at a time — its title,
 * explanation and abstract visual — while the counter and rail track progress.
 * Mobile / reduced motion: the principles read as a vertical editorial list.
 */
export function PhilosophySection() {
  const principles = useContent('about.principles', principlesDefault);
  const copy = useContent(
    'copy.about.philosophySection',
    philosophySectionCopy
  );
  const { ref, active } = usePinnedSteps<HTMLElement>(principles.length, {
    perStep: 0.65,
  });

  return (
    <section ref={ref} className="ab-think" aria-labelledby="ab-think-title">
      <div className="ab-think__inner container">
        <header className="ab-think__head">
          <Eyebrow index="07">{copy.smallLabel}</Eyebrow>
          <h2 id="ab-think-title" className="ab-think__heading">
            {copy.heading}{' '}
            <span className="text-silver">{copy.headingAccent}</span>
          </h2>
          <div className="ab-think__counter" aria-hidden="true">
            <span key={active}>{String(active + 1).padStart(2, '0')}</span> /{' '}
            {String(principles.length).padStart(2, '0')}
          </div>
          <div className="ab-think__rail" aria-hidden="true">
            <span />
          </div>
        </header>

        <ol className="ab-think__list">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className={`ab-think__item ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}
            >
              <span className="ab-think__bg-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="ab-think__copy">
                <span className="ab-think__num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="ab-think__title">{p.title}</h3>
                <p className="ab-think__text">{p.text}</p>
              </div>
              <div className="ab-think__art">
                <PrincipleArt glyph={p.glyph} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
