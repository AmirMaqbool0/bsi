'use client';

import { aiSectionCopy } from '@/content/copy/home';
import { useContent } from '@/components/common/ContentProvider';
import { homeImages } from '@/content/home';
import Image from 'next/image';
import { AIWorkflow } from '@/components/visuals/AIWorkflow';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useParallax, useReveal } from '@/hooks/useMotionHooks';

/** ACT 04 — THE INTELLIGENCE. */
export function AISection() {
  const images = useContent('home.homeImages', homeImages);
  const copy = useContent('copy.home.aiSection', aiSectionCopy);
  const parallaxRef = useParallax<HTMLDivElement>();
  const revealRef = useReveal<HTMLDivElement>();
  return (
    <section className="ai" id="ai" aria-labelledby="ai-title">
      <div ref={parallaxRef} className="ai__bg" aria-hidden="true">
        <div className="ai__bg-img" data-parallax="0.3">
          <Image src={images.ai} alt="" fill sizes="100vw" />
        </div>
      </div>
      <div ref={revealRef} className="ai__inner container">
        <header className="ai__head">
          <Eyebrow index="007">{copy.smallLabel}</Eyebrow>
          <RevealText id="ai-title" className="ai__title" mode="words">
            {copy.heading}
            <br />
            <span className="text-gradient">{copy.headingAccent}</span>
          </RevealText>
          <div className="ai__lede">
            <p data-reveal>{copy.text}</p>
            <div data-reveal data-reveal-delay="0.1">
              <MagneticButton href="/start-project">
                {copy.button}
              </MagneticButton>
            </div>
          </div>
        </header>
        <AIWorkflow />
      </div>
    </section>
  );
}
