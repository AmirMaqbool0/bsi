'use client';

import { whyWeExistCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import { whyWeExist as whyWeExistDefault } from '@/content/about';
import { gsap, mq, ScrollTrigger } from '@/lib/gsap';
import { BrandMark } from '@/components/ui/BrandMark';
import { useGsap } from '@/hooks/useGsap';
import { Eyebrow } from '@/components/ui/Typography';

/**
 * ABOUT · 05 — Why we exist. Oversized chain of statements: each line lights up as the
 * reader reaches it, then resolves into the reason BSi exists.
 */
export function WhyWeExist() {
  const copy = useContent('copy.about.whyWeExist', whyWeExistCopy);
  const whyWeExist = useContent('about.whyWeExist', whyWeExistDefault);
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      gsap.fromTo(
        q('.ab-why__rail span'),
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: q('.ab-why__track')[0],
            start: 'top 70%',
            end: 'bottom 55%',
            scrub: true,
          },
        }
      );
      q('.ab-why__line').forEach((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: 'top 62%',
          onEnter: () => el.classList.add('is-lit'),
          onLeaveBack: () => el.classList.remove('is-lit'),
        })
      );
      q('.ab-why__line').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.14 },
          {
            opacity: 1,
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
        <Eyebrow index="04">{copy.smallLabel}</Eyebrow>
        <h2 id="ab-why-title" className="sr-only">
          {copy.heading}
        </h2>
        <div className="ab-why__track">
          <span className="ab-why__rail" aria-hidden="true">
            <span />
          </span>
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
        </div>
        <p className="ab-why__resolution">
          <BrandMark size={64} tone="silver" glow className="ab-why__mark" />
          <span>
            <span className="text-gradient">{copy.textAccent}</span> {copy.text}
          </span>
        </p>
      </div>
    </section>
  );
}
