'use client';

import Link from 'next/link';
import { projects } from '@/content/projects';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { ProjectShowcase } from '@/components/visuals/ProjectShowcase';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ArrowUpRight } from 'lucide-react';
import { startProjectHref } from '@/content/inquiry';

/**
 * ACT 06 — THE PROOF (part one).
 * Desktop: vertical scroll drives a pinned horizontal track of cinematic project panels,
 * with media and copy moving at different speeds for depth.
 * Mobile / reduced motion: native horizontal swipe with scroll-snap.
 */
export function Work() {
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.desktop, () => {
      const track = q('.work__track')[0] as HTMLElement;
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: q('.work__pin')[0],
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const bar = q('.work__progress-fill')[0] as HTMLElement | undefined;
            if (bar) bar.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      q('.work-panel').forEach((panel) => {
        const bg = panel.querySelector('.showcase__bg');
        const info = panel.querySelector('.work-panel__info');
        if (bg) {
          gsap.fromTo(
            bg,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        }
        if (info) {
          gsap.fromTo(
            info,
            { x: 80, autoAlpha: 0.2 },
            {
              x: -40,
              autoAlpha: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tween,
                start: 'left 90%',
                end: 'center 40%',
                scrub: true,
              },
            }
          );
        }
      });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="work" id="work" aria-labelledby="work-title">
      <div className="work__head container">
        <div>
          <Eyebrow index="005">Selected work</Eyebrow>
          <RevealText id="work-title" className="h-display">
            Systems built for{' '}
            <span className="text-silver">businesses in motion.</span>
          </RevealText>
        </div>
        <p className="work__note">
          The studies below show the systems we build. Named client case studies
          are published as clients approve them.
        </p>
      </div>

      <div className="work__pin">
        <div className="work__viewport">
          <ol className="work__track">
            {projects.map((p, i) => (
              <li key={p.slug} className="work-panel">
                <Link
                  href={`/work/${p.slug}`}
                  className="work-panel__link"
                  data-cursor="view"
                  aria-label={`View ${p.title}`}
                >
                  <div className="work-panel__media">
                    <ProjectShowcase
                      project={p}
                      sizes="(max-width: 679px) 88vw, 55vw"
                    />
                    <span className="work-panel__hover" aria-hidden="true">
                      View case study <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <div className="work-panel__info">
                    <span className="work-panel__index">
                      {String(i + 1).padStart(2, '0')} /{' '}
                      {String(projects.length).padStart(2, '0')}
                    </span>
                    {p.placeholder && (
                      <span className="work-panel__badge">
                        Capability study
                      </span>
                    )}
                    <h3 className="work-panel__title">{p.title}</h3>
                    <p className="work-panel__industry">{p.industry}</p>
                    <ul className="work-panel__tags">
                      {p.services.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    <p className="work-panel__summary">{p.summary}</p>
                    <p className="work-panel__result">
                      {p.results.length
                        ? `${p.results[0].value} ${p.results[0].label}`
                        : 'Results shared with client approval'}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
            <li className="work-panel work-panel--cta">
              <div className="work-panel__cta">
                <p className="eyebrow">
                  <span>Next case study</span>
                </p>
                <h3>Could be yours.</h3>
                <p>
                  Tell us what you&rsquo;re building — we&rsquo;ll show you
                  relevant work in a private call.
                </p>
                <div className="work-panel__cta-actions">
                  <MagneticButton
                    href={startProjectHref({ from: 'home-work' })}
                  >
                    Start a Project
                  </MagneticButton>
                  <MagneticButton href="/work" variant="ghost">
                    All work
                  </MagneticButton>
                </div>
              </div>
            </li>
          </ol>
        </div>
        <div className="work__progress container" aria-hidden="true">
          <span className="work__progress-fill" />
        </div>
      </div>
    </section>
  );
}
