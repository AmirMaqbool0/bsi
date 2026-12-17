import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { NextConfig } from 'next';
import withBundleAnalyzer from '@next/bundle-analyzer';
import type { SitePage } from './src/lib/sitePages';

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

/**
 * Lists the pages in src/app for the sitemap and llms.txt. Skips dynamic routes ([slug]) and
 * pages marked `index: false`; title and description come from the page's own metadata.
 */
function findSitePages(dir = join(process.cwd(), 'src', 'app'), path = ''): SitePage[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      if (/^[[_@]/.test(entry.name)) return [];
      const segment = entry.name.startsWith('(') ? '' : `/${entry.name}`;
      return findSitePages(join(dir, entry.name), path + segment);
    }
    if (!/^page\.(tsx|jsx|mdx)$/.test(entry.name)) return [];
    const source = readFileSync(join(dir, entry.name), 'utf8');
    if (/index:\s*false/.test(source)) return [];
    const text = (field: string) =>
      (
        source.match(
          new RegExp(
            `\\b${field}\\s*[:=]\\s*(?:\\{\\s*absolute:\\s*)?(['"\`])((?:\\\\.|(?!\\1)[^\\\\])*)\\1`
          )
        )?.[2] ?? ''
      ).replace(/\\(.)/g, '$1');
    const name = path.split('/').pop()?.replace(/-/g, ' ') || 'home';
    return [
      {
        path: path || '/',
        title: text('title') || name[0].toUpperCase() + name.slice(1),
        description: text('description'),
      },
    ];
  });
}

const nextConfig: NextConfig = {
  env: {
    SITE_PAGES: JSON.stringify(findSitePages()),
    SITE_BUILT_AT: new Date().toISOString(),
  },
  images: {
    loader: 'custom',
    loaderFile: './src/lib/imageLoader.ts',
  },
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
};

export default bundleAnalyzer(nextConfig);
