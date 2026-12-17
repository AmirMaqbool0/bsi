'use client';

import { aboutCtaCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import { useRef } from 'react';
import { coreIdea as coreIdeaDefault } from '@/content/about';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { HeroVisual } from '@/components/visuals/HeroVisual';
import { MagneticButton } from '@/components/ui/MagneticButton';

/**
 * ABOUT · 18 — Final CTA. Closes the loop with Home: the Home hero's signal sphere returns,
 * and the pipeline (Idea → … → Growth) resolves into the next idea.
 */
export function AboutCTA() {
  const coreIdea = useContent('about.coreIdea', coreIdeaDefault);
  const copy = useContent('copy.about.aboutCta', aboutCtaCopy);
  const sphereProgress = useRef(0);

  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 80%',
          end: 'center 55%',
          scrub: 0.8,
        },
      });
      tl.fromTo(
        q('.ab-cta__chain li'),
        { opacity: 0.2, y: 10 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.4 }
      )
        .to(
          q('.ab-cta__chain li:not(.is-next)'),
          { opacity: 0.25, duration: 0.3 },
          '>'
        )
        .fromTo(
          q('.ab-cta__chain .is-next'),
          { scale: 0.9 },
          { scale: 1.06, duration: 0.3, ease: 'power2.out' },
          '<'
        );
      gsap.from(q('.ab-cta__row'), {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.ab-cta__title')[0], start: 'top 80%' },
      });
      gsap.from(q('.ab-cta__sub, .ab-cta__actions'), {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.ab-cta__title')[0], start: 'top 70%' },
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="ab-cta" aria-labelledby="ab-cta-title">
      <div className="ab-cta__sphere" aria-hidden="true">
        <HeroVisual progress={sphereProgress} />
      </div>
      <div className="ab-cta__inner container">
        <ol
          className="ab-cta__chain"
          aria-label="From idea to growth — and the next idea"
        >
          {coreIdea.steps.map((s) => (
            <li key={s.word}>{s.word}</li>
          ))}
          <li className="is-next">{copy.text}</li>
        </ol>
        <h2 id="ab-cta-title" className="ab-cta__title">
          <span className="ab-cta__mask">
            <span className="ab-cta__row">{copy.heading}</span>
          </span>
          <span className="ab-cta__mask">
            <span className="ab-cta__row">{copy.heading2}</span>
          </span>
          <span className="ab-cta__mask">
            <span className="ab-cta__row text-silver">
              {copy.headingAccent}
            </span>
          </span>
        </h2>
        <p className="ab-cta__sub">{copy.text2}</p>
        <div className="ab-cta__actions">
          <MagneticButton href="/start-project">{copy.button}</MagneticButton>
          <MagneticButton href="/services" variant="ghost">
            {copy.button2}
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
