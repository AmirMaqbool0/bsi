import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { PageContent } from '@/components/common/PageContent';
import { posts } from '@/content/blog';
import { articleCopy } from '@/content/copy/blog';
import { ContentText } from '@/components/common/ContentProvider';
import {
  getCategories,
  getManagedPosts,
  getUsedCategories,
} from '@/lib/blogData.server';
import { categoryMeta, categoryPath, postPath } from '@/lib/managedPosts';
import { JsonLd } from '@/components/common/JsonLd';
import { BlogCta } from '@/components/blog/BlogCta';
import { BlogListing } from '@/components/blog/BlogListing';
import { RevealSection } from '@/components/ui/RevealSection';

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getUsedCategories()).map(({ slug }) => ({ slug }));
}

/** The category and its articles, or null when /admin has no such category. */
async function loadCategory({ params }: Props) {
  const { slug } = await params;
  const category = (await getCategories()).find((c) => c.slug === slug);
  if (!category) return null;
  const inCategory = (post: { category: string }) =>
    post.category === category.name;
  return {
    category,
    managed: (await getManagedPosts()).filter(inCategory),
    builtIn: posts.filter(inCategory),
  };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const data = await loadCategory(props);
  if (!data) notFound();
  const { title, description } = categoryMeta(data.category);
  const path = categoryPath(data.category.slug);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    // Nothing to index until the category has an article.
    ...(!data.managed.length &&
      !data.builtIn.length && { robots: { index: false, follow: true } }),
    openGraph: {
      type: 'website',
      url: siteConfig.url + path,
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
}

/** All articles in one category, in the blog index layout. */
export default async function BlogCategoryPage(props: Props) {
  const data = await loadCategory(props);
  if (!data) notFound();
  const { category, managed, builtIn } = data;
  const url = siteConfig.url + categoryPath(category.slug);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    url,
    name: categoryMeta(category).title,
    description: categoryMeta(category).description,
    isPartOf: { '@id': `${siteConfig.url}/blog#blog` },
    hasPart: [...managed, ...builtIn].map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: siteConfig.url + postPath(p.slug),
    })),
  };
  return (
    <PageContent scope="blog">
      <div className="page blog">
        <JsonLd schema={schema} />
        <header className="page__hero container">
          <Link href="/blog" className="article__back" data-cursor="link">
            <ArrowLeft size={16} aria-hidden="true" />{' '}
            <ContentText
              section="copy.blog.article"
              field="back"
              fallback={articleCopy}
            />
          </Link>
          <h1 className="page__title">
            {category.name} <span className="text-silver">articles.</span>
          </h1>
        </header>

        <RevealSection className="container">
          <BlogListing builtIn={builtIn} managed={managed} />
          <BlogCta place="blog" reveal />
        </RevealSection>
      </div>
    </PageContent>
  );
}
