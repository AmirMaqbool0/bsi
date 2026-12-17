'use client';

import { coreIdeaCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import { coreIdea as coreIdeaDefault } from '@/content/about';
import { usePinnedSteps } from '@/hooks/usePinnedSteps';
import { Eyebrow } from '@/components/ui/Typography';
import { GlyphArt } from '@/components/visuals/AboutGlyphs';

/** Visual for each stage: signal → interface → code → intelligence → growth. */
const stageArt = ['signals', 'ui', 'code', 'ai', 'growth'] as const;

/**
 * ABOUT · 03 — The core idea (signature scene).
 * "Ideas are only the beginning." then the pipeline builds itself:
 * IDEA → DESIGN → TECHNOLOGY → INTELLIGENCE → GROWTH. Completed stages collect in the
 * chain above while the active stage owns the screen.
 */
export function CoreIdea() {
  const coreIdea = useContent('about.coreIdea', coreIdeaDefault);
  const copy = useContent('copy.about.coreIdea', coreIdeaCopy);
  const steps = coreIdea.steps;
  // step 0 = the intro statement, then one step per stage
  const { ref, active } = usePinnedSteps<HTMLElement>(steps.length + 1, {
    perStep: 0.7,
  });
  const stage = active - 1;

  return (
    <section
      ref={ref}
      className={`ab-core ${active > 0 ? 'is-pipeline' : ''}`}
      aria-labelledby="ab-core-title"
    >
      <div className="ab-core__inner container">
        <Eyebrow index="02">{copy.smallLabel}</Eyebrow>

        <h2 id="ab-core-title" className="ab-core__intro">
          {coreIdea.intro.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </h2>

        <ol className="ab-core__chain" aria-label="From idea to growth">
          {steps.map((s, i) => (
            <li
              key={s.word}
              className={i < stage ? 'is-done' : i === stage ? 'is-active' : ''}
            >
              <span className="ab-core__chain-num">
                {String(i + 1).padStart(2, '0')}
              </span>
              {s.word}
            </li>
          ))}
        </ol>

        <div className="ab-core__stage">
          {steps.map((s, i) => (
            <div
              key={s.word}
              className={`ab-core__step ${i === stage ? 'is-active' : ''} ${i < stage ? 'is-past' : ''}`}
            >
              <span className="ab-core__bg-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="ab-core__copy">
                <p className="ab-core__word">
                  <span
                    className={i === steps.length - 1 ? 'text-gradient' : ''}
                  >
                    {s.word}.
                  </span>
                </p>
                <p className="ab-core__line">{s.line}</p>
              </div>
              <div className="ab-core__art" aria-hidden="true">
                <GlyphArt glyph={stageArt[i]} />
              </div>
            </div>
          ))}
        </div>

        <div className="ab-core__rail" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
