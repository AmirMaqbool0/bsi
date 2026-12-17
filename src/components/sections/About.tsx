'use client';

import { aboutCopy } from '@/content/copy/home';
import { useContent } from '@/components/common/ContentProvider';
import { beliefs as beliefsDefault, homeImages } from '@/content/home';
import Image from 'next/image';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { useParallax, useReveal } from '@/hooks/useMotionHooks';

export function About() {
  const beliefs = useContent('home.beliefs', beliefsDefault);
  const images = useContent('home.homeImages', homeImages);
  const copy = useContent('copy.home.about', aboutCopy);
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
          <Image src={images.about} alt="" fill sizes="100vw" />
        </div>
      </div>
      <div ref={revealRef} className="about__inner container">
        <Eyebrow index="013">{copy.smallLabel}</Eyebrow>
        <RevealText id="about-title" className="about__title" mode="words">
          {copy.heading} <br />
          <span className="text-silver">{copy.headingAccent}</span>
        </RevealText>
        <dl className="about__grid">
          {beliefs.map((b, i) => (
            <div
              key={b.title}
              className="about__item"
              data-reveal
              data-reveal-delay={String((i % 2) * 0.1)}
            >
              <dt>{b.title}</dt>
              <dd>{b.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
