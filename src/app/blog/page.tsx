import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { pageMetadata } from '@/lib/content/pageMetadata';
import { PageContent } from '@/components/common/PageContent';
import { posts } from '@/content/blog';
import { getManagedPosts } from '@/lib/blogData.server';
import { postPath } from '@/lib/managedPosts';
import { JsonLd } from '@/components/common/JsonLd';
import { BlogIntroText } from '@/components/blog/BlogIntroText';
import { BlogCta } from '@/components/blog/BlogCta';
import { BlogListing } from '@/components/blog/BlogListing';
import { RevealSection } from '@/components/ui/RevealSection';

/** Refreshed when /admin publishes or deletes a post, and at least every 5 minutes. */
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata('seo.blog', '/blog');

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
    <PageContent scope="blog">
      <div className="page blog">
        <JsonLd schema={schema} />
        <header className="page__hero container">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            <span>
              <BlogIntroText part="eyebrow" />
            </span>
          </p>
          <h1 className="page__title">
            <BlogIntroText part="title" />{' '}
            <span className="text-silver">
              <BlogIntroText part="accent" />
            </span>
          </h1>
          <p className="page__lede">
            <BlogIntroText part="copy" />
          </p>
        </header>

        <RevealSection className="container">
          <BlogListing builtIn={posts} managed={managed} />

          <BlogCta place="blog" reveal />
        </RevealSection>
      </div>
    </PageContent>
  );
}
