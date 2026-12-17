import { siteConfig } from '@/config/site';
import { posts } from '@/content/blog';
import {
  llmsIntro,
  llmsOfferings,
  llmsOptional,
  llmsPages,
} from '@/content/llms';
import { getManagedPosts } from '@/lib/blogData.server';
import { postPath } from '@/lib/managedPosts';
import { sitePages } from '@/lib/sitePages';

/** Refreshed when /admin publishes or deletes a post, and at least every 5 minutes. */
export const revalidate = 300;
export const dynamic = 'force-static';

const link = (title: string, path: string, description: string) => {
  const clean = (text: string) => text.replace(/\s+/g, ' ').trim();
  const name = clean(title.replace(/[[\]]/g, ''));
  const detail = clean(description);
  return `- [${name}](${siteConfig.url}${path})${detail ? `: ${detail}` : ''}`;
};

export async function GET() {
  const managed = await getManagedPosts();
  const pages = sitePages
    .filter(({ path }) => path !== '/blog') // listed under Optional
    .map((page) => ({
      path: page.path,
      ...(llmsPages[page.path] ?? {
        title: page.title.split(' | ')[0],
        description: page.description,
      }),
    }));
  const body = [
    llmsIntro,
    '## Main pages',
    pages.map((p) => link(p.title, p.path, p.description)).join('\n'),
    llmsOfferings,
    '## Blog',
    [...managed, ...posts]
      .map((p) => link(p.title, postPath(p.slug), p.excerpt))
      .join('\n'),
    llmsOptional,
  ];
  return new Response(`${body.filter(Boolean).join('\n\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
