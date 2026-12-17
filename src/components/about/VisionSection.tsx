'use client';

import { visionSectionCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import Image from 'next/image';
import { aboutImages, vision as visionDefault } from '@/content/about';
import { useParallax, useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/** ABOUT · 17 — What's next. Where BSi is heading, without unrealistic claims. */
export function VisionSection() {
  const images = useContent('about.aboutImages', aboutImages);
  const copy = useContent('copy.about.visionSection', visionSectionCopy);
  const vision = useContent('about.vision', visionDefault);
  const parallaxRef = useParallax<HTMLElement>();
  const revealRef = useReveal<HTMLDivElement>();
  return (
    <section
      ref={parallaxRef}
      className="ab-vision"
      aria-labelledby="ab-vision-title"
    >
      <div className="ab-vision__media" aria-hidden="true">
        <div className="ab-vision__img" data-parallax="0.25">
          <Image src={images.vision} alt="" fill sizes="100vw" />
        </div>
      </div>
      <svg
        className="ab-vision__orbit"
        viewBox="0 0 600 600"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="ab-vision-core" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#00D1FF" stopOpacity="0.45" />
            <stop offset="1" stopColor="#00D1FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="130" fill="url(#ab-vision-core)" />
        {[110, 170, 230, 290].map((r, i) => (
          <g key={r} className={`ab-vision__ring ab-vision__ring--${i}`}>
            <ellipse cx="300" cy="300" rx={r} ry={r * 0.42} />
            <circle
              cx={300 + r}
              cy="300"
              r={i % 2 ? 5 : 7}
              className="ab-vision__node"
            />
          </g>
        ))}
        <circle cx="300" cy="300" r="10" className="ab-vision__core" />
      </svg>
      <div ref={revealRef} className="ab-vision__inner container">
        <Eyebrow index="14">{copy.smallLabel}</Eyebrow>
        <RevealText id="ab-vision-title" className="ab-vision__title">
          {copy.heading}{' '}
          <span className="text-silver">{copy.headingAccent}</span>
        </RevealText>
        <blockquote className="ab-vision__quote" data-reveal>
          {vision.statement}
        </blockquote>
        <p className="ab-vision__text" data-reveal>
          {vision.text}
        </p>
        <ul className="ab-vision__focus" aria-label="Where we are investing">
          {vision.focus.map((f, i) => (
            <li key={f} data-reveal data-reveal-delay={String(i * 0.05)}>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
