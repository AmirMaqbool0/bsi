'use client';

import { industriesCopy } from '@/content/copy/home';
import { useContent } from '@/components/common/ContentProvider';
import { useState } from 'react';
import { industries as industriesDefault } from '@/content/solutions';
import { IndustryStage } from '@/components/visuals/IndustryStage';
import { SectionHeading } from '@/components/ui/Typography';
import { useReveal } from '@/hooks/useMotionHooks';

export function Industries() {
  const industries = useContent('solutions.industries', industriesDefault);
  const copy = useContent('copy.home.industries', industriesCopy);
  const [active, setActive] = useState(0);
  const ref = useReveal<HTMLElement>();
  const ind = industries[active];

  return (
    <section
      ref={ref}
      className="industries"
      aria-labelledby="industries-title"
      style={{ '--ind': active } as React.CSSProperties}
    >
      <div className="container">
        <SectionHeading
          index="008"
          eyebrow={copy.smallLabel}
          id="industries-title"
          title={
            <>
              {copy.heading}{' '}
              <span className="text-silver">{copy.headingAccent}</span>
            </>
          }
          intro={copy.introText}
        />
        <div className="industries__body">
          <ul className="industries__list" role="list">
            {industries.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`industries__item ${i === active ? 'is-active' : ''}`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onPointerEnter={(e) =>
                    e.pointerType === 'mouse' && setActive(i)
                  }
                  data-cursor="link"
                >
                  <span className="industries__num">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="industries__name">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="industries__stage" data-reveal>
            <div className="industries__glow" aria-hidden="true" />
            <IndustryStage industry={ind} seed={active} />
            <div
              className="industries__caption"
              key={ind.id}
              aria-live="polite"
            >
              <h3>{ind.name}</h3>
              <p>{ind.pitch}</p>
              <ul>
                {ind.builds.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
