/**
 * Posts written in /admin, stored in the Firestore `blog_posts` collection.
 *
 * Public pages read them through Firestore's REST API so the Firebase SDK never reaches
 * visitors. The same functions run at build time (static pages + sitemap) and in the browser
 * (so a newly published or edited post shows up without a rebuild).
 */
import { siteConfig } from '@/config/site';
import type { BlogPost } from '@/content/blog';
import { firebaseConfig } from './firebaseConfig';

export const BLOG_CATEGORIES = ['AI', 'Engineering', 'Growth', 'Design'] as const;
export const SCHEMA_TYPES = [
  'BlogPosting',
  'Article',
  'TechArticle',
  'NewsArticle',
  'HowTo',
  'FAQPage',
] as const;

export type BlogStatus = 'draft' | 'published';
export type SchemaType = (typeof SCHEMA_TYPES)[number];

export interface ManagedPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogPost['category'];
  /** e.g. "6 min read". */
  readTime: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  featured: boolean;
  /** Cover image URL; empty falls back to the category's illustrated thumbnail. */
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  author: { name: string; role: string };
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  keyTakeaways: string[];
  contentHtml: string;
  schemaType: SchemaType;
  customSchema: string;
  status: BlogStatus;
}

/** Illustrated fallback when a post has no cover image. */
export const thumbForCategory: Record<BlogPost['category'], BlogPost['thumb']> = {
  AI: 'agents',
  Engineering: 'stack',
  Growth: 'seo',
  Design: 'design',
};

export const DEFAULT_AUTHOR = siteConfig.name;

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
}

const isString = (value: unknown): value is string => typeof value === 'string';

/** Coerces untrusted document data into a ManagedPost with safe defaults. */
export function normalizePost(
  data: Record<string, unknown>,
  id: string
): ManagedPost {
  const author = (data.author ?? {}) as Record<string, unknown>;
  const category = BLOG_CATEGORIES.find((c) => c === data.category);
  const schemaType = SCHEMA_TYPES.find((s) => s === data.schemaType);
  const image = isString(data.image) ? data.image : '';
  return {
    slug: isString(data.slug) && data.slug ? data.slug : id,
    title: isString(data.title) ? data.title : '',
    excerpt: isString(data.excerpt) ? data.excerpt : '',
    category: category ?? 'Engineering',
    readTime: isString(data.readTime) ? data.readTime : '',
    publishedAt: isString(data.publishedAt) ? data.publishedAt.slice(0, 10) : '',
    featured: data.featured === true,
    image: /^(https:\/\/|\/|data:image\/)/.test(image) ? image : '',
    imageAlt: isString(data.imageAlt) ? data.imageAlt : '',
    author: {
      name: isString(author.name) && author.name ? author.name : DEFAULT_AUTHOR,
      role: isString(author.role) ? author.role : '',
    },
    metaTitle: isString(data.metaTitle) ? data.metaTitle : '',
    metaDescription: isString(data.metaDescription) ? data.metaDescription : '',
    focusKeyword: isString(data.focusKeyword) ? data.focusKeyword : '',
    keyTakeaways: Array.isArray(data.keyTakeaways)
      ? data.keyTakeaways.filter(isString)
      : [],
    contentHtml: isString(data.contentHtml) ? data.contentHtml : '',
    schemaType: schemaType ?? 'BlogPosting',
    customSchema: isString(data.customSchema) ? data.customSchema : '',
    status: data.status === 'published' ? 'published' : 'draft',
  };
}

export const postPath = (slug: string) => `/blog/${slug}`;

/** Auto-generated JSON-LD for an article. */
export function buildArticleSchema(
  post: Pick<
    ManagedPost,
    | 'slug'
    | 'title'
    | 'excerpt'
    | 'image'
    | 'publishedAt'
    | 'author'
    | 'metaDescription'
    | 'schemaType'
    | 'category'
  >
) {
  const url = `${siteConfig.url}${postPath(post.slug)}`;
  const image = post.image.startsWith('data:') ? '' : post.image;
  return {
    '@context': 'https://schema.org',
    '@type': post.schemaType,
    '@id': `${url}#article`,
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    image: [
      image
        ? image.startsWith('http')
          ? image
          : `${siteConfig.url}${image}`
        : `${siteConfig.url}/og.jpg`,
    ],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url,
    mainEntityOfPage: url,
    articleSection: post.category,
    author: post.author.role
      ? {
          '@type': 'Person',
          name: post.author.name,
          jobTitle: post.author.role,
        }
      : { '@type': 'Organization', name: post.author.name },
    publisher: { '@id': `${siteConfig.url}/#organization` },
    isPartOf: { '@id': `${siteConfig.url}/blog#blog` },
  };
}

