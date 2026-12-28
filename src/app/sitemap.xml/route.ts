import { siteConfig } from '@/config/site';
import { posts } from '@/content/blog';
import { getManagedPosts, getUsedCategories } from '@/lib/blogData.server';
import { categoryPath, postPath } from '@/lib/managedPosts';
import { builtAt, sitePages } from '@/lib/sitePages';

/**
 * The sitemap, built as a plain route handler like /llms.txt.
 *
 * Next's special sitemap.ts file sends its own Cache-Control header, and on Vercel that copy
 * stopped refreshing after the deploy, so new posts never appeared. This route uses the same
 * caching as /llms.txt, which does refresh:
 * - /admin publishing or deleting a post expires the `blog` tag (see app/api/revalidate-blog),
 *   so the post is added or removed on the next request;
 * - otherwise it refreshes at least every 5 minutes;
 * - pages come from the src/app folder on each build (see next.config.ts), so adding or deleting
 *   a page updates the list on the next deploy. Pages marked `index: false` are left out.
 * If Firestore can't be reached, the route throws and the last good sitemap keeps being served.
 */
export const revalidate = 300;
export const dynamic = 'force-static';

interface Entry {
  path: string;
  modified: Date;
  changeFrequency: 'weekly' | 'monthly' | 'yearly';
  priority: number;
}

const PAGE_HINTS: Record<
  string,
  Pick<Entry, 'changeFrequency' | 'priority'>
> = {
  '/': { changeFrequency: 'monthly', priority: 1 },
  '/start-project': { changeFrequency: 'yearly', priority: 0.8 },
  '/blog': { changeFrequency: 'weekly', priority: 0.5 },
};

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

/** A real date, or the build time when a post has no usable date. */
const toDate = (value: string | undefined) => {
  const date = value ? new Date(value) : builtAt;
  return Number.isNaN(date.getTime()) ? builtAt : date;
};

/** The newest date in a list, or the build time for an empty list. */
const newest = (dates: Date[]) =>
  dates.length ? new Date(Math.max(...dates.map((d) => d.getTime()))) : builtAt;

export async function GET() {
  const [managed, categories] = await Promise.all([
    getManagedPosts(),
    getUsedCategories(),
  ]);
  const articles = [
    ...managed.map((p) => ({
      slug: p.slug,
      category: p.category,
      modified: toDate(p.updatedAt || p.publishedAt),
    })),
    ...posts.map((p) => ({
      slug: p.slug,
      category: p.category,
      modified: toDate(p.published),
    })),
  ];

  const entries: Entry[] = [
    ...sitePages.map(({ path }) => ({
      path,
      modified:
        path === '/blog' ? newest(articles.map((p) => p.modified)) : builtAt,
      ...(PAGE_HINTS[path] ?? {
        changeFrequency: 'monthly' as const,
        priority: 0.9,
      }),
    })),
    ...categories.map((category) => ({
      path: categoryPath(category.slug),
      modified: newest(
        articles
          .filter((p) => p.category === category.name)
          .map((p) => p.modified)
      ),
      changeFrequency: 'weekly' as const,
      priority: 0.4,
    })),
    ...articles.map((p) => ({
      path: postPath(p.slug),
      modified: p.modified,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];

  // One entry per URL, in case a post and a page ever share a path.
  const seen = new Set<string>();
  const urls = entries
    .filter(({ path }) => !seen.has(path) && seen.add(path))
    .map(
      (e) =>
        `<url>\n<loc>${escapeXml(siteConfig.url + e.path)}</loc>\n` +
        `<lastmod>${e.modified.toISOString()}</lastmod>\n` +
        `<changefreq>${e.changeFrequency}</changefreq>\n` +
        `<priority>${e.priority}</priority>\n</url>`
    );

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    `${urls.join('\n')}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
