import { siteConfig, activeSocials } from '@/config/site';
import { services } from '@/content/services';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/brand/bsi-logo.png`,
  image: `${siteConfig.url}/brand/bsi-logo.png`,
  slogan: siteConfig.tagline,
  description: siteConfig.description,
  email: siteConfig.contact.email,
  ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
  contactPoint: [
    ...(siteConfig.contact.whatsapp
      ? [
          {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            telephone: siteConfig.contact.whatsapp,
            description: 'WhatsApp',
          },
        ]
      : []),
    ...(siteConfig.contact.uae
      ? [
          {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            telephone: siteConfig.contact.uae,
            areaServed: 'AE',
            description: 'Phone and WhatsApp',
          },
        ]
      : []),
  ],
  ...(activeSocials.length ? { sameAs: activeSocials.map((s) => s.url) } : {}),
  knowsAbout: siteConfig.keywords,
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteConfig.url}/#website`,
  name: siteConfig.name,
  url: siteConfig.url,
  publisher: { '@id': `${siteConfig.url}/#organization` },
};

export const servicesSchema = {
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
};
