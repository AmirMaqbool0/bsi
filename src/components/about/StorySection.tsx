'use client';

import { useState } from 'react';
import { storyChapters } from '@/content/about';
import { gsap, mq, ScrollTrigger } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/**
 * ABOUT · 04 — Our story. Editorial chapters (editable, no invented dates).
 * A sticky chapter counter tracks the chapter crossing the centre of the screen.
 */
export function StorySection() {
  const [active, setActive] = useState(0);

  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      q('.ab-story__chapter').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            el.classList.toggle('is-active', self.isActive);
            if (self.isActive) setActive(i);
          },
        });
        gsap.from(el.querySelectorAll('[data-reveal]'), {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
    });
    mm.add('(prefers-reduced-motion: reduce)', () => {
      q('.ab-story__chapter').forEach((el) => el.classList.add('is-active'));
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="ab-story" aria-labelledby="ab-story-title">
      <div className="ab-story__inner container">
        <aside className="ab-story__aside">
          <Eyebrow index="03">Our story</Eyebrow>
          <RevealText id="ab-story-title" className="h-display">
            How we <span className="text-silver">got here.</span>
          </RevealText>
          <div className="ab-story__counter" aria-hidden="true">
            <span key={active} className="ab-story__counter-num">
              {String(active + 1).padStart(2, '0')}
            </span>
            <span className="ab-story__counter-total">
              / {String(storyChapters.length).padStart(2, '0')}
            </span>
            <span className="ab-story__counter-label" key={`l${active}`}>
              {storyChapters[active].label}
            </span>
          </div>
        </aside>

        <ol className="ab-story__chapters">
          {storyChapters.map((c, i) => (
            <li key={c.label} className="ab-story__chapter">
              <span className="ab-story__label" data-reveal>
                {String(i + 1).padStart(2, '0')} — {c.label}
              </span>
              <h3 className="ab-story__title" data-reveal>
                {c.title}
              </h3>
              <p className="ab-story__text" data-reveal>
                {c.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
