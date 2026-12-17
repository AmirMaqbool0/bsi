import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { blogIntro, posts } from '@/content/blog';
import { getManagedPosts } from '@/lib/blogData.server';
import { postPath } from '@/lib/managedPosts';
import { JsonLd } from '@/components/common/JsonLd';
import { BlogCta } from '@/components/blog/BlogCta';
import { BlogListing } from '@/components/blog/BlogListing';
import { RevealSection } from '@/components/ui/RevealSection';

/** Refreshed when /admin publishes or deletes a post, and at least every 5 minutes. */
export const revalidate = 300;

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

/** The blog index: a featured post, then the rest of the archive (see BlogListing). */
export default async function BlogPage() {
  const managed = await getManagedPosts();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${siteConfig.url}/blog#blog`,
    url: `${siteConfig.url}/blog`,
    name: `${siteConfig.name} Blog`,
    publisher: { '@id': `${siteConfig.url}/#organization` },
    blogPost: [
      ...managed.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `${siteConfig.url}${postPath(p.slug)}`,
        datePublished: p.publishedAt,
      })),
      ...posts.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `${siteConfig.url}${postPath(p.slug)}`,
        datePublished: p.published,
      })),
    ],
  };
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
        <BlogListing builtIn={posts} managed={managed} />

        <BlogCta
          title="Have a project in mind?"
          copy="Tell us what you’re building and we’ll help work out the right next step."
          reveal
        />
      </RevealSection>
    </div>
  );
}
