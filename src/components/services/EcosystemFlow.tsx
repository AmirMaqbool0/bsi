'use client';

import { useState } from 'react';
import { gsap, mq, ScrollTrigger } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { ecosystemExamples, ecosystemStages } from '@/content/servicesPage';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/**
 * SERVICES · 06 — "Better together." The capabilities as one flow, from objective to
 * measurement. Stages light up as the section scrolls through; example engagements show
 * that a project uses only the stages it needs.
 */
export function EcosystemFlow() {
  const [example, setExample] = useState<number | null>(null);
  const [lit, setLit] = useState(ecosystemStages.length);

  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      setLit(0);
      const st = ScrollTrigger.create({
        trigger: root.querySelector('.sv2-flow__track'),
        start: 'top 80%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (self) => {
          root.style.setProperty('--flow-p', self.progress.toFixed(3));
          setLit(Math.round(self.progress * ecosystemStages.length));
        },
      });
      return () => {
        st.kill();
        setLit(ecosystemStages.length);
        root.style.removeProperty('--flow-p');
      };
    });
    return () => mm.revert();
  });

  const chosen = example === null ? null : ecosystemExamples[example].stages;

  return (
    <section ref={ref} className="sv2-flow" aria-labelledby="sv2-flow-title">
      <div className="container">
        <div className="sv2-flow__head">
          <div>
            <Eyebrow index="03">One connected team</Eyebrow>
            <RevealText id="sv2-flow-title" className="sv2-flow__title">
              Better <span className="text-silver">together.</span>
            </RevealText>
          </div>
          <p className="sv2-flow__lede">
            Strategy, design, engineering, AI and growth work best when they
            share one plan. Not every project needs every stage — we combine
            only what moves your objective forward.
          </p>
        </div>

        <div
          className="sv2-flow__examples"
          role="group"
          aria-label="Example engagements"
        >
          <span className="sv2-flow__ex-k">Example engagements</span>
          {ecosystemExamples.map((ex, i) => (
            <button
              key={ex.label}
              type="button"
              aria-pressed={example === i}
              onClick={() => setExample(example === i ? null : i)}
              data-cursor="link"
            >
              {ex.label}
            </button>
          ))}
        </div>

        <ol
          className={`sv2-flow__track ${chosen ? 'has-example' : ''}`}
          aria-label="How capabilities connect"
        >
          {ecosystemStages.map((s, i) => {
            const inExample = chosen ? chosen.includes(s.id) : true;
            return (
              <li
                key={s.id}
                className={`sv2-flow__stage ${i < lit ? 'is-lit' : ''} ${
                  inExample ? '' : 'is-skipped'
                }`}
                style={{ ['--i' as string]: i }}
              >
                <span className="sv2-flow__node" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <b>{s.label}</b>
                <small>{s.text}</small>
                {chosen && !inExample && (
                  <span className="sr-only">(not needed in this example)</span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
