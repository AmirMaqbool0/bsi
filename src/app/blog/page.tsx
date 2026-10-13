import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { blogIntro, formatDate, posts, readingMinutes } from '@/content/blog';
import { JsonLd } from '@/components/common/JsonLd';
import { BlogThumb } from '@/components/blog/BlogThumb';
import { RevealSection } from '@/components/ui/RevealSection';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { startProjectHref } from '@/content/inquiry';

const title = 'Blog | BSi Innovation — AI, Digital Products, Design & Growth';
const description =
  'Practical articles from BSi Innovation on AI agents, web development, SEO, design and building digital systems that grow with your business.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    url: `${siteConfig.url}/blog`,
    siteName: siteConfig.name,
    title,
    description,
    images: [
      { url: '/og.jpg', width: 1200, height: 630, alt: 'BSi Innovation' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og.jpg'],
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${siteConfig.url}/blog#blog`,
  url: `${siteConfig.url}/blog`,
  name: `${siteConfig.name} Blog`,
  publisher: { '@id': `${siteConfig.url}/#organization` },
  blogPost: posts.map((p) => ({
    '@type': 'BlogPosting',
    headline: p.title,
    url: `${siteConfig.url}/blog/${p.slug}`,
    datePublished: p.published,
  })),
};

/** The blog index: a featured latest post, then the rest of the archive. */
export default function BlogPage() {
  const sorted = [...posts].sort((a, b) =>
    b.published.localeCompare(a.published)
  );
  const [featured, ...rest] = sorted;
  return (
    <div className="page blog">
      <JsonLd schema={schema} />
      <header className="page__hero container">
        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          <span>{blogIntro.eyebrow}</span>
        </p>
        <h1 className="page__title">
          {blogIntro.title[0]}{' '}
          <span className="text-silver">{blogIntro.title[1]}</span>
        </h1>
        <p className="page__lede">{blogIntro.copy}</p>
      </header>

      <RevealSection className="container">
        <Link
          href={`/blog/${featured.slug}`}
          className="blog-feature"
          data-cursor="link"
        >
          <div className="blog-feature__art" aria-hidden="true">
            <BlogThumb thumb={featured.thumb} />
          </div>
          <div className="blog-feature__body">
            <p className="blog-meta">
              <span className="blog-cat">{featured.category}</span>
              <span>Latest</span>
            </p>
            <h2 className="blog-feature__title">{featured.title}</h2>
            <p className="blog-feature__excerpt">{featured.excerpt}</p>
            <p className="blog-meta blog-meta--foot">
              <time dateTime={featured.published}>
                {formatDate(featured.published)}
              </time>
              <span>{readingMinutes(featured)} min read</span>
              <span className="blog-more">
                Read article <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </p>
          </div>
        </Link>

        <ul className="blog-grid">
          {rest.map((p) => (
            <li key={p.slug} data-reveal>
              <Link
                href={`/blog/${p.slug}`}
                className="blog-card"
                data-cursor="link"
              >
                <span className="blog-card__thumb">
                  <BlogThumb thumb={p.thumb} />
                </span>
                <p className="blog-meta">
                  <span className="blog-cat">{p.category}</span>
                  <span>{readingMinutes(p)} min read</span>
                </p>
                <h2 className="blog-card__title">{p.title}</h2>
                <p className="blog-card__excerpt">{p.excerpt}</p>
                <p className="blog-meta blog-meta--foot">
                  <time dateTime={p.published}>{formatDate(p.published)}</time>
                  <span className="blog-more">
                    Read <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="blog-cta" data-reveal>
          <div>
            <h2>Have a project in mind?</h2>
            <p>
              Tell us what you&rsquo;re building and we&rsquo;ll help work out
              the right next step.
            </p>
          </div>
          <MagneticButton href={startProjectHref({ from: 'blog' })}>
            Start a Project
          </MagneticButton>
        </div>
      </RevealSection>
    </div>
  );
}
