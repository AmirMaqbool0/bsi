'use client';

import { campaign } from '@/content/about';
import { usePinnedSteps } from '@/hooks/usePinnedSteps';

/**
 * ABOUT · 16 — The brand-film moment. Three statements take the whole screen in turn:
 * WE DESIGN THE EXPERIENCE. / WE ENGINEER THE SYSTEM. / WE BUILD THE FUTURE.
 */
export function Campaign() {
  const { ref, active } = usePinnedSteps<HTMLElement>(campaign.length, {
    perStep: 0.7,
  });
  return (
    <section ref={ref} className="ab-campaign" aria-label="What we do">
      <div className="ab-campaign__stage">
        {campaign.map((c, i) => (
          <p
            key={c.verb}
            className={`ab-campaign__line ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}
          >
            <span className="ab-campaign__we">We</span>
            <span className="ab-campaign__verb text-gradient">{c.verb}</span>
            <span className="ab-campaign__rest">{c.rest}</span>
          </p>
        ))}
      </div>
      <div className="ab-campaign__dots" aria-hidden="true">
        {campaign.map((c, i) => (
          <span key={c.verb} className={i <= active ? 'is-on' : ''} />
        ))}
      </div>
    </section>
  );
}
