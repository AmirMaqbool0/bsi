'use client';

import { servicesIntroCopy } from '@/content/copy/services';
import { useContent } from '@/components/common/ContentProvider';
import { servicesIntro as servicesIntroDefault } from '@/content/servicesPage';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/** SERVICES · 02 — Intro: services as one connected system. */
export function ServicesIntro() {
  const copy = useContent('copy.services.servicesIntro', servicesIntroCopy);
  const servicesIntro = useContent(
    'servicesPage.servicesIntro',
    servicesIntroDefault
  );
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="sv2-intro" aria-labelledby="sv2-intro-title">
      <div className="container">
        <Eyebrow index="01">{copy.smallLabel}</Eyebrow>
        <div className="sv2-intro__grid">
          <RevealText id="sv2-intro-title" className="sv2-intro__statement">
            {servicesIntro.statement[0]}{' '}
            <span className="text-silver">{servicesIntro.statement[1]}</span>
          </RevealText>
          <div className="sv2-intro__copy">
            {servicesIntro.copy.map((p, i) => (
              <p key={i} data-reveal data-reveal-delay={String(i * 0.08)}>
                {p}
              </p>
            ))}
          </div>
        </div>
        <ol
          className="sv2-intro__pillars"
          aria-label="Disciplines we bring together"
        >
          {servicesIntro.pillars.map((p, i) => (
            <li key={p} data-reveal data-reveal-delay={String(i * 0.06)}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {p}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
