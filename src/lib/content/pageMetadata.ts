import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import type { SeoPage } from '@/content/seo';
import { getContent } from './siteContent.server';

/** The picture that ships with the site; other pictures can have any size. */
const DEFAULT_IMAGE = '/og.jpg';
const DEFAULT_SIZE = { width: 1200, height: 630 };

/** Metadata of a main page, from the SEO settings in /admin. */
export async function pageMetadata(
  key: `seo.${SeoPage}`,
  path: string
): Promise<Metadata> {
  const { title, description, image, imageAlt } = await getContent(key);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path === '/' ? siteConfig.url : siteConfig.url + path,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: image,
          ...(image === DEFAULT_IMAGE && DEFAULT_SIZE),
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

/** The same picture for a page's structured data. */
export const imageSchema = (image: string) => ({
  '@type': 'ImageObject',
  url: new URL(image, siteConfig.url).href,
  ...(image === DEFAULT_IMAGE && DEFAULT_SIZE),
});
