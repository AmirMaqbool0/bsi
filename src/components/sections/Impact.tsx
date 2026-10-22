'use client';

import { companyStats } from '@/content/company';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import type { ReactNode } from 'react';
import { SectionHeading } from '@/components/ui/Typography';

interface ImpactProps {
  index?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: string;
  className?: string;
  children?: ReactNode;
}

/** Counters animate from zero when a verified value is set in content/company.ts. */
export function Impact({
  index = '011',
  eyebrow = 'Impact',
  title = (
    <>
      Measured in outcomes,{' '}
      <span className="text-silver">not deliverables.</span>
    </>
  ),
  intro =
    'Every project we take on is judged by what it changes for the business: more leads, faster operations, fewer manual hours. These are the numbers we hold ourselves to',
  className = '',
  children,
}: ImpactProps = {}) {
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      q('[data-reveal]').forEach((el) =>
        gsap.from(el, {
          y: 30,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      );
      q('.stat').forEach((el, i) => {
        gsap.from(el, {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          delay: (i % 3) * 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
        });
        const num = el.querySelector<HTMLElement>('[data-count]');
        if (!num) return;
        const end = Number(num.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
          onUpdate: () => {
            num.textContent = Math.round(obj.v).toLocaleString('en-US');
          },
        });
      });
    });
    return () => mm.revert();
  });

  return (
    <section
      ref={ref}
      className={className ? `impact ${className}` : 'impact'}
      aria-labelledby="impact-title"
    >
      <div className="impact__particles" aria-hidden="true" />
      <div className="container">
        <SectionHeading
          index={index}
          eyebrow={eyebrow}
          id="impact-title"
          title={title}
          intro={intro}
        />
        <dl className="impact__grid">
          {companyStats.map((s) => (
            <div
              key={s.label}
              className={`stat ${s.value === null ? 'is-placeholder' : ''}`}
            >
              <dt className="stat__label">{s.label}</dt>
              <dd className="stat__value">
                {s.value === null ? (
                  <span title="Placeholder — set a verified value in src/content/company.ts">
                    {s.placeholder}
                  </span>
                ) : (
                  <>
                    <span data-count={s.value}>
                      {s.value.toLocaleString('en-US')}
                    </span>
                    <span className="stat__suffix">{s.suffix}</span>
                  </>
                )}
              </dd>
              <dd className="stat__note">{s.note}</dd>
            </div>
          ))}
        </dl>
        {children}
      </div>
    </section>
  );
}
