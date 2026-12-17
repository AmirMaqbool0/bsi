'use client';

import { projectProofCopy } from '@/content/copy/services';
import { useContent } from '@/components/common/ContentProvider';
import { proof as proofDefault } from '@/content/servicesPage';
import { projects as projectsDefault } from '@/content/projects';
import { useReveal } from '@/hooks/useMotionHooks';
import { SectionHeading } from '@/components/ui/Typography';
import { ProjectShowcase } from '@/components/visuals/ProjectShowcase';

/**
 * SERVICES · 08 — Capabilities in practice. A showcase of the capability studies in
 * content/projects.ts (no verified client work yet, so each is labelled as such).
 */
export function ProjectProof() {
  const projects = useContent('projects.projects', projectsDefault);
  const copy = useContent('copy.services.projectProof', projectProofCopy);
  const proof = useContent('servicesPage.proof', proofDefault);
  const ref = useReveal<HTMLElement>();
  const list = proof.flatMap((entry) => {
    const project = projects.find((item) => item.slug === entry.project);
    return project ? [{ ...entry, project }] : [];
  });

  return (
    <section ref={ref} className="sv2-proof" aria-labelledby="sv2-proof-title">
      <div className="container">
        <SectionHeading
          eyebrow={copy.smallLabel}
          index="05"
          id="sv2-proof-title"
          title={
            <>
              {copy.heading}{' '}
              <span className="text-silver">{copy.headingAccent}</span>
            </>
          }
          intro={copy.introText}
        />
        <ul className="sv2-proof__list">
          {list.map(({ project, ...entry }, i) => (
            <li
              key={project.slug}
              data-reveal
              data-reveal-delay={String(i * 0.08)}
            >
              <div className="sv2-proof__card">
                <div className="sv2-proof__media">
                  <ProjectShowcase
                    project={project}
                    sizes="(max-width: 679px) 92vw, 32vw"
                  />
                </div>
                <div className="sv2-proof__info">
                  {project.placeholder && (
                    <span className="sv2-proof__flag">{copy.text}</span>
                  )}
                  <h3>{entry.title}</h3>
                  <p>{entry.summary}</p>
                  <ul aria-label="Services involved">
                    {entry.services.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
