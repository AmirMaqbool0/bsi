'use client';

import { campaignCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import { campaign as campaignDefault } from '@/content/about';
import { usePinnedSteps } from '@/hooks/usePinnedSteps';
import { BrandMark } from '@/components/ui/BrandMark';

/**
 * ABOUT · 16 — The brand-film moment. Three statements take the whole screen in turn:
 * WE DESIGN THE EXPERIENCE. / WE ENGINEER THE SYSTEM. / WE BUILD THE FUTURE.
 */
export function Campaign() {
  const campaign = useContent('about.campaign', campaignDefault);
  const copy = useContent('copy.about.campaign', campaignCopy);
  const { ref, active } = usePinnedSteps<HTMLElement>(campaign.length, {
    perStep: 0.7,
  });
  return (
    <section ref={ref} className="ab-campaign" aria-label="What we do">
      <div className="ab-campaign__bg" aria-hidden="true">
        <span className="ab-campaign__ring" />
        <span className="ab-campaign__ring" />
        <span className="ab-campaign__ring" />
        <BrandMark size={260} tone="silver" className="ab-campaign__mark" />
      </div>
      <div className="ab-campaign__stage">
        {campaign.map((c, i) => (
          <p
            key={c.verb}
            className={`ab-campaign__line ${i === active ? 'is-active' : ''} ${i < active ? 'is-past' : ''}`}
          >
            <span className="ab-campaign__we">{copy.text}</span>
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
