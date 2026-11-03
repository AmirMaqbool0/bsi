import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { serviceDetails, servicesFaq } from '@/content/servicesPage';
import { JsonLd } from '@/components/common/JsonLd';
import { ServicesHero } from '@/components/services/ServicesHero';
import { ServicesIntro } from '@/components/services/ServicesIntro';
import { ServiceCatalog } from '@/components/services/ServiceCatalog';
import { NeedsSelector } from '@/components/services/NeedsSelector';
import { EcosystemFlow } from '@/components/services/EcosystemFlow';
import { DeliveryProcess } from '@/components/services/DeliveryProcess';
import { ProjectProof } from '@/components/services/ProjectProof';
import { ServicesFAQ } from '@/components/services/ServicesFAQ';
import { ServicesCTA } from '@/components/services/ServicesCTA';

const title = 'Custom Web & App Development Services | BSi Innovation';
const description =
  'Custom web and app development services, plus AI agents, SEO, digital marketing, UI/UX and branding. One team plans, builds and grows it. Get a free quote.';
const url = `${siteConfig.url}/services`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/services' },
  openGraph: {
    type: 'website',
    url,
    siteName: siteConfig.name,
    title,
    description,
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'BSi Innovation — Custom Web & App Development Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og.jpg'],
  },
};

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${url}#webpage`,
  url,
  name: title,
  description,
  inLanguage: 'en',
  isPartOf: { '@id': `${siteConfig.url}/#website` },
  about: { '@id': `${siteConfig.url}/#organization` },
  publisher: { '@id': `${siteConfig.url}/#organization` },
  mainEntity: { '@id': `${url}#services` },
  hasPart: [{ '@id': `${url}#services` }, { '@id': `${url}#faq` }],
  primaryImageOfPage: `${siteConfig.url}/og.jpg`,
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Services', item: url },
    ],
  },
};

const serviceListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${url}#services`,
  name: 'BSi Innovation Services',
  description:
    'Custom web and app development, AI agents, digital marketing, SEO, UI/UX, branding, SaaS and e-commerce.',
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  numberOfItems: serviceDetails.length,
  itemListElement: serviceDetails.map((service, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Service',
      '@id': `${url}#${service.id}`,
      name: service.title,
      description: `${service.positioning} ${service.solution}`,
      serviceType: service.title,
      url: `${url}#${service.id}`,
      provider: { '@id': `${siteConfig.url}/#organization` },
      areaServed: 'Worldwide',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${service.title} Services`,
        itemListElement: service.capabilities.map((capability) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: capability },
        })),
      },
    },
  })),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  isPartOf: { '@id': `${url}#webpage` },
  mainEntity: servicesFaq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

/**
 * The Services page: HERO → INTRO → SERVICE INDEX + 8 CHAPTERS → NEEDS SELECTOR →
 * BETTER TOGETHER → DELIVERY → IN PRACTICE → FAQ → NEXT IDEA
 */
export default function ServicesPage() {
  return (
    <>
      <JsonLd schema={pageSchema} />
      <JsonLd schema={serviceListSchema} />
      <JsonLd schema={faqSchema} />
      <ServicesHero />
      <ServicesIntro />
      <ServiceCatalog />
      <NeedsSelector />
      <EcosystemFlow />
      <DeliveryProcess />
      <ProjectProof />
      <ServicesFAQ eyebrow="Frequently Asked Questions" />
      <ServicesCTA />
    </>
  );
}
