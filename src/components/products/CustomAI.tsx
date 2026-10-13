'use client';

import {
  comparison,
  customAi,
  customAiHref,
  statusLabel,
} from '@/content/products';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { MagneticButton } from '@/components/ui/MagneticButton';

/**
 * PRODUCTS · 06 — Custom AI for every industry. Separates the featured (configurable)
 * products from custom-built agents, and compares offerings by purpose — never by price.
 */
export function CustomAI() {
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
            <Eyebrow index="02">Custom AI agents</Eyebrow>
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
            A defined product, set up around your business rules, channels and
            systems.
          </li>
          <li>
            <span className="pd-status pd-status--custom">
              {statusLabel.custom}
            </span>
            An agent or automation designed and developed for your specific
            workflow.
          </li>
        </ul>

        <div className="pd-areas" data-reveal>
          <p className="pd-block__k">AI agents can assist with</p>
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
            <caption className="pd-block__k">Compare by purpose</caption>
            <thead>
              <tr>
                <th scope="col">Offering</th>
                <th scope="col">Primary purpose</th>
                <th scope="col">Typical channel</th>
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
          <p className="pd-note">
            Capabilities and channels vary with each configuration.
          </p>
        </div>

        <div className="pd-custom__cta" data-reveal>
          <MagneticButton href={customAiHref('products-custom')}>
            Discuss a Custom Agent
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
