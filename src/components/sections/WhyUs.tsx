'use client';

import { principles } from '@/content/company';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { Eyebrow } from '@/components/ui/Typography';

const pillars = ['Strategy', 'Design', 'Engineering', 'AI', 'Growth'];

/** Five disciplines fill in one after another, resolving into ONE TEAM. */
export function WhyUs() {
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: q('.why__stack')[0],
          start: 'top 70%',
          end: 'bottom 45%',
          scrub: 0.6,
        },
      });
      q('.why__pillar').forEach((el, i) => {
        tl.fromTo(
          el,
          { '--fill': '0%', x: i % 2 ? 40 : -40 },
          { '--fill': '100%', x: 0, duration: 1, ease: 'power2.out' },
          i * 0.5
        );
      });
      tl.fromTo(
        q('.why__one'),
        { autoAlpha: 0, scale: 0.9 },
        { autoAlpha: 1, scale: 1, duration: 1 },
        '>-0.3'
      );
      q('.why__principle').forEach((el, i) => {
        gsap.from(el, {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'expo.out',
          delay: (i % 3) * 0.08,
          scrollTrigger: { trigger: el, start: 'top 90%' },
        });
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="why" aria-labelledby="why-title">
      <div className="container">
        <Eyebrow index="010">Why BSi Innovation</Eyebrow>
        <h2 id="why-title" className="sr-only">
          Strategy, design, engineering, AI and growth — one team
        </h2>
        <div className="why__stack" aria-hidden="true">
          {pillars.map((p) => (
            <span key={p} className="why__pillar" data-text={p}>
              {p}
            </span>
          ))}
          <span className="why__one">
            One team<span className="text-gradient">.</span>
          </span>
        </div>
        <ul className="why__principles">
          {principles.map((p, i) => (
            <li key={p.title} className="why__principle">
              <span className="why__principle-num">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
