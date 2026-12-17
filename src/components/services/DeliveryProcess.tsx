'use client';

import { deliveryProcessCopy } from '@/content/copy/services';
import { useContent } from '@/components/common/ContentProvider';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { deliverySteps as deliveryStepsDefault } from '@/content/servicesPage';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/**
 * SERVICES · 07 — Delivery process. Seven stages on a line that draws as you scroll;
 * each stage brightens when the line reaches it. Depth adapts to scope.
 */
export function DeliveryProcess() {
  const copy = useContent('copy.services.deliveryProcess', deliveryProcessCopy);
  const deliverySteps = useContent(
    'servicesPage.deliverySteps',
    deliveryStepsDefault
  );
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const steps = q('.sv2-steps li') as HTMLElement[];
      gsap.fromTo(
        root,
        { '--line-p': 0 },
        {
          '--line-p': 1,
          ease: 'none',
          scrollTrigger: {
            trigger: q('.sv2-steps')[0],
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: true,
            onUpdate: (self) => {
              steps.forEach((el, i) =>
                el.classList.toggle(
                  'is-on',
                  self.progress >= i / steps.length - 0.001
                )
              );
            },
          },
        }
      );
      return () => steps.forEach((el) => el.classList.remove('is-on'));
    });
    return () => mm.revert();
  });

  return (
    <section
      ref={ref}
      className="sv2-process"
      aria-labelledby="sv2-process-title"
    >
      <div className="container">
        <Eyebrow index="04">{copy.smallLabel}</Eyebrow>
        <RevealText id="sv2-process-title" className="sv2-process__title">
          {copy.heading}{' '}
          <span className="text-silver">{copy.headingAccent}</span>
        </RevealText>
        <p className="sv2-process__lede">{copy.text}</p>
        <ol className="sv2-steps">
          {deliverySteps.map((s) => (
            <li key={s.number}>
              <span className="sv2-steps__dot" aria-hidden="true" />
              <span className="sv2-steps__num">{s.number}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
