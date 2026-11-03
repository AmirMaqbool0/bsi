'use client';

import { projects } from '@/content/projects';
import { useReveal } from '@/hooks/useMotionHooks';
import { SectionHeading } from '@/components/ui/Typography';
import { ProjectShowcase } from '@/components/visuals/ProjectShowcase';

const proofCopy = [
  {
    slug: 'ai-receptionist-platform',
    title: 'AI Receptionist & Booking Agent',
    summary:
      'An AI front desk that answers, qualifies and books 24/7, then hands each chat to your team with full notes.',
    services: ['AI Agents', 'Automation', 'CRM Integration'],
  },
  {
    slug: 'commerce-growth-system',
    title: 'Headless E-commerce Store',
    summary:
      'A fast online store, SEO base and ad engine built together as one system that grows sales.',
    services: ['E-commerce', 'Ecommerce SEO', 'Digital Marketing'],
  },
  {
    slug: 'patient-experience-portal',
    title: 'Patient Portal Web App',
    summary:
      'A simple, accessible portal for booking, records and follow-ups, with automatic reminders that cut no-shows.',
    services: ['Web App', 'UI/UX', 'AI Automation'],
  },
];

/**
 * SERVICES · 08 — Capabilities in practice. A showcase of the capability studies in
 * content/projects.ts (no verified client work yet, so each is labelled as such).
 */
export function ProjectProof() {
  const ref = useReveal<HTMLElement>();
  const list = proofCopy.flatMap((copy) => {
    const project = projects.find((item) => item.slug === copy.slug);
    return project ? [{ ...copy, project }] : [];
  });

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
          intro="See how our services come together. Below are live client projects and examples of the systems we build for growing businesses."
        />
        <ul className="sv2-proof__list">
          {list.map(({ project, ...copy }, i) => (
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
                    <span className="sv2-proof__flag">Capability study</span>
                  )}
                  <h3>{copy.title}</h3>
                  <p>{copy.summary}</p>
                  <ul aria-label="Services involved">
                    {copy.services.map((s) => (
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
