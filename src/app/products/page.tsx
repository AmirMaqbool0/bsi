import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import type { PageSeo } from '@/content/seo';
import { imageSchema, pageMetadata } from '@/lib/content/pageMetadata';
import { getContent } from '@/lib/content/siteContent.server';
import { PageContent } from '@/components/common/PageContent';
import { faqs } from '@/content/faqs';
import type { Product } from '@/content/products';
import { faqSchema } from '@/lib/schema';
import { JsonLd } from '@/components/common/JsonLd';
import { ProductsHero } from '@/components/products/ProductsHero';
import { ProductCatalog } from '@/components/products/ProductCatalog';
import { AgentBuilder } from '@/components/products/AgentBuilder';
import { ProcessIntegrations } from '@/components/products/ProcessIntegrations';
import { WhyBsi } from '@/components/products/WhyBsi';
import { ServicesFAQ } from '@/components/services/ServicesFAQ';
import { ProductsCTA } from '@/components/products/ProductsCTA';

const url = `${siteConfig.url}/products`;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata('seo.products', '/products');

const pageSchema = ({ title, description, image }: PageSeo) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${url}#webpage`,
  url,
  name: title,
  description,
  inLanguage: 'en-US',
  isPartOf: { '@id': `${siteConfig.url}/#website` },
  about: { '@id': `${siteConfig.url}/#organization` },
  publisher: { '@id': `${siteConfig.url}/#organization` },
  mainEntity: { '@id': `${url}#products` },
  hasPart: { '@id': `${url}#faq` },
  primaryImageOfPage: imageSchema(image),
  dateModified: '2026-11-02',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Products', item: url },
    ],
  },
});

/** Described as services the organisation provides — no prices, ratings or availability claims. */
const productSchemaDetails: Record<
  Product['id'],
  { alternateName: string; serviceType: string; audienceType: string }
> = {
  'ai-receptionist': {
    alternateName: 'AI receptionist for small business',
    serviceType: 'AI receptionist and voice AI',
    audienceType:
      'Dental clinics, medical clinics, salons, real estate, law firms, consulting, home services, professional services',
  },
  'whatsapp-order-agent': {
    alternateName: 'WhatsApp ordering agent for restaurants',
    serviceType: 'WhatsApp ordering for restaurants',
    audienceType:
      'Restaurants, cafés, cloud kitchens, takeaways, bakeries, catering',
  },
  'customer-support-agent': {
    alternateName: 'AI customer support agent',
    serviceType: 'AI customer support agent',
    audienceType:
      'E-commerce, SaaS, education, logistics, professional services, travel',
  },
};

const offeringsSchema = (products: Product[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${url}#products`,
  name: 'AI products and custom AI agents by BSi Innovation',
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  numberOfItems: products.length + 1,
  itemListElement: [
    ...products.map((p, i) => {
      const detail = productSchemaDetails[p.id];
      return {
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          '@id': `${url}#${p.id}-service`,
          name: p.name,
          alternateName: detail.alternateName,
          serviceType: detail.serviceType,
          category: p.category,
          description: p.copy,
          url: `${url}#${p.id}`,
          provider: { '@id': `${siteConfig.url}/#organization` },
          areaServed: 'Worldwide',
          availableChannel: p.channels.map((name) => ({
            '@type': 'ServiceChannel',
            name,
          })),
          audience: {
            '@type': 'BusinessAudience',
            audienceType: detail.audienceType,
          },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'What it does',
            itemListElement: p.capabilities.map((capability) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: capability.label },
            })),
          },
        },
      };
    }),
    {
      '@type': 'ListItem',
      position: products.length + 1,
      item: {
        '@type': 'Service',
        '@id': `${url}#custom-ai-service`,
        name: 'Custom AI Agents',
        alternateName: 'Custom AI agent development',
        serviceType: 'Custom AI agent development and automation',
        description:
          "Every business works differently. That's why our custom AI agent development starts with how your team works, the tools you already use and the problems you want solved.",
        url: `${url}#custom-ai`,
        provider: { '@id': `${siteConfig.url}/#organization` },
        areaServed: 'Worldwide',
        audience: {
          '@type': 'BusinessAudience',
          audienceType:
            'Healthcare, restaurants, real estate, e-commerce, education, professional services, legal, financial services, travel, home services, logistics, recruitment, agencies, SaaS, manufacturing, automotive, fitness, beauty, insurance',
        },
      },
    },
  ],
});

/**
 * Products & AI Solutions: HERO → WHAT WE OFFER + PRODUCT INDEX → THREE PRODUCTS →
 * CUSTOM AI → INDUSTRY EXPLORER → AGENT BUILDER → PROCESS & INTEGRATIONS → WHY BSi → FAQ → CTA
 */
export default async function ProductsPage() {
  const [seo, faq, products] = await Promise.all([
    getContent('seo.products'),
    getContent('faqs.products'),
    getContent('products.products'),
  ]);
  return (
    <PageContent scope="products">
      <JsonLd schema={pageSchema(seo)} />
      <JsonLd schema={offeringsSchema(products)} />
      <JsonLd schema={faqSchema(url, faq.items)} />
      <ProductsHero />
      <ProductCatalog />
      <AgentBuilder />
      <ProcessIntegrations />
      <WhyBsi />
      <ServicesFAQ
        section="faqs.products"
        fallback={faqs.products}
        index="08"
      />
      <ProductsCTA />
    </PageContent>
  );
}
