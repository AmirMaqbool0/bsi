/**
 * Posts written in /admin, stored in the Firestore `blog_posts` collection.
 *
 * Public pages read them through Firestore's REST API (see blogData.server.ts, which adds
 * caching), so the Firebase SDK never reaches visitors.
 */
import { siteConfig } from '@/config/site';
import type { BlogPost } from '@/content/blog';
import { firebaseConfig } from './firebaseConfig';

/** A blog category. Posts refer to it by name; the slug is its /blog/category/<slug> page. */
export interface BlogCategory {
  name: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
}

/** Used until categories are first edited in /admin. */
export const DEFAULT_CATEGORIES: BlogCategory[] = [
  'AI',
  'Engineering',
  'Growth',
  'Design',
].map((name) => ({
  name,
  slug: name.toLowerCase(),
  metaTitle: '',
  metaDescription: '',
}));
const FALLBACK_CATEGORY = 'Engineering';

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
  category: string;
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
  /** ISO timestamp of the last save (set when read on the server). */
  updatedAt?: string;
}

/** Illustrated fallback when a post has no cover image. */
const CATEGORY_THUMBS: Record<string, BlogPost['thumb']> = {
  AI: 'agents',
  Engineering: 'stack',
  Growth: 'seo',
  Design: 'design',
};
export const thumbForCategory = (category: string): BlogPost['thumb'] =>
  CATEGORY_THUMBS[category] ?? 'stack';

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
  const category = isString(data.category) ? data.category.trim() : '';
  const schemaType = SCHEMA_TYPES.find((s) => s === data.schemaType);
  const image = isString(data.image) ? data.image : '';
  return {
    slug: isString(data.slug) && data.slug ? data.slug : id,
    title: isString(data.title) ? data.title : '',
    excerpt: isString(data.excerpt) ? data.excerpt : '',
    category: category || FALLBACK_CATEGORY,
    readTime: isString(data.readTime) ? data.readTime : '',
    publishedAt: isString(data.publishedAt) ? data.publishedAt.slice(0, 10) : '',
    featured: data.featured === true,
    image: /^(https:\/\/|\/|data:image\/)/.test(image) ? image : '',
    imageAlt: isString(data.imageAlt) ? data.imageAlt : '',
    imageFit: data.imageFit === 'contain' ? 'contain' : 'cover',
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

/** Reads the stored category list, dropping anything unusable. Null when none is stored. */
export function normalizeCategories(value: unknown): BlogCategory[] | null {
  if (!Array.isArray(value)) return null;
  const seen = new Set<string>();
  const categories = value.flatMap((item: Record<string, unknown> | null) => {
    const name = isString(item?.name) ? item.name.trim() : '';
    const slug = slugify(isString(item?.slug) && item.slug ? item.slug : name);
    if (!name || !slug || seen.has(slug)) return [];
    seen.add(slug);
    return [
      {
        name,
        slug,
        metaTitle: isString(item?.metaTitle) ? item.metaTitle : '',
        metaDescription: isString(item?.metaDescription)
          ? item.metaDescription
          : '',
      },
    ];
  });
  return categories.length ? categories : null;
}

export const postPath = (slug: string) => `/blog/${slug}`;
export const categoryPath = (slug: string) => `/blog/category/${slug}`;

/** Title and description of a category page, with defaults when none are set in /admin. */
export const categoryMeta = (category: BlogCategory) => ({
  title:
    category.metaTitle || `${category.name} Articles | ${siteConfig.name} Blog`,
  description:
    category.metaDescription ||
    `Read ${siteConfig.name} articles on ${category.name}: practical guidance for businesses, written by the team that builds it.`,
});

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
  'imageFit',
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
  updateTime?: string;
  fields?: Record<string, Record<string, unknown>>;
}): ManagedPost => ({
  ...normalizePost(
    fromFields(document.fields ?? {}),
    document.name.split('/').pop() ?? ''
  ),
  updatedAt: document.updateTime,
});

/** Always fresh: blogData.server.ts does the caching. */
const requestInit = (): RequestInit => ({
  signal: AbortSignal.timeout(10_000),
  cache: 'no-store',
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

/** The category list from /admin, or the defaults when none has been saved. */
export async function fetchCategories(): Promise<BlogCategory[]> {
  const response = await fetch(
    `${API_ROOT}/blog_settings/categories?key=${firebaseConfig.apiKey}`,
    requestInit()
  );
  if (response.status === 403 || response.status === 404) {
    return DEFAULT_CATEGORIES;
  }
  if (!response.ok) throw new Error(`Firestore read: ${response.status}`);
  const document = (await response.json()) as Parameters<typeof decode>[0];
  return (
    normalizeCategories(fromFields(document.fields ?? {}).items) ??
    DEFAULT_CATEGORIES
  );
}
