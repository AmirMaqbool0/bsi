import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { projects, getProject } from '@/content/projects';
import { siteConfig } from '@/config/site';
import { JsonLd } from '@/components/common/JsonLd';
import { ProjectShowcase } from '@/components/visuals/ProjectShowcase';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { RevealSection } from '@/components/ui/RevealSection';
import { serviceForProject, startProjectHref } from '@/content/inquiry';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title} — ${p.industry}`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: `${p.title} | ${siteConfig.name}`,
      description: p.summary,
      url: `${siteConfig.url}/work/${p.slug}`,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.title,
    description: p.summary,
    about: p.industry,
    keywords: p.services.join(', '),
    creator: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <article className="case">
      <JsonLd schema={schema} />
      <header className="case__hero container">
        <Link href="/#work" className="case__back" data-cursor="link">
          <ArrowLeft size={16} /> All work
        </Link>
        <div className="case__meta">
          <span>{p.industry}</span>
          {p.year && <span>{p.year}</span>}
          {p.placeholder && (
            <span className="work-panel__badge">Capability study</span>
          )}
        </div>
        <h1 className="case__title">{p.title}</h1>
        <p className="case__summary">{p.summary}</p>
        <ul className="work-panel__tags">
          {p.services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </header>

      <div className="case__media container">
        <ProjectShowcase
          project={p}
          priority
          sizes="(max-width: 1023px) 100vw, 90vw"
        />
      </div>

      <RevealSection className="case__body container">
        {p.placeholder && (
          <p className="case__notice" data-reveal>
            This is a representative capability study — it describes how BSi
            Innovation approaches this type of system. A named, client-approved
            case study will replace it.
          </p>
        )}
        <section className="case__block" data-reveal>
          <h2>The challenge</h2>
          <p>{p.challenge}</p>
        </section>
        <section className="case__block" data-reveal>
          <h2>Our approach</h2>
          <ol className="case__steps">
            {p.approach.map((a, i) => (
              <li key={a}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {a}
              </li>
            ))}
          </ol>
        </section>
        <div className="case__cols">
          <section className="case__block" data-reveal>
            <h2>Deliverables</h2>
            <ul className="case__list">
              {p.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
          <section className="case__block" data-reveal>
            <h2>Technology</h2>
            <ul className="case__list">
              {p.stack.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
        </div>
        <section className="case__block" data-reveal>
          <h2>Results</h2>
          {p.results.length ? (
            <dl className="case__results">
              {p.results.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="case__muted">
              Outcome metrics are published only with client approval. Ask us
              about comparable results in a private call.
            </p>
          )}
        </section>
        <div className="case__cta" data-reveal>
          <MagneticButton
            href={startProjectHref({
              service: serviceForProject[p.visual],
              from: 'case-study',
            })}
          >
            Start a similar project
          </MagneticButton>
        </div>
      </RevealSection>

      <Link
        href={`/work/${next.slug}`}
        className="case__next"
        data-cursor="view"
      >
        <span className="eyebrow">
          <span>Next study</span>
        </span>
        <span className="case__next-title">{next.title}</span>
        <span className="arrow-link">
          <span className="arrow-link__text">{next.industry}</span>
          <span className="arrow-link__icon" aria-hidden="true">
            →
          </span>
        </span>
      </Link>
    </article>
  );
}
