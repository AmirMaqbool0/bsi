'use client';

import { useState, type ReactNode } from 'react';
import { gsap, mq, ScrollTrigger } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { statusLabel, type Product } from '@/content/products';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { RevealText } from '@/components/ui/Typography';
import {
  OrderAgentDemo,
  ReceptionistDemo,
  SupportDemo,
} from '@/components/visuals/ProductDemos';

type Layout = 'visual-right' | 'visual-left' | 'wide';

const layoutFor: Record<Product['id'], Layout> = {
  'ai-receptionist': 'visual-right',
  'whatsapp-order-agent': 'visual-left',
  'customer-support-agent': 'wide',
};

function Demo({ id, step }: { id: Product['id']; step: number }) {
  if (id === 'ai-receptionist') return <ReceptionistDemo step={step} />;
  if (id === 'whatsapp-order-agent') return <OrderAgentDemo step={step} />;
  return <SupportDemo step={step} />;
}

/**
 * One featured product. The demo advances through the product's workflow as the section
 * scrolls past (no pinning — the visual is CSS-sticky beside the copy). The step list is the
 * same story in text, so nothing depends on animation; reduced motion shows the final state.
 */
export function ProductShowcase({ product: p }: { product: Product }) {
  const last = p.steps.length - 1;
  const [step, setStep] = useState(0);
  const layout = layoutFor[p.id];

  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const trigger = root.querySelector('.pd-show__stage') as HTMLElement;
      const st = ScrollTrigger.create({
        trigger: layout === 'wide' ? trigger : root,
        start: layout === 'wide' ? 'top 70%' : 'top 55%',
        end: layout === 'wide' ? 'bottom 45%' : 'bottom 95%',
        onUpdate: (self) =>
          setStep(Math.min(last, Math.floor(self.progress * (last + 1)))),
        onLeave: () => setStep(last),
      });
      return () => st.kill();
    });
    mm.add(mq.reduced, () => setStep(last));
    return () => mm.revert();
  });

  const stage = (
    <div className="pd-show__stage">
      <Demo id={p.id} step={step} />
      <ol className="pd-steps" aria-label={`${p.nav} workflow`}>
        {p.steps.map((s, i) => (
          <li
            key={s}
            className={`${i <= step ? 'is-done' : ''} ${i === step ? 'is-current' : ''}`}
            aria-current={i === step ? 'step' : undefined}
          >
            <span>{String(i + 1).padStart(2, '0')}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );

  return (
    <article
      ref={ref}
      id={p.id}
      tabIndex={-1}
      className={`pd-show pd-show--${layout} pd-show--${p.id}`}
      aria-labelledby={`${p.id}-title`}
    >
      <div className="pd-show__inner container">
        <header className="pd-show__head">
          <p className="pd-show__meta">
            <span className="pd-show__num">{p.number}</span>
            <span>{p.category}</span>
            <span className={`pd-status pd-status--${p.status}`}>
              {statusLabel[p.status]}
            </span>
          </p>
          <RevealText as="h2" id={`${p.id}-title`} className="pd-show__title">
            <span className="pd-show__name">{p.name}</span>
            {p.headline[0]} <span className="text-silver">{p.headline[1]}</span>
          </RevealText>
          <p className="pd-show__copy">{p.copy}</p>
          <p className="pd-show__channels">
            Channels: {p.channels.join(' · ')}
          </p>
        </header>

        <div className="pd-show__body">
          <Block title="The problem">
            <p className="pd-show__problem">{p.problem}</p>
          </Block>
          <Block title="What it does">
            <ul className="pd-caps">
              {p.capabilities.map((c) => (
                <li key={c.label}>
                  {c.label}
                  {c.integration && (
                    <span
                      className="pd-caps__flag"
                      title="Depends on your systems and configuration"
                    >
                      <span aria-hidden="true">*</span>
                      <span className="sr-only">
                        {' '}
                        (requires integration or configuration)
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="pd-note">
              * Depends on your systems, permissions and configuration.
            </p>
          </Block>
          <Block title="Business benefits">
            <ul className="pd-benefits">
              {p.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </Block>
          <Block title="Built for">
            <ul className="pd-tags">
              {p.industries.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <p className="pd-note">
              Workflows are configured around each business.
            </p>
          </Block>
          <div className="pd-show__ctas">
            <MagneticButton href={p.primaryCta.href}>
              {p.primaryCta.label}
            </MagneticButton>
            <MagneticButton href={p.secondaryCta.href} variant="ghost">
              {p.secondaryCta.label}
            </MagneticButton>
          </div>
        </div>

        <div className="pd-show__visual">{stage}</div>
      </div>
    </article>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="pd-block">
      <h3 className="pd-block__k">{title}</h3>
      {children}
    </section>
  );
}
