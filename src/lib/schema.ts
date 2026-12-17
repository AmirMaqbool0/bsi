/** Structured data for search engines, built from the content shown on the pages. */
import { siteConfig, type siteDetails } from '@/config/site';
import type { Service } from '@/content/services';

export const organizationSchema = ({
  tagline,
  contact,
  googleBusiness,
  socials,
}: typeof siteDetails) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/brand/bsi-logo.png`,
  image: `${siteConfig.url}/brand/bsi-logo.png`,
  slogan: tagline,
  description: siteConfig.description,
  email: contact.email,
  ...(contact.phone ? { telephone: contact.phone } : {}),
  ...(contact.whatsapp
    ? {
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: contact.whatsapp,
          description: 'Phone and WhatsApp',
        },
      }
    : {}),
  ...(googleBusiness.mapsUrl ? { hasMap: googleBusiness.mapsUrl } : {}),
  sameAs: [
    ...socials.map((s) => s.url),
    googleBusiness.mapsUrl,
    googleBusiness.url,
  ].filter(Boolean),
  knowsAbout: siteConfig.keywords,
});

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteConfig.url}/#website`,
  name: siteConfig.name,
  url: siteConfig.url,
  publisher: { '@id': `${siteConfig.url}/#organization` },
};

export const servicesSchema = (services: Service[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `${siteConfig.name} services`,
  itemListElement: services.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.title,
      description: s.description,
      serviceType: s.kicker,
      provider: { '@id': `${siteConfig.url}/#organization` },
      areaServed: 'Worldwide',
    },
  })),
});

/** `url` is the page's address; the home page's ends with a slash. */
export const faqSchema = (url: string, items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  isPartOf: { '@id': `${url}#webpage` },
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});
