'use client';

import { aiPurposeCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import { Bot, Database, Target, TrendingUp, Workflow } from 'lucide-react';
import { aiPurpose as aiPurposeDefault } from '@/content/about';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/**
 * ABOUT · 10 — Intelligence with purpose. How BSi *thinks* about AI (Home shows what we do
 * with it). A vertical workflow fills as the reader scrolls: problem → agent → automation →
 * system → result.
 */
const flowIcons = [Target, Bot, Workflow, Database, TrendingUp];

export function AIPurpose() {
  const copy = useContent('copy.about.aiPurpose', aiPurposeCopy);
  const aiPurpose = useContent('about.aiPurpose', aiPurposeDefault);
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const flow = q('.ab-ai__flow')[0];
      gsap.fromTo(
        q('.ab-ai__flow-fill'),
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: flow,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: true,
          },
        }
      );
      q('.ab-ai__node').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.3 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 72%',
              end: 'top 60%',
              scrub: true,
              onEnter: () => el.classList.add('is-on'),
              onLeaveBack: () => el.classList.remove('is-on'),
            },
          }
        );
      });
      gsap.from(q('.ab-ai__does li'), {
        x: -20,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.ab-ai__does')[0], start: 'top 85%' },
      });
    });
    mm.add('(prefers-reduced-motion: reduce)', () => {
      q('.ab-ai__node').forEach((el) => el.classList.add('is-on'));
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="ab-ai" aria-labelledby="ab-ai-title">
      <div className="ab-ai__inner container">
        <div className="ab-ai__copy">
          <Eyebrow index="09">{copy.smallLabel}</Eyebrow>
          <RevealText id="ab-ai-title" className="ab-ai__title">
            {copy.heading}{' '}
            <span className="text-gradient">{copy.headingAccent}</span>
          </RevealText>
          <p className="ab-ai__intro">{aiPurpose.intro}</p>
          <p className="ab-ai__label">{copy.text}</p>
          <ul className="ab-ai__does">
            {aiPurpose.shouldDo.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div className="ab-ai__flow">
          <span className="ab-ai__flow-line" aria-hidden="true">
            <span className="ab-ai__flow-fill" />
            <span className="ab-ai__packet" />
          </span>
          <ol className="ab-ai__nodes" aria-label="How we apply AI">
            {aiPurpose.flow.map((f, i) => (
              <li
                key={f.label}
                className={`ab-ai__node ${i === aiPurpose.flow.length - 1 ? 'is-result' : ''}`}
              >
                <span className="ab-ai__node-dot" aria-hidden="true">
                  {(() => {
                    const Icon = flowIcons[i];
                    return <Icon size={18} strokeWidth={1.7} />;
                  })()}
                </span>
                <div>
                  <span className="ab-ai__node-num">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3>{f.label}</h3>
                  <p>{f.meta}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
