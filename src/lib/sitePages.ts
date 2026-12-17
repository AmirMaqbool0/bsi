/** A public page of the site, found automatically in src/app (see next.config.ts). */
export interface SitePage {
  path: string;
  title: string;
  description: string;
}

/**
 * Every indexable page with a fixed URL. The list is read from the src/app folder on each
 * build, so adding or deleting a page updates the sitemap and llms.txt by itself.
 */
export const sitePages: SitePage[] = JSON.parse(process.env.SITE_PAGES ?? '[]');

export const builtAt = new Date(process.env.SITE_BUILT_AT ?? 0);
