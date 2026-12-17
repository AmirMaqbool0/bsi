'use client';

import { technologyCopy } from '@/content/copy/home';
import { useContent } from '@/components/common/ContentProvider';
import { technologies as technologiesDefault } from '@/content/solutions';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { TechnologyNetwork } from '@/components/visuals/TechnologyNetwork';
import { SectionHeading } from '@/components/ui/Typography';

export function Technology() {
  const copy = useContent('copy.home.technology', technologyCopy);
  const technologies = useContent(
    'solutions.technologies',
    technologiesDefault
  );
  const groups = Array.from(new Set(technologies.map((t) => t.group)));
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      gsap.from(q('.tech-net__ring'), {
        scale: 0.6,
        autoAlpha: 0,
        duration: 1.4,
        stagger: 0.15,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.tech-net')[0], start: 'top 75%' },
      });
      gsap.fromTo(
        q('[data-tech]'),
        { opacity: 0.15, filter: 'grayscale(1)' },
        {
          opacity: 1,
          filter: 'grayscale(0)',
          stagger: { each: 0.08, from: 'random' },
          ease: 'none',
          scrollTrigger: {
            trigger: q('.tech-net')[0],
            start: 'top 65%',
            end: 'center 45%',
            scrub: true,
          },
        }
      );
      q('[data-reveal]').forEach((el) =>
        gsap.from(el, {
          y: 30,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      );
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="tech" aria-labelledby="tech-title">
      <div className="tech__inner container">
        <div className="tech__copy">
          <SectionHeading
            index="006"
            eyebrow={copy.smallLabel}
            id="tech-title"
            align="stack"
            title={
              <>
                {copy.heading}{' '}
                <span className="text-silver">{copy.headingAccent}</span>
              </>
            }
            intro={copy.introText}
          />
          <dl className="tech__groups" data-reveal>
            {groups.map((g) => (
              <div key={g} className="tech__group">
                <dt>{g}</dt>
                <dd>
                  {technologies
                    .filter((t) => t.group === g)
                    .map((t) => t.name)
                    .join(' · ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="tech__visual">
          <TechnologyNetwork />
        </div>
      </div>
    </section>
  );
}
