'use client';

import Image from 'next/image';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { useParallax, useReveal } from '@/hooks/useMotionHooks';

const beliefs = [
  {
    k: 'Who we are',
    v: 'A software development company and digital agency based in Pakistan, serving clients in the US and worldwide.',
  },
  {
    k: 'What we believe',
    v: 'Tech is only worth it when it helps a business grow. Looking good is the minimum. Being useful is the point.',
  },
  {
    k: 'Why we exist',
    v: "Growing businesses deserve the same quality of software as the world's top brands, without big-agency prices or delays.",
  },
  {
    k: 'How we work',
    v: 'Small senior teams, clear milestones, weekly updates and real support long after launch day.',
  },
];

export function About() {
  const revealRef = useReveal<HTMLDivElement>();
  const parallaxRef = useParallax<HTMLElement>();
  return (
    <section
      ref={parallaxRef}
      className="about"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about__media" aria-hidden="true">
        <div className="about__img" data-parallax="0.25">
          <Image
            src="/images/optimized/signal-architecture"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
      </div>
      <div ref={revealRef} className="about__inner container">
        <Eyebrow index="013">About BSi Innovation</Eyebrow>
        <RevealText id="about-title" className="about__title" mode="words">
          Built for <br />
          <span className="text-silver">what&rsquo;s next.</span>
        </RevealText>
        <dl className="about__grid">
          {beliefs.map((b, i) => (
            <div
              key={b.k}
              className="about__item"
              data-reveal
              data-reveal-delay={String((i % 2) * 0.1)}
            >
              <dt>{b.k}</dt>
              <dd>{b.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
