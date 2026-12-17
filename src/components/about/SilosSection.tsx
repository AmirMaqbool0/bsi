'use client';

import { silosSectionCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import { Code2, PenTool, Sparkles, TrendingUp } from 'lucide-react';
import { silos as silosDefault } from '@/content/about';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { Eyebrow } from '@/components/ui/Typography';

/**
 * ABOUT · 07 — "We don't work in silos." Four disciplines start as separate columns; as the
 * reader scrolls, connecting lines draw across them until they read as one system.
 */
const siloIcons = [PenTool, Code2, Sparkles, TrendingUp];

export function SilosSection() {
  const copy = useContent('copy.about.silosSection', silosSectionCopy);
  const silos = useContent('about.silos', silosDefault);
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: q('.ab-silos__grid')[0],
          start: 'top 75%',
          end: 'bottom 60%',
          scrub: 0.6,
        },
      });
      tl.from(q('.ab-silos__col'), {
        y: 60,
        opacity: 0.2,
        stagger: 0.12,
        duration: 0.6,
        ease: 'power2.out',
      })
        .fromTo(
          q('.ab-silos__icon'),
          {
            boxShadow: '0 0 0 0 rgba(79, 255, 208, 0)',
            borderColor: 'rgba(232, 238, 245, 0.18)',
          },
          {
            boxShadow: '0 0 26px -4px rgba(79, 255, 208, 0.7)',
            borderColor: 'rgba(79, 255, 208, 0.7)',
            stagger: 0.12,
            duration: 0.4,
          },
          '>-0.2'
        )
        .fromTo(
          q('.ab-silos__bridge'),
          { scaleX: 0 },
          { scaleX: 1, stagger: 0.15, duration: 0.5, ease: 'power2.inOut' }
        )
        .fromTo(
          q('.ab-silos__system'),
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.4 }
        );
      gsap.from(q('.ab-silos__head .ab-silos__row'), {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.ab-silos__head')[0], start: 'top 80%' },
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="ab-silos" aria-labelledby="ab-silos-title">
      <div className="container">
        <Eyebrow index="06">{copy.smallLabel}</Eyebrow>
        <h2 id="ab-silos-title" className="ab-silos__head">
          <span className="ab-silos__mask">
            <span className="ab-silos__row">{copy.heading}</span>
          </span>
          <span className="ab-silos__mask">
            <span className="ab-silos__row text-silver">
              {copy.headingAccent}
            </span>
          </span>
        </h2>
        <div className="ab-silos__grid">
          {silos.pairs.map((p, i) => (
            <div key={p.a} className="ab-silos__col">
              <span className="ab-silos__icon" aria-hidden="true">
                {(() => {
                  const Icon = siloIcons[i];
                  return <Icon size={20} strokeWidth={1.6} />;
                })()}
              </span>
              <span className="ab-silos__num">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{p.a}</h3>
              <p>{p.b}</p>
              {i < silos.pairs.length - 1 && (
                <span className="ab-silos__bridge" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
        <p className="ab-silos__system">
          <span className="eyebrow__dot" aria-hidden="true" /> {copy.text}
        </p>
      </div>
    </section>
  );
}
