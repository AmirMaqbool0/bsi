'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/content/projects';
import { useReveal } from '@/hooks/useMotionHooks';
import { SectionHeading } from '@/components/ui/Typography';
import { ProjectShowcase } from '@/components/visuals/ProjectShowcase';
import { MagneticButton } from '@/components/ui/MagneticButton';

/**
 * SERVICES · 08 — Capabilities in practice. Uses only the existing /work entries; while
 * they are capability studies (no verified client work) they are labelled as such.
 */
export function ProjectProof() {
  const ref = useReveal<HTMLElement>();
  const list = projects.slice(0, 3);

  return (
    <section ref={ref} className="sv2-proof" aria-labelledby="sv2-proof-title">
      <div className="container">
        <SectionHeading
          eyebrow="In practice"
          index="05"
          id="sv2-proof-title"
          title={
            <>
              Capabilities, <span className="text-silver">applied.</span>
            </>
          }
          intro="How our services combine into complete systems. We publish client work only with permission — until then, these studies show the kind of systems we build."
        />
        <ul className="sv2-proof__list">
          {list.map((p, i) => (
            <li key={p.slug} data-reveal data-reveal-delay={String(i * 0.08)}>
              <Link
                href={`/work/${p.slug}`}
                className="sv2-proof__card"
                data-cursor="media"
              >
                <div className="sv2-proof__media">
                  <ProjectShowcase
                    project={p}
                    sizes="(max-width: 679px) 92vw, 32vw"
                  />
                </div>
                <div className="sv2-proof__info">
                  {p.placeholder && (
                    <span className="sv2-proof__flag">Capability study</span>
                  )}
                  <h3>
                    {p.title}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </h3>
                  <p>{p.summary}</p>
                  <ul aria-label="Services involved">
                    {p.services.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="sv2-proof__cta" data-reveal>
          <MagneticButton href="/work" variant="ghost">
            Explore Our Work
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
