'use client';

import { servicesHeroCopy } from '@/content/copy/services';
import { useContent } from '@/components/common/ContentProvider';
import { gsap, motion, mq, SplitText } from '@/lib/gsap';
import { onIntroReady } from '@/lib/intro';
import { useGsap } from '@/hooks/useGsap';
import { servicesHero as servicesHeroDefault } from '@/content/servicesPage';
import { ServicesSystem } from '@/components/visuals/ServicesSystem';
import { MagneticButton } from '@/components/ui/MagneticButton';

/**
 * SERVICES · 01 — Hero. Same opening-title language as Home and About; the visual is one
 * connected digital system (website ↔ app ↔ AI ↔ analytics ↔ brand). No long pin: the
 * visual simply drifts as the page scrolls on.
 */
export function ServicesHero() {
  const servicesHero = useContent(
    'servicesPage.servicesHero',
    servicesHeroDefault
  );
  const copy = useContent('copy.services.servicesHero', servicesHeroCopy);
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add(mq.motion, () => {
      const split = SplitText.create(q('.sv2-hero__title')[0], {
        type: 'lines,words,chars',
        mask: 'lines',
        aria: 'auto',
        linesClass: 'sv2-hero__line',
        wordsClass: 'word',
        charsClass: 'char',
      });
      const intro = gsap.timeline({
        paused: true,
        defaults: { ease: motion.ease.out },
      });
      intro
        .fromTo(
          q('.sv2-hero__bg'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 1.2 },
          0
        )
        .fromTo(
          q('.sv2-hero__eyebrow'),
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
          q('.sv2-hero__copy'),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.9 },
          0.75
        )
        .fromTo(
          q('.sv2-hero__ctas > *'),
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 },
          0.9
        )
        .fromTo(
          q('.sv2-hero__meta'),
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
      gsap.fromTo(
        q('.sv2-hero__visual'),
        { yPercent: 0 },
        {
          yPercent: 12,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    });

    return () => mm.revert();
  });

  return (
    <section ref={ref} className="sv2-hero" aria-labelledby="services-title">
      <div className="sv2-hero__bg" aria-hidden="true">
        <div className="sv2-hero__glow" />
        <div className="sv2-hero__grid" />
      </div>
      <div className="sv2-hero__visual">
        <ServicesSystem />
      </div>

      <div className="sv2-hero__content container">
        <p className="sv2-hero__eyebrow eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          <span>{servicesHero.eyebrow}</span>
        </p>
        <h1 id="services-title" className="sv2-hero__title">
          {servicesHero.title[0]} <br />
          <span className="text-silver">{servicesHero.title[1]}</span> <br />
          {servicesHero.title[2]}
        </h1>
        <div className="sv2-hero__bottom">
          <p className="sv2-hero__copy">{servicesHero.copy}</p>
          <div className="sv2-hero__ctas">
            <MagneticButton href="/start-project">{copy.button}</MagneticButton>
            <MagneticButton href="#capabilities" variant="ghost">
              {copy.button2}
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="sv2-hero__meta container" aria-hidden="true">
        <span>{copy.text}</span>
        <span className="sv2-hero__scroll">
          <span className="hero__scroll-line" />
          {copy.text2}
        </span>
      </div>
    </section>
  );
}