/** The post's custom JSON-LD override when it parses, otherwise the generated schema. */
export function articleSchemaFor(post: ManagedPost): object {
  if (post.customSchema.trim()) {
    try {
      const parsed: unknown = JSON.parse(post.customSchema);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch {
      // An invalid override must never break the article page.
    }
  }
  return buildArticleSchema(post);
}

/* ---------- Firestore REST ---------- */

const API_ROOT = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents`;

/** Fields the blog index needs: leaves out the article body to keep the response small. */
const LIST_FIELDS = [
  'slug',
  'title',
  'excerpt',
  'category',
  'readTime',
  'publishedAt',
  'featured',
  'image',
  'imageAlt',
  'status',
  'author',
];

function fromValue(value: Record<string, unknown>): unknown {
  if ('stringValue' in value) return value.stringValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return value.doubleValue;
  if ('timestampValue' in value) return value.timestampValue;
  if ('arrayValue' in value) {
    const { values = [] } = value.arrayValue as {
      values?: Record<string, unknown>[];
    };
    return values.map(fromValue);
  }
  if ('mapValue' in value) {
    const { fields = {} } = value.mapValue as {
      fields?: Record<string, Record<string, unknown>>;
    };
    return fromFields(fields);
  }
  return null;
}

function fromFields(fields: Record<string, Record<string, unknown>>) {
  return Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, fromValue(value)])
  );
}

const decode = (document: {
  name: string;
  fields?: Record<string, Record<string, unknown>>;
}) =>
  normalizePost(
    fromFields(document.fields ?? {}),
    document.name.split('/').pop() ?? ''
  );

/** Always fresh in the browser; left to the default at build time so pages stay static. */
const requestInit = (): RequestInit => ({
  signal: AbortSignal.timeout(10_000),
  ...(typeof window === 'undefined' ? {} : { cache: 'no-store' as const }),
});

const newestFirst = (a: ManagedPost, b: ManagedPost) =>
  b.publishedAt.localeCompare(a.publishedAt);

/** Published posts without their bodies. Throws when Firestore can't be reached. */
export async function fetchPublishedPosts(): Promise<ManagedPost[]> {
  const response = await fetch(
    `${API_ROOT}:runQuery?key=${firebaseConfig.apiKey}`,
    {
      ...requestInit(),
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'blog_posts' }],
          select: { fields: LIST_FIELDS.map((fieldPath) => ({ fieldPath })) },
          where: {
            fieldFilter: {
              field: { fieldPath: 'status' },
              op: 'EQUAL',
              value: { stringValue: 'published' },
            },
          },
        },
      }),
    }
  );
  if (!response.ok) throw new Error(`Firestore query: ${response.status}`);
  const rows = (await response.json()) as {
    document?: Parameters<typeof decode>[0];
  }[];
  return rows
    .flatMap((row) => (row.document ? [decode(row.document)] : []))
    .filter((post) => post.title && post.slug)
    .sort(newestFirst);
}

/**
 * One published post, or null if it doesn't exist or isn't public (the rules answer 403 for
 * both). Throws only on a connection or server failure.
 */
export async function fetchPublishedPost(
  slug: string
): Promise<ManagedPost | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  const response = await fetch(
    `${API_ROOT}/blog_posts/${slug}?key=${firebaseConfig.apiKey}`,
    requestInit()
  );
  if (response.status === 403 || response.status === 404) return null;
  if (!response.ok) throw new Error(`Firestore read: ${response.status}`);
  const post = decode(await response.json());
  return post.status === 'published' ? post : null;
}

/** Build-time read: a missing or unreachable Firestore must never fail the site build. */
export async function fetchPublishedPostsForBuild(): Promise<ManagedPost[]> {
  try {
    return await fetchPublishedPosts();
  } catch (error) {
    console.warn('[blog] Building without Firestore posts:', error);
    return [];
  }
}
