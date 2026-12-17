'use client';

import { serviceChapterCopy } from '@/content/copy/services';
import { useContent } from '@/components/common/ContentProvider';
import { useState } from 'react';
import { ScrollTrigger } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { type ServiceDetail } from '@/content/servicesPage';
import { ServiceDemo } from '@/components/visuals/ServicesDemos';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { RevealText } from '@/components/ui/Typography';

/**
 * One service chapter: number, title, positioning, challenge → approach, capabilities,
 * methods, a working demo visual and a service-specific CTA. Layouts alternate sides.
 * `.is-in` (added once) assembles the demo; `active` lets stateful demos run only in view.
 */
export function ServiceChapter({
  service: s,
  flip,
}: {
  service: ServiceDetail;
  flip: boolean;
}) {
  const copy = useContent('copy.services.serviceChapter', serviceChapterCopy);
  const [active, setActive] = useState(false);

  const ref = useGsap<HTMLElement>((_ctx, root) => {
    ScrollTrigger.create({
      trigger: root,
      start: 'top 72%',
      end: 'bottom 28%',
      onToggle: (self) => {
        if (self.isActive) root.classList.add('is-in');
        setActive(self.isActive);
      },
    });
  });

  return (
    <article
      ref={ref}
      id={s.id}
      tabIndex={-1}
      className={`sv2-chapter sv2-chapter--${s.id} ${flip ? 'is-flip' : ''}`}
      aria-labelledby={`${s.id}-title`}
    >
      <div className="sv2-chapter__inner container">
        <div className="sv2-chapter__head">
          <p className="sv2-chapter__num" aria-hidden="true">
            <span>{s.number}</span>
            <i />
            {s.short}
          </p>
          <RevealText
            as="h2"
            id={`${s.id}-title`}
            className="sv2-chapter__title"
          >
            {s.title}
          </RevealText>
          <p className="sv2-chapter__pos">{s.positioning}</p>
        </div>
        <div className="sv2-chapter__body">
          <dl className="sv2-chapter__ps">
            <div>
              <dt>{copy.columnLabel}</dt>
              <dd>{s.problem}</dd>
            </div>
            <div>
              <dt>{copy.columnLabel2}</dt>
              <dd>{s.solution}</dd>
            </div>
          </dl>

          <h3 className="sv2-chapter__k">{copy.heading}</h3>
          <ul className="sv2-chapter__caps">
            {s.capabilities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <h3 className="sv2-chapter__k">{copy.heading2}</h3>
          <ul className="sv2-chapter__methods">
            {s.methods.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>

          <div className="sv2-chapter__cta">
            <MagneticButton href="/start-project">{s.cta}</MagneticButton>
          </div>
        </div>
        <div className="sv2-chapter__visual">
          <ServiceDemo id={s.id} active={active} />
        </div>
      </div>
    </article>
  );
}
