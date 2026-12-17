import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { posts } from '@/content/blog';
import { getManagedPosts, getUsedCategories } from '@/lib/blogData.server';
import { categoryPath, postPath } from '@/lib/managedPosts';
import { builtAt, sitePages } from '@/lib/sitePages';

/** Refreshed when /admin publishes or deletes a post, and at least every 5 minutes. */
export const revalidate = 300;

type Entry = MetadataRoute.Sitemap[number];

const PAGE_HINTS: Record<string, Pick<Entry, 'changeFrequency' | 'priority'>> = {
  '/': { changeFrequency: 'monthly', priority: 1 },
  '/start-project': { changeFrequency: 'yearly', priority: 0.8 },
  '/blog': { changeFrequency: 'weekly', priority: 0.5 },
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [managed, categories] = await Promise.all([
    getManagedPosts(),
    getUsedCategories(),
  ]);
  const articles = [
    ...managed.map((p) => ({ ...p, modified: p.updatedAt || p.publishedAt })),
    ...posts.map((p) => ({ ...p, modified: p.published })),
  ].map((p) => ({ ...p, modified: p.modified ? new Date(p.modified) : builtAt }));
  const newest = (list: typeof articles) =>
    new Date(Math.max(...list.map((p) => p.modified.getTime())));

  return [
    ...sitePages.map(({ path }) => ({
      url: siteConfig.url + (path === '/' ? '' : path),
      lastModified: path === '/blog' && articles.length ? newest(articles) : builtAt,
      ...(PAGE_HINTS[path] ?? { changeFrequency: 'monthly', priority: 0.9 }),
    })),
    ...categories.map((category) => ({
      url: siteConfig.url + categoryPath(category.slug),
      lastModified: newest(articles.filter((p) => p.category === category.name)),
      changeFrequency: 'weekly' as const,
      priority: 0.4,
    })),
    ...articles.map((p) => ({
      url: siteConfig.url + postPath(p.slug),
      lastModified: p.modified,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
