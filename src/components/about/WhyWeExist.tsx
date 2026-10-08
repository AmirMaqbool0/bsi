'use client';

import { whyWeExist } from '@/content/about';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { Eyebrow } from '@/components/ui/Typography';

/**
 * ABOUT · 05 — Why we exist. Oversized chain of statements: each line lights up as the
 * reader reaches it, then resolves into the reason BSi exists.
 */
export function WhyWeExist() {
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      q('.ab-why__line').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.14, x: -24 },
          {
            opacity: 1,
            x: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              end: 'top 52%',
              scrub: true,
            },
          }
        );
      });
      gsap.from(q('.ab-why__resolution'), {
        y: 40,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: q('.ab-why__resolution')[0],
          start: 'top 85%',
        },
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="ab-why" aria-labelledby="ab-why-title">
      <div className="container">
        <Eyebrow index="04">Why we exist</Eyebrow>
        <h2 id="ab-why-title" className="sr-only">
          Built with purpose
        </h2>
        <ol className="ab-why__lines">
          {whyWeExist.lines.map((l, i) => (
            <li
              key={l}
              className={`ab-why__line ${i === whyWeExist.lines.length - 1 ? 'is-final' : ''}`}
            >
              {l}
            </li>
          ))}
        </ol>
        <p className="ab-why__resolution">
          <span className="text-gradient">BSi</span> exists to connect these
          pieces.
        </p>
      </div>
    </section>
  );
}
