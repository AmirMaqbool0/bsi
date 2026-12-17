'use client';

import { aboutIntroCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import { whoWeAre as whoWeAreDefault } from '@/content/about';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/** ABOUT · 02 — Who we are. Editorial split: oversized statement + concise copy. */
export function AboutIntro() {
  const copy = useContent('copy.about.aboutIntro', aboutIntroCopy);
  const whoWeAre = useContent('about.whoWeAre', whoWeAreDefault);
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="ab-intro" aria-labelledby="ab-intro-title">
      <div className="container">
        <Eyebrow index="01">{copy.smallLabel}</Eyebrow>
        <div className="ab-intro__grid">
          <RevealText
            id="ab-intro-title"
            className="ab-intro__statement"
            mode="words"
          >
            {whoWeAre.statement}
          </RevealText>
          <div className="ab-intro__copy">
            {whoWeAre.paragraphs.map((p, i) => (
              <p key={i} data-reveal data-reveal-delay={String(i * 0.08)}>
                {p}
              </p>
            ))}
          </div>
        </div>
        <ul className="ab-intro__tags" aria-label="Disciplines">
          {whoWeAre.disciplines.map((d, i) => (
            <li key={d} data-reveal data-reveal-delay={String(i * 0.06)}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
