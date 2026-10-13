'use client';

import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { customAiHref } from '@/content/products';
import { MagneticButton } from '@/components/ui/MagneticButton';

/** PRODUCTS · 13 — Final CTA. Both actions open the existing project inquiry. */
export function ProductsCTA() {
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      gsap.from(q('.pd-cta__row'), {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.pd-cta__title')[0], start: 'top 80%' },
      });
      gsap.from(q('.pd-cta__sub, .pd-cta__actions'), {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.pd-cta__title')[0], start: 'top 70%' },
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="pd-cta" aria-labelledby="pd-cta-title">
      <div className="pd-cta__bg" aria-hidden="true">
        <svg viewBox="0 0 1200 400" preserveAspectRatio="none">
          <path
            d="M0 300 C 200 300, 260 120, 420 120 S 640 260, 780 220 S 1000 80, 1200 90"
            pathLength={1}
          />
          <path
            className="b"
            d="M0 340 C 240 330, 300 200, 480 200 S 700 320, 860 290 S 1060 170, 1200 170"
            pathLength={1}
          />
        </svg>
      </div>
      <div className="pd-cta__inner container">
        <h2 id="pd-cta-title" className="pd-cta__title">
          <span className="pd-cta__mask">
            <span className="pd-cta__row">Your business has a workflow.</span>
          </span>
          <span className="pd-cta__mask">
            <span className="pd-cta__row text-silver">
              Let&rsquo;s make it smarter.
            </span>
          </span>
        </h2>
        <p className="pd-cta__sub">
          Whether you need an AI receptionist, a WhatsApp ordering assistant, a
          customer support agent, or a completely custom AI solution,
          let&rsquo;s explore what makes sense for your business.
        </p>
        <div className="pd-cta__actions">
          <MagneticButton href={customAiHref('products-cta')}>
            Build Your AI Agent
          </MagneticButton>
          <MagneticButton
            href={customAiHref('products-cta-discuss')}
            variant="ghost"
          >
            Discuss Your Project
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
