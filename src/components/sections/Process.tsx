'use client';

import { processCopy } from '@/content/copy/home';
import { useContent } from '@/components/common/ContentProvider';
import { processSteps as processStepsDefault } from '@/content/company';
import { gsap, mq, ScrollTrigger } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/** Vertical journey: a progress line travels down the six steps; each step activates as it reaches centre. */
export function Process() {
  const copy = useContent('copy.home.process', processCopy);
  const processSteps = useContent('company.processSteps', processStepsDefault);
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      gsap.fromTo(
        q('.process__line-fill'),
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: q('.process__track')[0],
            start: 'top 55%',
            end: 'bottom 55%',
            scrub: true,
          },
        }
      );
      q('.process__step').forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 58%',
          end: 'bottom 58%',
          toggleClass: 'is-active',
        });
        ScrollTrigger.create({
          trigger: step,
          start: 'top 58%',
          onEnter: () => step.classList.add('is-done'),
          onLeaveBack: () => step.classList.remove('is-done'),
        });
      });
    });
    mm.add(mq.reduced, () => {
      q('.process__step').forEach((s) =>
        s.classList.add('is-done', 'is-active')
      );
    });
    return () => mm.revert();
  });

  return (
    <section
      ref={ref}
      className="process"
      id="process"
      aria-labelledby="process-title"
    >
      <div className="process__inner container">
        <div className="process__aside">
          <Eyebrow index="009">{copy.smallLabel}</Eyebrow>
          <RevealText id="process-title" className="h-display">
            {copy.heading}{' '}
            <span className="text-silver">{copy.headingAccent}</span>
          </RevealText>
          <p className="process__lede">{copy.text}</p>
        </div>
        <div className="process__track">
          <span className="process__line" aria-hidden="true">
            <span className="process__line-fill" />
          </span>
          <ol className="process__steps">
            {processSteps.map((s) => (
              <li key={s.number} className="process__step">
                <span className="process__node" aria-hidden="true" />
                <span className="process__num">{s.number}</span>
                <div>
                  <h3 className="process__title">{s.title}</h3>
                  <p className="process__line-text">{s.line}</p>
                  <p className="process__text">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
