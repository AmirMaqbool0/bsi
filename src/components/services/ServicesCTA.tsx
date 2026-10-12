'use client';

import { siteConfig } from '@/config/site';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { BrandMark } from '@/components/ui/BrandMark';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { startProjectHref } from '@/content/inquiry';

/** SERVICES · 10 — Final CTA. */
export function ServicesCTA() {
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      gsap.from(q('.sv2-cta__row'), {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.sv2-cta__title')[0], start: 'top 80%' },
      });
      gsap.from(q('.sv2-cta__sub, .sv2-cta__actions'), {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.sv2-cta__title')[0], start: 'top 70%' },
      });
      gsap.fromTo(
        q('.sv2-cta__mark'),
        { scale: 0.8, rotate: -8 },
        {
          scale: 1.05,
          rotate: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="sv2-cta" aria-labelledby="sv2-cta-title">
      <div className="sv2-cta__bg" aria-hidden="true">
        <span className="sv2-cta__ring" />
        <span className="sv2-cta__ring sv2-cta__ring--b" />
        <BrandMark size={420} tone="silver" className="sv2-cta__mark" />
      </div>
      <div className="sv2-cta__inner container">
        <h2 id="sv2-cta-title" className="sv2-cta__title">
          <span className="sv2-cta__mask">
            <span className="sv2-cta__row">Your next idea</span>
          </span>
          <span className="sv2-cta__mask">
            <span className="sv2-cta__row text-silver">starts here.</span>
          </span>
        </h2>
        <p className="sv2-cta__sub">
          Tell us about the product, platform, automation or growth system you
          want to build. We&rsquo;ll help define the right path forward.
        </p>
        <div className="sv2-cta__actions">
          <MagneticButton href={startProjectHref({ from: 'services-cta' })}>
            Start a Project
          </MagneticButton>
          <MagneticButton
            href={`mailto:${siteConfig.contact.email}`}
            variant="ghost"
          >
            Talk to Our Team
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
