'use client';

import { useRef } from 'react';
import { gsap, motion, mq, SplitText } from '@/lib/gsap';
import { onIntroReady } from '@/lib/intro';
import { useGsap } from '@/hooks/useGsap';
import { services } from '@/content/services';
import {
  HeroVisual,
  RING_X,
  RING_Y,
  ringAngle,
  heroRadius,
} from '@/components/visuals/HeroVisual';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { BrandMark } from '@/components/ui/BrandMark';
import { startProjectHref } from '@/content/inquiry';

const ecosystemLabels = [
  'Web',
  'Apps',
  'AI Agents',
  'Marketing',
  'SEO',
  'UI/UX',
  'Brand',
  'SaaS',
];

/**
 * ACT 01 — THE IDEA.
 * Load: title-sequence timeline (waits for the loader hand-off).
 * Scroll (desktop): pinned sequence — the type breaks apart, the signal sphere expands to centre
 * stage and reorganises into the eight-node service ecosystem before handing off to the next act.
 */
export function Hero() {
  const progress = useRef(0);
  const velocity = useRef(0);

  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const title = q('.hero__title')[0] as HTMLElement;
    let split: SplitText | null = null;
    const mm = gsap.matchMedia();

    mm.add(mq.motion, () => {
      split = SplitText.create(title, {
        type: 'lines,words,chars',
        mask: 'lines',
        aria: 'auto',
        linesClass: 'hero__line',
        wordsClass: 'word',
        charsClass: 'char',
      });

      // ---- Opening title sequence -------------------------------------------------------
      const intro = gsap.timeline({
        paused: true,
        defaults: { ease: motion.ease.out },
      });
      intro
        .fromTo(
          q('.hero__bg'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 1.2 },
          0
        )
        .fromTo(
          q('.hero__visual'),
          { autoAlpha: 0, scale: 0.82 },
          { autoAlpha: 1, scale: 1, duration: 2, ease: 'expo.out' },
          0.1
        )
        .fromTo(
          q('.hero__eyebrow'),
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          0.15
        )
        .from(
          split.chars,
          {
            yPercent: 115,
            duration: 1.1,
            stagger: { each: 0.018, from: 'start' },
          },
          0.25
        )
        .fromTo(
          q('.hero__copy'),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.9 },
          0.75
        )
        .fromTo(
          q('.hero__ctas > *'),
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 },
          0.9
        )
        .fromTo(
          q('.hero__meta > *'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.8, stagger: 0.08 },
          1.05
        );

      const offIntro = onIntroReady(() => intro.play());
      return () => {
        offIntro();
        split?.revert();
      };
    });

    // ---- Desktop pinned scroll story ----------------------------------------------------------
    mm.add(mq.desktop, () => {
      const lines = q('.hero__line');
      const labels = q('.hero__eco-label');
      const placeLabels = () => {
        const vis = q('.hero__visual')[0] as HTMLElement;
        const w = vis.offsetWidth;
        const h = vis.offsetHeight;
        const R = heroRadius(w, h, 1);
        labels.forEach((el, c) => {
          const a = ringAngle(c);
          (el as HTMLElement).style.left =
            `${w / 2 + Math.cos(a) * RING_X * R}px`;
          (el as HTMLElement).style.top =
            `${h / 2 + Math.sin(a) * RING_Y * R}px`;
        });
      };
      placeLabels();

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: '+=170%',
          pin: true,
          scrub: 0.8,
          onRefresh: placeLabels,
          onUpdate: (self) => {
            progress.current = self.progress;
            velocity.current = self.getVelocity();
          },
        },
      });
      tl.to(
        q('.hero__canvas-wrap'),
        { xPercent: -22, scale: 1.04, duration: 0.45, ease: 'power2.inOut' },
        0
      )
        .to(lines[0] ?? [], { xPercent: -18, duration: 0.5 }, 0.05)
        .to(lines[1] ?? [], { xPercent: 10, duration: 0.5 }, 0.05)
        .to(lines[2] ?? [], { xPercent: -8, duration: 0.5 }, 0.05)
        .to(lines[3] ?? [], { xPercent: 14, duration: 0.5 }, 0.05)
        .to(
          split?.chars ?? [],
          {
            x: (i: number) => (i % 2 ? 1 : -1) * (12 + (i % 5) * 9),
            y: (i: number) => ((i * 37) % 11) - 5,
            duration: 0.4,
            stagger: { each: 0.002, from: 'center' },
          },
          0.12
        )
        .fromTo(
          q('.hero__title'),
          { autoAlpha: 1, filter: 'blur(0px)' },
          {
            autoAlpha: 0,
            filter: 'blur(6px)',
            duration: 0.18,
            immediateRender: false,
          },
          0.42
        )
        .fromTo(
          q('.hero__copy, .hero__ctas, .hero__eyebrow'),
          { autoAlpha: 1, y: 0 },
          { autoAlpha: 0, y: -40, duration: 0.15, immediateRender: false },
          0.22
        )
        .fromTo(
          q('.hero__meta'),
          { autoAlpha: 1 },
          { autoAlpha: 0, duration: 0.1, immediateRender: false },
          0.15
        )
        .fromTo(
          q('.hero__eco-core'),
          { autoAlpha: 0, scale: 0.6 },
          { autoAlpha: 1, scale: 1, duration: 0.2, ease: 'power2.out' },
          0.62
        )
        .fromTo(
          labels,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.12, stagger: 0.015 },
          0.78
        )
        .fromTo(
          q('.hero__eco-caption'),
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.12 },
          0.84
        )
        .to({}, { duration: 0.08 });

      return () => {
        progress.current = 0;
      };
    });

    return () => mm.revert();
  });

  return (
    <section
      ref={ref}
      className="hero"
      id="top"
      aria-labelledby="hero-page-title"
    >
      <div className="hero__bg" aria-hidden="true" data-intro>
        <div className="hero__glow" />
        <div className="hero__grid" />
      </div>

      <div className="hero__visual" aria-hidden="true" data-intro>
        <div className="hero__canvas-wrap">
          <HeroVisual progress={progress} velocity={velocity} />
        </div>
        <div className="hero__eco-core">
          <BrandMark size={78} tone="silver" glow />
        </div>
        {ecosystemLabels.map((label, i) => (
          <span className="hero__eco-label" key={label}>
            <i>{String(i + 1).padStart(2, '0')}</i>
            {label}
          </span>
        ))}
        <p className="hero__eco-caption">
          One partner.{' '}
          <span className="text-silver">Every layer connected.</span>
        </p>
      </div>

      <div className="hero__content container">
        <p className="hero__eyebrow eyebrow" data-intro>
          <span className="eyebrow__dot" aria-hidden="true" />
          <span>Web, App &amp; AI Development Company</span>
        </p>
        <h1 id="hero-page-title" className="sr-only">
          Web, App &amp; AI Development Company
        </h1>
        <p className="hero__title" data-intro-text>
          We turn <br />
          ideas into <br />
          digital <br />
          <span className="text-silver">systems.</span>
        </p>
        <div className="hero__bottom">
          <p className="hero__copy" data-intro>
            We&apos;re a software and digital agency. We build websites, mobile
            apps and AI agents, then grow them with SEO and smart marketing.
          </p>
          <div className="hero__ctas" data-intro-children>
            <MagneticButton href={startProjectHref({ from: 'home-hero' })}>
              Start a Project
            </MagneticButton>
            <MagneticButton href="/#work" variant="ghost">
              Explore Our Work
            </MagneticButton>
          </div>
        </div>
      </div>

      <div
        className="hero__meta container"
        data-intro-children
        aria-hidden="true"
      >
        <span className="hero__scroll">
          <span className="hero__scroll-line" />
          Scroll to explore
        </span>
        <div className="hero__ticker">
          <div className="hero__ticker-track">
            {[...services, ...services].map((s, i) => (
              <span key={`${s.id}-${i}`}>
                {s.number} {s.title}
              </span>
            ))}
          </div>
        </div>
        <span className="hero__index">N° 001 — The idea</span>
      </div>
    </section>
  );
}
