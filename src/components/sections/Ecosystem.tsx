'use client';

import { ecosystemCopy } from '@/content/copy/home';
import { useContent } from '@/components/common/ContentProvider';
import { ecosystemPhases } from '@/content/home';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { EcosystemMap } from '@/components/visuals/EcosystemMap';
import { Eyebrow } from '@/components/ui/Typography';

export function Ecosystem() {
  const phases = useContent('home.ecosystemPhases', ecosystemPhases);
  const copy = useContent('copy.home.ecosystem', ecosystemCopy);
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    const build = (tl: gsap.core.Timeline) => {
      const links = q('.eco-map__link');
      const nodes = q('.eco-map__node');
      const phaseEls = q('.eco__phase');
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
          0.4 + i * 0.32
        )
          .fromTo(
            nodes[i],
            { opacity: 0.2 },
            { opacity: 1, duration: 0.3 },
            '<0.25'
          )
          .fromTo(
            nodes[i].querySelector('.eco-map__node-halo'),
            { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' },
            { opacity: 1, scale: 1, duration: 0.3 },
            '<'
          );
      });
      phaseEls.forEach((el, i) => {
        tl.fromTo(
          el,
          { opacity: 0.32 },
          { opacity: 1, duration: 0.3 },
          0.4 + i * 0.75
        ).fromTo(
          el.querySelector('.eco__phase-bar'),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6 },
          '<'
        );
      });
      tl.fromTo(
        q('.eco-map__ring'),
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.8 },
        '>-0.1'
      )
        .fromTo(
          q('.eco-map__pulse'),
          { opacity: 0 },
          { opacity: 1, duration: 0.4 },
          '<0.4'
        )
        .fromTo(
          q('.eco-map__glow'),
          { opacity: 0.35 },
          { opacity: 1, duration: 0.4 },
          '<'
        )
        .fromTo(
          q('.eco__result'),
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.5 },
          '<'
        );
    };

    mm.add(mq.desktop, () => {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: 0.7,
        },
      });
      build(tl);
    });
    mm.add(mq.mobile, () => {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: { trigger: q('.eco__visual')[0], start: 'top 75%' },
      });
      build(tl);
      tl.timeScale(1.6);
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="eco" aria-labelledby="eco-title">
      <div className="eco__inner container">
        <div className="eco__copy">
          <Eyebrow index="004">{copy.smallLabel}</Eyebrow>
          <h2 id="eco-title" className="h-display">
            {copy.heading}
            <br />
            <span className="text-silver">{copy.headingAccent}</span>
          </h2>
          <p className="eco__lede">{copy.text}</p>
          <ol className="eco__phases">
            {phases.map((p, i) => (
              <li key={p.title} className="eco__phase">
                <span className="eco__phase-num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="eco__phase-title">{p.title}</span>
                <span className="eco__phase-text">{p.text}</span>
                <span className="eco__phase-bar" aria-hidden="true" />
              </li>
            ))}
          </ol>
          <p className="eco__result">
            <span className="eyebrow__dot" aria-hidden="true" /> {copy.text2}
          </p>
        </div>
        <div className="eco__visual">
          <EcosystemMap />
        </div>
      </div>
    </section>
  );
}
