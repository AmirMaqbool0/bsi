import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { PageContent } from '@/components/common/PageContent';
import {
  formatDate,
  getPost,
  posts,
  readingMinutes,
  type BlogBlock,
} from '@/content/blog';
import {
  getArticle,
  getCategories,
  getManagedPosts,
  type Article,
} from '@/lib/blogData.server';
import { postPath } from '@/lib/managedPosts';
import { JsonLd } from '@/components/common/JsonLd';
import { BlogCta } from '@/components/blog/BlogCta';
import { ManagedArticle } from '@/components/blog/ManagedArticle';

/** Refreshed when /admin saves a post, and at least every 5 minutes. */
export const revalidate = 300;

/** Posts known at build time are prerendered; newer ones are rendered on their first visit. */
export async function generateStaticParams() {
  return [...posts, ...(await getManagedPosts())].map(({ slug }) => ({ slug }));
}

function managedMetadata(p: Article): Metadata {
  const url = `${siteConfig.url}${postPath(p.slug)}`;
  const title = p.metaTitle || `${p.title} | BSi Innovation Blog`;
  const description = p.metaDescription || p.excerpt;
  const image = p.image || '/og.jpg';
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
      images: [{ url: image, alt: p.imageAlt || p.title, ...p.coverSize }],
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
    const managed = await getArticle(slug);
    if (!managed) notFound();
    return managedMetadata(managed);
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
    const managed = await getArticle(slug);
    if (!managed) notFound();
    const category = (await getCategories()).find(
      (c) => c.name === managed.category
    );
    return (
      <PageContent scope="blog">
        <ManagedArticle post={managed} category={category} />
      </PageContent>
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
    <PageContent scope="blog">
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
          <BlogCta place="article" />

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
    </PageContent>
  );
}
