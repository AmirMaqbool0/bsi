'use client';

import type { CSSProperties } from 'react';
import {
  Code2,
  Smartphone,
  Sparkles,
  TrendingUp,
  Search,
  PenTool,
  Palette,
  LayoutDashboard,
} from 'lucide-react';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { BrandMark } from '@/components/ui/BrandMark';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { startProjectHref } from '@/content/inquiry';

const fragments = [
  { icon: Code2, label: 'Web', x: -38, y: -30 },
  { icon: Smartphone, label: 'Apps', x: 34, y: -36 },
  { icon: Sparkles, label: 'AI', x: -44, y: 8 },
  { icon: TrendingUp, label: 'Growth', x: 42, y: 4 },
  { icon: Search, label: 'SEO', x: -30, y: 38 },
  { icon: PenTool, label: 'UI/UX', x: 28, y: 40 },
  { icon: Palette, label: 'Brand', x: -8, y: -44 },
  { icon: LayoutDashboard, label: 'SaaS', x: 6, y: 46 },
];

/** ACT 07 — THE NEXT MOVE. Every service fragment converges into one glowing BSi mark. */
export function CTA() {
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 85%',
          end: 'center 55%',
          scrub: 0.8,
        },
      });
      tl.fromTo(
        q('.cta__frag'),
        {
          x: (i: number) => `${fragments[i].x}vw`,
          y: (i: number) => `${fragments[i].y}vh`,
          autoAlpha: 0.9,
          scale: 1,
        },
        {
          x: 0,
          y: 0,
          autoAlpha: 0,
          scale: 0.3,
          ease: 'power2.in',
          stagger: 0.03,
          duration: 1,
        }
      )
        .fromTo(
          q('.cta__mark'),
          { scale: 0.5, autoAlpha: 0.2 },
          { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.35'
        )
        .fromTo(
          q('.cta__burst'),
          { scale: 0.2, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'expo.out' },
          '<'
        );
      gsap.from(q('.cta__title .cta__row'), {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.cta__title')[0], start: 'top 80%' },
      });
      gsap.from(q('.cta__sub, .cta__actions'), {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.cta__title')[0], start: 'top 70%' },
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="cta" aria-labelledby="cta-title">
      <div className="cta__stage" aria-hidden="true">
        <div className="cta__burst" />
        {fragments.map((f) => (
          <span
            key={f.label}
            className="cta__frag"
            style={{ '--x': `${f.x}vw`, '--y': `${f.y}vh` } as CSSProperties}
          >
            <f.icon size={16} strokeWidth={1.6} />
            {f.label}
          </span>
        ))}
        <div className="cta__mark">
          <BrandMark size={180} tone="silver" glow />
        </div>
      </div>
      <div className="cta__inner container">
        <h2 id="cta-title" className="cta__title">
          <span className="cta__mask">
            <span className="cta__row">Let&rsquo;s build</span>
          </span>
          <span className="cta__mask">
            <span className="cta__row text-silver">what&rsquo;s next.</span>
          </span>
        </h2>
        <p className="cta__sub">
          Tell us what you&rsquo;re building. We&rsquo;ll help turn it into
          something real.
        </p>
        <div className="cta__actions">
          <MagneticButton href={startProjectHref({ from: 'home-cta' })}>
            Start a Project
          </MagneticButton>
          <MagneticButton
            href={startProjectHref({ from: 'home-cta-talk' })}
            variant="ghost"
          >
            Talk to Our Team
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
