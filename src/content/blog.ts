/**
 * Blog posts (/blog). Structured for an easy move to a CMS later.
 *
 * Editorial rules: practical, general guidance in BSi's voice. No invented statistics,
 * client names, results or quotes. Articles are published from the admin dashboard; this
 * list holds any posts kept in code (currently none).
 */
export type BlogBlock =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'callout'; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  /** Category name (managed in /admin). */
  category: string;
  /** Illustrated thumbnail scene (components/blog/BlogThumb.tsx). */
  thumb: 'agents' | 'stack' | 'seo' | 'design';
  /** ISO date (YYYY-MM-DD). */
  published: string;
  author: string;
  body: BlogBlock[];
}

export const blogIntro = {
  eyebrow: 'Blog',
  title: ['Notes from', 'the build.'],
  copy: 'Practical thinking on AI, digital products, design and growth — what we’ve learned building systems for businesses, written for the people who run them.',
};

export const posts: BlogPost[] = [];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Reading time at ~220 words per minute (rounded up, minimum 1). */
export function readingMinutes(post: BlogPost) {
  const words = post.body
    .map((b) => (b.type === 'list' ? b.items.join(' ') : b.text))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 220));
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
