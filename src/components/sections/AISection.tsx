'use client';

import Image from 'next/image';
import { AIWorkflow } from '@/components/visuals/AIWorkflow';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useParallax, useReveal } from '@/hooks/useMotionHooks';
import { startProjectHref } from '@/content/inquiry';

/** ACT 04 — THE INTELLIGENCE. */
export function AISection() {
  const parallaxRef = useParallax<HTMLDivElement>();
  const revealRef = useReveal<HTMLDivElement>();
  return (
    <section className="ai" id="ai" aria-labelledby="ai-title">
      <div ref={parallaxRef} className="ai__bg" aria-hidden="true">
        <div className="ai__bg-img" data-parallax="0.3">
          <Image
            src="/images/optimized/ai-orchestration"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
      </div>
      <div ref={revealRef} className="ai__inner container">
        <header className="ai__head">
          <Eyebrow index="007">AI agents & automation</Eyebrow>
          <RevealText id="ai-title" className="ai__title" mode="words">
            AI isn&rsquo;t the future.
            <br />
            <span className="text-gradient">It&rsquo;s already working.</span>
          </RevealText>
          <div className="ai__lede">
            <p data-reveal>
              We design AI agents that answer, qualify, book and act — wired
              into your CRM, inbox, calendar and messaging, with humans in
              control of every decision that matters.
            </p>
            <div data-reveal data-reveal-delay="0.1">
              <MagneticButton
                href={startProjectHref({
                  service: 'ai-agents-automation',
                  from: 'home-ai',
                })}
              >
                Explore an AI use case
              </MagneticButton>
            </div>
          </div>
        </header>
        <AIWorkflow />
      </div>
    </section>
  );
}
