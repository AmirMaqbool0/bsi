'use client';

import { useRef } from 'react';
import { gsap, motion, mq, SplitText } from '@/lib/gsap';
import { onIntroReady } from '@/lib/intro';
import { useGsap } from '@/hooks/useGsap';
import { aboutHero } from '@/content/about';
import { MarkParticles } from '@/components/visuals/MarkParticles';
import { MagneticButton } from '@/components/ui/MagneticButton';

/**
 * ABOUT · 01 — Introduction. Same opening-title language as the Home hero; the visual is the
 * BSi monogram assembling from signal fragments. On scroll the headline lifts away, the mark
 * disperses and the transition statement takes the stage.
 */
export function AboutHero() {
  const progress = useRef(0);

  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const title = q('.ab-hero__title')[0] as HTMLElement;
    const mm = gsap.matchMedia();

    mm.add(mq.motion, () => {
      const split = SplitText.create(title, {
        type: 'lines,words,chars',
        mask: 'lines',
        aria: 'auto',
        linesClass: 'ab-hero__line',
        wordsClass: 'word',
        charsClass: 'char',
      });
      const intro = gsap.timeline({
        paused: true,
        defaults: { ease: motion.ease.out },
      });
      intro
        .fromTo(
          q('.ab-hero__bg'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 1.2 },
          0
        )
        .fromTo(
          q('.ab-hero__visual'),
          { autoAlpha: 0, scale: 0.9 },
          { autoAlpha: 1, scale: 1, duration: 1.8 },
          0.1
        )
        .fromTo(
          q('.ab-hero__eyebrow'),
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          0.15
        )
        .from(
          split.chars,
          { yPercent: 115, duration: 1.1, stagger: 0.018 },
          0.25
        )
        .fromTo(
          q('.ab-hero__copy'),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.9 },
          0.75
        )
        .fromTo(
          q('.ab-hero__ctas > *'),
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 },
          0.9
        )
        .fromTo(
          q('.ab-hero__meta'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.8 },
          1.05
        );
      const off = onIntroReady(() => intro.play());
      return () => {
        off();
        split.revert();
      };
    });

    mm.add(mq.desktop, () => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.8,
          onUpdate: (self) => {
            progress.current = self.progress;
          },
        },
      });
      tl.fromTo(
        q('.ab-hero__content'),
        { yPercent: 0, autoAlpha: 1 },
        { yPercent: -18, autoAlpha: 0, duration: 0.45, immediateRender: false },
        0.05
      )
        .fromTo(
          q('.ab-hero__meta'),
          { autoAlpha: 1 },
          { autoAlpha: 0, duration: 0.15, immediateRender: false },
          0.05
        )
        .to(
          q('.ab-hero__visual'),
          { xPercent: -24, scale: 1.15, duration: 0.6, ease: 'power2.inOut' },
          0.1
        )
        .fromTo(
          q('.ab-hero__transition'),
          { autoAlpha: 0, y: 50 },
          { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' },
          0.5
        )
        .to({}, { duration: 0.2 });
      return () => {
        progress.current = 0;
      };
    });

    return () => mm.revert();
  });

  return (
    <section ref={ref} className="ab-hero" aria-labelledby="about-title">
      <div className="ab-hero__bg" aria-hidden="true" data-intro>
        <div className="ab-hero__glow" />
        <div className="ab-hero__grid" />
      </div>
      <div className="ab-hero__visual" aria-hidden="true">
        <MarkParticles progress={progress} />
      </div>

      <div className="ab-hero__content container">
        <p className="ab-hero__eyebrow eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          <span>{aboutHero.eyebrow}</span>
        </p>
        <h1 id="about-title" className="ab-hero__title">
          {aboutHero.title.map((line, i) => (
            <span key={line}>
              {i === aboutHero.title.length - 1 ? (
                <span className="text-silver">{line}</span>
              ) : (
                line
              )}
              {i < aboutHero.title.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <div className="ab-hero__bottom">
          <p className="ab-hero__copy">{aboutHero.copy}</p>
          <div className="ab-hero__ctas">
            <MagneticButton href="/#contact">Start a Project</MagneticButton>
            <MagneticButton href="/work" variant="ghost">
              Explore Our Work
            </MagneticButton>
          </div>
        </div>
      </div>

      <p className="ab-hero__transition" aria-hidden="true">
        {aboutHero.transition}
      </p>

      <div className="ab-hero__meta container" aria-hidden="true">
        <span>N° 002 — The story</span>
        <span className="ab-hero__scroll">
          <span className="hero__scroll-line" />
          Scroll to discover
        </span>
      </div>
    </section>
  );
}
