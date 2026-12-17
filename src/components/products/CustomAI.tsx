'use client';

import { customAiCopy } from '@/content/copy/products';
import { useContent } from '@/components/common/ContentProvider';
import {
  comparison as comparisonDefault,
  customAi as customAiDefault,
  statusLabel as statusLabelDefault,
} from '@/content/products';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { MagneticButton } from '@/components/ui/MagneticButton';

/**
 * PRODUCTS · 06 — Custom AI for every industry. Separates the featured (configurable)
 * products from custom-built agents, and compares offerings by purpose — never by price.
 */
export function CustomAI() {
  const copy = useContent('copy.products.customAi', customAiCopy);
  const statusLabel = useContent('products.statusLabel', statusLabelDefault);
  const customAi = useContent('products.customAi', customAiDefault);
  const comparison = useContent('products.comparison', comparisonDefault);
  const ref = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      id="custom-ai"
      tabIndex={-1}
      className="pd-custom"
      aria-labelledby="pd-custom-title"
    >
      <div className="container">
        <div className="pd-custom__head">
          <div>
            <Eyebrow index="02">{copy.smallLabel}</Eyebrow>
            <RevealText id="pd-custom-title" className="pd-custom__title">
              {customAi.title[0]}{' '}
              <span className="text-silver">{customAi.title[1]}</span>
            </RevealText>
          </div>
          <div className="pd-custom__intro" data-reveal>
            <p>{customAi.copy}</p>
            <p className="pd-note">{customAi.note}</p>
          </div>
        </div>

        <ul
          className="pd-legend"
          aria-label="How we label our offerings"
          data-reveal
        >
          <li>
            <span className="pd-status pd-status--configurable">
              {statusLabel.configurable}
            </span>
            {copy.text}
          </li>
          <li>
            <span className="pd-status pd-status--custom">
              {statusLabel.custom}
            </span>
            {copy.text2}
          </li>
        </ul>

        <div className="pd-areas" data-reveal>
          <p className="pd-block__k">{copy.text3}</p>
          <ul>
            {customAi.areas.map((a, i) => (
              <li key={a} style={{ ['--i' as string]: i }}>
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="pd-compare" data-reveal>
          <table>
            <caption className="pd-block__k">{copy.text4}</caption>
            <thead>
              <tr>
                <th scope="col">{copy.columnLabel}</th>
                <th scope="col">{copy.columnLabel2}</th>
                <th scope="col">{copy.columnLabel3}</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((c) => (
                <tr key={c.name}>
                  <th scope="row">{c.name}</th>
                  <td>{c.purpose}</td>
                  <td>{c.channel}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="pd-note">{copy.text5}</p>
        </div>

        <div className="pd-custom__cta" data-reveal>
          <MagneticButton href="/start-project">{copy.button}</MagneticButton>
        </div>
      </div>
    </section>
  );
}
