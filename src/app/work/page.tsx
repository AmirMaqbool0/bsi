import type { Metadata } from 'next';
import Link from 'next/link';
import { projects } from '@/content/projects';
import { ProjectShowcase } from '@/components/visuals/ProjectShowcase';
import { RevealSection } from '@/components/ui/RevealSection';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { startProjectHref } from '@/content/inquiry';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Websites, apps, AI agents, SaaS platforms and commerce systems designed and engineered by BSi Innovation.',
  alternates: { canonical: '/work' },
};

export default function WorkIndex() {
  return (
    <div className="page">
      <header className="page__hero container">
        <p className="eyebrow">
          <span className="eyebrow__index">W</span>
          <span>Work</span>
        </p>
        <h1 className="page__title">
          Systems, <span className="text-silver">not just sites.</span>
        </h1>
        <p className="page__lede">
          A selection of the systems we design and build. Named client case
          studies are added here as clients approve publication.
        </p>
      </header>
      <RevealSection className="work-index container">
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className="work-index__item"
            data-cursor="view"
            data-reveal
          >
            <div className="work-index__media">
              <ProjectShowcase
                project={p}
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </div>
            <div className="work-index__info">
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h2>{p.title}</h2>
              <p>
                {p.industry} · {p.services.join(' · ')}
              </p>
            </div>
          </Link>
        ))}
      </RevealSection>
      <div className="page__cta container">
        <MagneticButton href={startProjectHref({ from: 'work-index' })}>
          Start a Project
        </MagneticButton>
      </div>
    </div>
  );
}
