'use client';

import { industryExplorerCopy } from '@/content/copy/products';
import { useContent } from '@/components/common/ContentProvider';
import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { industries as industriesDefault } from '@/content/products';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { IndustryScene } from '@/components/visuals/ProductDemos';

/**
 * PRODUCTS · 07 — Industry explorer. An ARIA tablist (arrow keys, Home/End) drives a stage
 * whose content and visual come entirely from the `industries` data. Agents that map to a
 * featured product are labelled as such; everything else is labelled a custom build.
 */
export function IndustryExplorer() {
  const industries = useContent('products.industries', industriesDefault);
  const copy = useContent(
    'copy.products.industryExplorer',
    industryExplorerCopy
  );
  const ref = useReveal<HTMLElement>();
  const [sel, setSel] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const ind = industries[sel];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = industries.length;
    const map: Record<string, number> = {
      ArrowDown: (i + 1) % n,
      ArrowRight: (i + 1) % n,
      ArrowUp: (i - 1 + n) % n,
      ArrowLeft: (i - 1 + n) % n,
      Home: 0,
      End: n - 1,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    setSel(map[e.key]);
    tabs.current[map[e.key]]?.focus();
  };

  return (
    <section
      ref={ref}
      id="industries"
      tabIndex={-1}
      className="pd-ind"
      aria-labelledby="pd-ind-title"
    >
      <div className="container">
        <div className="pd-ind__head">
          <Eyebrow index="03">{copy.smallLabel}</Eyebrow>
          <RevealText id="pd-ind-title" className="pd-ind__title">
            {copy.heading}{' '}
            <span className="text-silver">{copy.headingAccent}</span>
          </RevealText>
          <p className="pd-ind__lede" data-reveal>
            {copy.text}
          </p>
        </div>

        <div className="pd-ind__grid" data-reveal>
          <div
            className="pd-ind__tabs"
            role="tablist"
            aria-label="Industries"
            aria-orientation="vertical"
          >
            {industries.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`ind-tab-${x.id}`}
                type="button"
                role="tab"
                aria-selected={i === sel}
                aria-controls="ind-panel"
                tabIndex={i === sel ? 0 : -1}
                className="pd-ind__tab"
                onClick={() => setSel(i)}
                onKeyDown={(e) => onKey(e, i)}
                data-cursor="link"
              >
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                {x.name}
              </button>
            ))}
          </div>

          <div
            id="ind-panel"
            role="tabpanel"
            aria-labelledby={`ind-tab-${ind.id}`}
            className="pd-ind__stage"
            tabIndex={0}
          >
            <div className="pd-ind__stage-in" key={ind.id}>
              <div className="pd-ind__info">
                <h3 className="pd-ind__name">{ind.name}</h3>
                <div className="pd-ind__cols">
                  <div>
                    <p className="pd-block__k">{copy.text2}</p>
                    <ul className="pd-ind__list">
                      {ind.challenges.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="pd-block__k">{copy.text3}</p>
                    <ul className="pd-ind__agents">
                      {ind.agents.map((a) => (
                        <li key={a.name}>
                          {a.name}
                          <span className={`pd-mini pd-mini--${a.kind}`}>
                            {a.kind === 'product' ? copy.text4 : copy.text5}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="pd-ind__cols">
                  <div>
                    <p className="pd-block__k">{copy.text6}</p>
                    <ul className="pd-tags pd-tags--sm">
                      {ind.integrations.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="pd-block__k">{copy.text7}</p>
                    <ul className="pd-ind__list">
                      {ind.benefits.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                {ind.note && <p className="pd-ind__note">{ind.note}</p>}
                <div className="pd-ind__cta">
                  <MagneticButton href="/start-project">
                    {copy.button} {ind.name.split(' & ')[0]}
                  </MagneticButton>
                </div>
              </div>
              <div className="pd-ind__visual">
                <IndustryScene industry={ind} />
              </div>
            </div>
          </div>
        </div>
        <p className="pd-ind__more">
          {copy.text8}{' '}
          <a href="/start-project" data-cursor="link">
            {copy.button2} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
