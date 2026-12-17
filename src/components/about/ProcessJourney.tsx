'use client';

import { processJourneyCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import { aboutProcess as aboutProcessDefault } from '@/content/about';
import { usePinnedSteps } from '@/hooks/usePinnedSteps';
import { ProcessArt } from '@/components/visuals/AboutGlyphs';
import { Eyebrow } from '@/components/ui/Typography';

/**
 * ABOUT · 12 — Our process. Pinned journey: a progress line travels across seven stages,
 * each with its own abstract visual (signals → architecture → UI → code → nodes → deploy → growth).
 */
export function ProcessJourney() {
  const aboutProcess = useContent('about.aboutProcess', aboutProcessDefault);
  const copy = useContent('copy.about.processJourney', processJourneyCopy);
  const { ref, active } = usePinnedSteps<HTMLElement>(aboutProcess.length, {
    perStep: 0.55,
  });
  const step = aboutProcess[active];

  return (
    <section
      ref={ref}
      className="ab-process"
      aria-labelledby="ab-process-title"
    >
      <div className="ab-process__inner container">
        <header className="ab-process__head">
          <Eyebrow index="10">{copy.smallLabel}</Eyebrow>
          <h2 id="ab-process-title" className="h-display">
            {copy.heading}{' '}
            <span className="text-silver">{copy.headingAccent}</span>
          </h2>
        </header>

        <div className="ab-process__track">
          <span className="ab-process__line" aria-hidden="true">
            <span />
          </span>
          <ol className="ab-process__stops" aria-label="Process stages">
            {aboutProcess.map((s, i) => (
              <li
                key={s.number}
                className={`ab-process__stop ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}
              >
                <span className="ab-process__dot" aria-hidden="true" />
                <span className="ab-process__stop-num">{s.number}</span>
                <span className="ab-process__stop-title">{s.title}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="ab-process__stage">
          {aboutProcess.map((s, i) => (
            <article
              key={s.number}
              className={`ab-process__panel ${i === active ? 'is-active' : ''}`}
            >
              <span className="ab-process__bg-num" aria-hidden="true">
                {s.number}
              </span>
              <div className="ab-process__copy">
                <span className="ab-process__num">{s.number}</span>
                <h3 className="ab-process__title">{s.title}</h3>
                <p className="ab-process__text">{s.text}</p>
              </div>
              <div className="ab-process__art">
                <ProcessArt glyph={s.glyph} />
              </div>
            </article>
          ))}
        </div>
        <span className="sr-only" aria-live="polite">
          {copy.text} {step.number}: {step.title}
        </span>
      </div>
    </section>
  );
}
