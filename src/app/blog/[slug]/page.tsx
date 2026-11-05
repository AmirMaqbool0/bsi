import { cache } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import {
  formatDate,
  getPost,
  posts,
  readingMinutes,
  type BlogBlock,
} from '@/content/blog';
import {
  fetchPublishedPost,
  fetchPublishedPostsForBuild,
  postPath,
  type ManagedPost,
} from '@/lib/managedPosts';
import { sanitizeArticleHtmlOnServer } from '@/lib/sanitizeArticle.server';
import { JsonLd } from '@/components/common/JsonLd';
import { ManagedArticle } from '@/components/blog/ManagedArticle';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { startProjectHref } from '@/content/inquiry';

export const dynamicParams = false;

/** Admin posts published by build time become static pages too, with SEO tags in the HTML. */
export async function generateStaticParams() {
  const managed = await fetchPublishedPostsForBuild();
  return [
    ...posts.map((p) => ({ slug: p.slug })),
    ...managed
      .filter((p) => !getPost(p.slug) && p.slug !== 'view')
      .map((p) => ({ slug: p.slug })),
  ];
}

const getManagedPost = cache(async (slug: string) => {
  try {
    return await fetchPublishedPost(slug);
  } catch (error) {
    console.warn(`[blog] Could not read "${slug}" at build time:`, error);
    return null;
  }
});

function managedMetadata(p: ManagedPost): Metadata {
  const url = `${siteConfig.url}${postPath(p.slug)}`;
  const title = p.metaTitle || `${p.title} | BSi Innovation Blog`;
  const description = p.metaDescription || p.excerpt;
  const image =
    p.image && !p.image.startsWith('data:') ? p.image : '/og.jpg';
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: postPath(p.slug) },
    openGraph: {
      type: 'article',
      url,
      siteName: siteConfig.name,
      title,
      description,
      publishedTime: p.publishedAt,
      authors: [p.author.name],
      images: [{ url: image, alt: p.imageAlt || p.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) {
    const managed = await getManagedPost(slug);
    return managed ? managedMetadata(managed) : {};
  }
  const url = `${siteConfig.url}/blog/${p.slug}`;
  return {
    title: { absolute: `${p.title} | BSi Innovation Blog` },
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      type: 'article',
      url,
      siteName: siteConfig.name,
      title: p.title,
      description: p.excerpt,
      publishedTime: p.published,
      authors: [p.author],
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: p.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: p.title,
      description: p.excerpt,
      images: ['/og.jpg'],
    },
  };
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>;
    case 'p':
      return <p>{block.text}</p>;
    case 'list':
      return (
        <ul>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case 'callout':
      return <aside className="article__callout">{block.text}</aside>;
  }
}

/** A single article: header, readable body column, next/previous and a quiet CTA. */
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    const managed = await getManagedPost(slug);
    if (!managed) notFound();
    return (
      <ManagedArticle
        initial={{
          ...managed,
          contentHtml: sanitizeArticleHtmlOnServer(managed.contentHtml),
        }}
      />
    );
  }

  const idx = posts.findIndex((p) => p.slug === post.slug);
  const prev = posts[(idx - 1 + posts.length) % posts.length];
  const next = posts[(idx + 1) % posts.length];
  const url = `${siteConfig.url}/blog/${post.slug}`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published,
    dateModified: post.published,
    url,
    mainEntityOfPage: url,
    articleSection: post.category,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@id': `${siteConfig.url}/#organization` },
    isPartOf: { '@id': `${siteConfig.url}/blog#blog` },
  };

  return (
    <article className="page article">
      <JsonLd schema={schema} />
      <header className="article__head container">
        <Link href="/blog" className="article__back" data-cursor="link">
          <ArrowLeft size={16} aria-hidden="true" /> All articles
        </Link>
        <p className="blog-meta">
          <span className="blog-cat">{post.category}</span>
          <time dateTime={post.published}>{formatDate(post.published)}</time>
          <span>{readingMinutes(post)} min read</span>
        </p>
        <h1 className="article__title">{post.title}</h1>
        <p className="article__lede">{post.excerpt}</p>
        <p className="article__by">By {post.author}</p>
      </header>

      <div className="article__body container">
        {post.body.map((b, i) => (
          <Block key={i} block={b} />
        ))}
      </div>

      <div className="article__end container">
        <div className="blog-cta">
          <div>
            <h2>Thinking about something similar?</h2>
            <p>
              We&rsquo;re happy to talk it through — no commitment, just a
              practical conversation.
            </p>
          </div>
          <MagneticButton
            href={startProjectHref({ from: `blog-${post.slug}`.slice(0, 60) })}
          >
            Start a Project
          </MagneticButton>
        </div>

        {posts.length > 1 && (
          <nav className="article__nav" aria-label="More articles">
            <Link href={`/blog/${prev.slug}`} data-cursor="link">
              <span>
                <ArrowLeft size={14} aria-hidden="true" /> Previous
              </span>
              {prev.title}
            </Link>
            <Link href={`/blog/${next.slug}`} data-cursor="link">
              <span>
                Next <ArrowRight size={14} aria-hidden="true" />
              </span>
              {next.title}
            </Link>
          </nav>
        )}
      </div>
    </article>
  );
}
