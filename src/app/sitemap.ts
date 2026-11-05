import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { getPost, posts } from '@/content/blog';
import { fetchPublishedPostsForBuild, postPath } from '@/lib/managedPosts';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const managed = await fetchPublishedPostsForBuild();
  return [
    {
      url: siteConfig.url,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/services`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/start-project`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/products`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...posts.map((p) => ({
      url: `${siteConfig.url}/blog/${p.slug}`,
      lastModified: new Date(`${p.published}T00:00:00Z`),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    ...managed
      .filter((p) => !getPost(p.slug))
      .map((p) => ({
        url: `${siteConfig.url}${postPath(p.slug)}`,
        lastModified: p.publishedAt
          ? new Date(`${p.publishedAt}T00:00:00Z`)
          : now,
        changeFrequency: 'yearly' as const,
        priority: 0.6,
      })),
    {
      url: `${siteConfig.url}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ];
}
