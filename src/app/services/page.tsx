import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import type { PageSeo } from '@/content/seo';
import { imageSchema, pageMetadata } from '@/lib/content/pageMetadata';
import { getContent } from '@/lib/content/siteContent.server';
import { PageContent } from '@/components/common/PageContent';
import { faqs } from '@/content/faqs';
import type { ServiceDetail } from '@/content/servicesPage';
import { faqSchema } from '@/lib/schema';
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

const url = `${siteConfig.url}/services`;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata('seo.services', '/services');

const pageSchema = ({ title, description, image }: PageSeo) => ({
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
  primaryImageOfPage: imageSchema(image).url,
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Services', item: url },
    ],
  },
});

const serviceListSchema = (serviceDetails: ServiceDetail[]) => ({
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
});

/**
 * The Services page: HERO → INTRO → SERVICE INDEX + 8 CHAPTERS → NEEDS SELECTOR →
 * BETTER TOGETHER → DELIVERY → IN PRACTICE → FAQ → NEXT IDEA
 */
export default async function ServicesPage() {
  const [seo, faq, details] = await Promise.all([
    getContent('seo.services'),
    getContent('faqs.services'),
    getContent('servicesPage.serviceDetails'),
  ]);
  return (
    <PageContent scope="services">
      <JsonLd schema={pageSchema(seo)} />
      <JsonLd schema={serviceListSchema(details)} />
      <JsonLd schema={faqSchema(url, faq.items)} />
      <ServicesHero />
      <ServicesIntro />
      <ServiceCatalog />
      <NeedsSelector />
      <EcosystemFlow />
      <DeliveryProcess />
      <ProjectProof />
      <ServicesFAQ section="faqs.services" fallback={faqs.services} />
      <ServicesCTA />
    </PageContent>
  );
}
