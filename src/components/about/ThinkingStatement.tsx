'use client';

import { thinkingStatementCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';

/** ABOUT · 11 — Technology is the tool. Thinking is the difference. */
export function ThinkingStatement() {
  const copy = useContent(
    'copy.about.thinkingStatement',
    thinkingStatementCopy
  );
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 75%',
          end: 'center 45%',
          scrub: 0.6,
        },
      });
      tl.fromTo(
        q('.ab-tool__a'),
        { xPercent: -12, opacity: 0.15 },
        { xPercent: 0, opacity: 1, duration: 1 }
      )
        .fromTo(
          q('.ab-tool__b'),
          { xPercent: 12, opacity: 0.15 },
          { xPercent: 0, opacity: 1, duration: 1 },
          '<0.3'
        )
        .fromTo(
          q('.ab-tool__fill'),
          { '--fill': '0%' },
          { '--fill': '100%', duration: 1 },
          '<0.4'
        )
        .fromTo(
          q('.ab-tool__text'),
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          '>-0.2'
        );
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="ab-tool" aria-labelledby="ab-tool-title">
      <div className="container">
        <h2 id="ab-tool-title" className="ab-tool__title">
          <span className="ab-tool__a">
            {copy.heading} <span className="ab-tool__dim">{copy.heading2}</span>
          </span>
          <span className="ab-tool__b">
            <span className="ab-tool__fill">{copy.heading3}</span>{' '}
            <span className="ab-tool__dim">{copy.heading4}</span>
          </span>
        </h2>
        <p className="ab-tool__text">{copy.text}</p>
      </div>
    </section>
  );
}
