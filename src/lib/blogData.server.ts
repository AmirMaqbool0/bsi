/**
 * Cached blog reads for server-rendered pages, the sitemap, llms.txt and article images.
 *
 * Everything carries BLOG_TAG: /admin expires it after each save (see app/api/revalidate-blog),
 * so changes appear at once. BLOG_REVALIDATE is the fallback if that call doesn't get through.
 */
import { createHash } from 'node:crypto';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { getPost, posts } from '@/content/blog';
import {
  DEFAULT_CATEGORIES,
  fetchCategories,
  fetchPublishedPost,
  fetchPublishedPosts,
  type BlogCategory,
  type ManagedPost,
} from './managedPosts';
import { sanitizeArticleHtmlOnServer } from './sanitizeArticle.server';

export const BLOG_TAG = 'blog';
/** Seconds. Pages repeat this as a literal because route config must be statically readable. */
const BLOG_REVALIDATE = 300;

/**
 * An unreachable Firestore must not fail the site build. At runtime the error is thrown
 * instead, so Next keeps serving the last good page rather than caching an empty one.
 */
async function orAtBuild<T>(read: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await read();
  } catch (error) {
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    console.warn('[blog] Building without Firestore data:', error);
    return fallback;
  }
}

/* ---------- Embedded images, served as files ---------- */

const DATA_IMAGE =
  /data:image\/(webp|png|jpeg|jpg|gif|avif);base64,([A-Za-z0-9+/=]+)/g;

/** The file name carries a hash of the image, so a replaced image always gets a new URL. */
const imageFile = (slug: string, type: string, base64: string) =>
  `${slug}-${createHash('sha1').update(base64).digest('hex').slice(0, 10)}.${type === 'jpeg' ? 'jpg' : type}`;

const withImageFiles = (value: string, slug: string) =>
  value.replace(
    DATA_IMAGE,
    (_, type: string, base64: string) =>
      `/blog/images/${imageFile(slug, type, base64)}`
  );

/** Pixel size of a WebP or PNG, so the page can reserve its space before it loads. */
function imageSize(base64: string): { width: number; height: number } | null {
  const b = Buffer.from(base64.slice(0, 64), 'base64');
  if (b.length < 30) return null;
  if (b.toString('latin1', 1, 4) === 'PNG') {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  switch (b.toString('latin1', 12, 16)) {
    case 'VP8X':
      return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
    case 'VP8 ':
      return {
        width: b.readUInt16LE(26) & 0x3fff,
        height: b.readUInt16LE(28) & 0x3fff,
      };
    case 'VP8L': {
      const bits = b.readUInt32LE(21);
      return { width: 1 + (bits & 0x3fff), height: 1 + ((bits >>> 14) & 0x3fff) };
    }
    default:
      return null;
  }
}

const sizeOf = (dataUrl: string) => {
  const [, , base64] = [...dataUrl.matchAll(DATA_IMAGE)][0] ?? [];
  return base64 ? imageSize(base64) : null;
};

/** Points embedded images at their file URLs, sized and lazy-loaded. */
const imagesToFiles = (html: string, slug: string) =>
  html.replace(/<img\b(?:[^>"]|"[^"]*")*>/g, (tag) => {
    const size = / width="/.test(tag) ? null : sizeOf(tag);
    const extra = [
      size && ` width="${size.width}" height="${size.height}"`,
      !/ loading="/.test(tag) && ' loading="lazy"',
      !/ decoding="/.test(tag) && ' decoding="async"',
    ]
      .filter(Boolean)
      .join('');
    return withImageFiles(tag, slug).replace(/^<img/, `<img${extra}`);
  });

/* ---------- Reads ---------- */

const readPosts = unstable_cache(
  async () =>
    (await fetchPublishedPosts()).map((post) => ({
      ...post,
      image: withImageFiles(post.image, post.slug),
    })),
  ['blog-posts'],
  { tags: [BLOG_TAG], revalidate: BLOG_REVALIDATE }
);

const readPost = unstable_cache(fetchPublishedPost, ['blog-post'], {
  tags: [BLOG_TAG],
  revalidate: BLOG_REVALIDATE,
});

const readCategories = unstable_cache(fetchCategories, ['blog-categories'], {
  tags: [BLOG_TAG],
  revalidate: BLOG_REVALIDATE,
});

/** Published posts, newest first, without their bodies. */
export const getManagedPosts = cache(async (): Promise<ManagedPost[]> =>
  (await orAtBuild(readPosts, [])).filter((post) => !getPost(post.slug))
);

export const getCategories = cache((): Promise<BlogCategory[]> =>
  orAtBuild(readCategories, DEFAULT_CATEGORIES)
);

/** Categories that have at least one published article. */
export async function getUsedCategories(): Promise<BlogCategory[]> {
  const [categories, managed] = await Promise.all([
    getCategories(),
    getManagedPosts(),
  ]);
  const used = new Set([...managed, ...posts].map((post) => post.category));
  return categories.filter((category) => used.has(category.name));
}

export interface Article extends ManagedPost {
  coverSize: { width: number; height: number } | null;
}

/** One published article, ready to render: sanitized, with its images as files. */
export const getArticle = cache(async (slug: string): Promise<Article | null> => {
  const post = await readPost(slug);
  return (
    post && {
      ...post,
      image: withImageFiles(post.image, slug),
      coverSize: sizeOf(post.image),
      contentHtml: imagesToFiles(
        sanitizeArticleHtmlOnServer(post.contentHtml),
        slug
      ),
    }
  );
});

/** The bytes behind a /blog/images/<file> URL, or null if no published post uses it. */
export async function getArticleImage(file: string) {
  const slug = /^([a-z0-9-]+)-[0-9a-f]{10}\.[a-z]+$/.exec(file)?.[1];
  const post = slug ? await readPost(slug) : null;
  if (!slug || !post) return null;
  for (const [, type, base64] of `${post.image} ${post.contentHtml}`.matchAll(
    DATA_IMAGE
  )) {
    if (imageFile(slug, type, base64) === file) {
      return {
        type: `image/${type === 'jpg' ? 'jpeg' : type}`,
        bytes: Buffer.from(base64, 'base64'),
      };
    }
  }
  return null;
}
