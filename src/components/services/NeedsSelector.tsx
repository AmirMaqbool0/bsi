'use client';

import { needsSelectorCopy } from '@/content/copy/services';
import { useContent } from '@/components/common/ContentProvider';
import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  objectives as objectivesDefault,
  serviceDetails as serviceDetailsDefault,
} from '@/content/servicesPage';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { MagneticButton } from '@/components/ui/MagneticButton';

/**
 * SERVICES · 05 — "What does your business need next?"
 * A transparent, rule-based selector (no AI): each objective maps to a recommended starting
 * point. Implemented as an ARIA radiogroup with roving tabindex (arrow keys, Home/End).
 */
export function NeedsSelector() {
  const objectives = useContent('servicesPage.objectives', objectivesDefault);
  const serviceDetails = useContent(
    'servicesPage.serviceDetails',
    serviceDetailsDefault
  );
  const copy = useContent('copy.services.needsSelector', needsSelectorCopy);
  const ref = useReveal<HTMLElement>();
  const [sel, setSel] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const o = objectives[sel];
  const primary = o.primary
    .map((id) => serviceDetails.find((s) => s.id === id))
    .filter((s) => s !== undefined);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = objectives.length;
    const next =
      e.key === 'ArrowDown' || e.key === 'ArrowRight'
        ? (i + 1) % n
        : e.key === 'ArrowUp' || e.key === 'ArrowLeft'
          ? (i - 1 + n) % n
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    setSel(next);
    btns.current[next]?.focus();
  };

  return (
    <section ref={ref} className="sv2-needs" aria-labelledby="sv2-needs-title">
      <div className="container">
        <Eyebrow index="02">{copy.smallLabel}</Eyebrow>
        <RevealText id="sv2-needs-title" className="sv2-needs__title">
          {copy.heading}{' '}
          <span className="text-silver">{copy.headingAccent}</span>
        </RevealText>
        <p className="sv2-needs__lede" data-reveal>
          {copy.text}
        </p>

        <div className="sv2-needs__grid">
          <div
            className="sv2-needs__options"
            role="radiogroup"
            aria-labelledby="sv2-needs-title"
            data-reveal
          >
            {objectives.map((obj, i) => (
              <button
                key={obj.label}
                ref={(el) => {
                  btns.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={i === sel}
                tabIndex={i === sel ? 0 : -1}
                className="sv2-needs__opt"
                onClick={() => setSel(i)}
                onKeyDown={(e) => onKey(e, i)}
                data-cursor="link"
              >
                <span className="sv2-needs__radio" aria-hidden="true" />
                {obj.label}
              </button>
            ))}
          </div>

          <div
            className="sv2-needs__result"
            aria-live="polite"
            data-reveal
            data-reveal-delay="0.1"
          >
            <div key={sel} className="sv2-needs__result-in">
              <p className="sv2-needs__k">{copy.text2}</p>
              <p className="sv2-needs__goal">{o.label}</p>
              <ul className="sv2-needs__primary">
                {primary.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} data-cursor="link">
                      <span>{s.number}</span>
                      {s.title}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="sv2-needs__k">{copy.text3}</p>
              <ul className="sv2-needs__support">
                {o.supporting.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="sv2-needs__cta">
                <MagneticButton href="/start-project">
                  {copy.button}
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
