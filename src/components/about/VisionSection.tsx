'use client';

import Image from 'next/image';
import { vision } from '@/content/about';
import { useParallax, useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/** ABOUT · 17 — What's next. Where BSi is heading, without unrealistic claims. */
export function VisionSection() {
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
          <Image
            src="/images/optimized/ai-orchestration"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
      </div>
      <div ref={revealRef} className="ab-vision__inner container">
        <Eyebrow index="14">What&rsquo;s next</Eyebrow>
        <RevealText id="ab-vision-title" className="ab-vision__title">
          Building toward{' '}
          <span className="text-silver">what&rsquo;s next.</span>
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
