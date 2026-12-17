'use client';

import { ecosystemSectionCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  aboutEcosystemNodes as aboutEcosystemNodesDefault,
  ecosystemFlow as ecosystemFlowDefault,
} from '@/content/about';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { EcosystemMap } from '@/components/visuals/EcosystemMap';
import { SectionHeading } from '@/components/ui/Typography';

/**
 * ABOUT · 06 — The BSi ecosystem. Reuses the Home ecosystem map (configured with the
 * About capabilities) and adds the flow that explains why BSi is more than a single
 * service provider: Idea → Strategy → … → Growth.
 */
export function EcosystemSection() {
  const copy = useContent('copy.about.ecosystemSection', ecosystemSectionCopy);
  const aboutEcosystemNodes = useContent(
    'about.aboutEcosystemNodes',
    aboutEcosystemNodesDefault
  );
  const ecosystemFlow = useContent('about.ecosystemFlow', ecosystemFlowDefault);
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const links = q('.eco-map__link');
      const nodes = q('.eco-map__node');
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: q('.ab-eco__map')[0],
          start: 'top 80%',
          end: 'center 45%',
          scrub: 0.6,
        },
      });
      tl.from(q('.eco-map__core'), {
        scale: 0.4,
        autoAlpha: 0,
        transformOrigin: '50% 50%',
        duration: 0.6,
      });
      links.forEach((link, i) => {
        tl.fromTo(
          link.querySelector('.eco-map__wire'),
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.5 },
          0.3 + i * 0.22
        ).fromTo(
          nodes[i],
          { opacity: 0.2 },
          { opacity: 1, duration: 0.3 },
          '<0.2'
        );
      });
      tl.fromTo(
        q('.eco-map__ring'),
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.8 },
        '>-0.1'
      ).fromTo(
        q('.eco-map__pulse'),
        { opacity: 0 },
        { opacity: 1, duration: 0.4 },
        '<0.4'
      );

      gsap.fromTo(
        q('.ab-eco__flow-step'),
        { opacity: 0.25 },
        {
          opacity: 1,
          stagger: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: q('.ab-eco__flow')[0],
            start: 'top 85%',
            end: 'bottom 55%',
            scrub: true,
          },
        }
      );
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="ab-eco" aria-labelledby="ab-eco-title">
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow={copy.smallLabel}
          id="ab-eco-title"
          title={
            <>
              {copy.heading}{' '}
              <span className="text-silver">{copy.headingAccent}</span>
            </>
          }
          intro={copy.introText}
        />
        <div className="ab-eco__map">
          <EcosystemMap
            nodes={aboutEcosystemNodes}
            idPrefix="ab"
            description="Web, apps, AI, automation, design, branding, marketing, SEO and SaaS all connected to your business"
          />
        </div>
        <ol className="ab-eco__flow" aria-label="How an idea becomes growth">
          {ecosystemFlow.map((step, i) => (
            <Fragment key={step}>
              <li className="ab-eco__flow-step">
                <span>{String(i + 1).padStart(2, '0')}</span>
                {step}
              </li>
              {i < ecosystemFlow.length - 1 && (
                <li className="ab-eco__flow-arrow" aria-hidden="true">
                  <ArrowRight size={16} />
                </li>
              )}
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}
