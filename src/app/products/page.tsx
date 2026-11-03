import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { products, productsFaq } from '@/content/products';
import { JsonLd } from '@/components/common/JsonLd';
import { ProductsHero } from '@/components/products/ProductsHero';
import { ProductCatalog } from '@/components/products/ProductCatalog';
import { AgentBuilder } from '@/components/products/AgentBuilder';
import { ProcessIntegrations } from '@/components/products/ProcessIntegrations';
import { WhyBsi } from '@/components/products/WhyBsi';
import { ServicesFAQ } from '@/components/services/ServicesFAQ';
import { ProductsCTA } from '@/components/products/ProductsCTA';

const title = 'AI Receptionist & AI Agents for Business | BSi Innovation';
const description =
  'Our AI receptionist, WhatsApp order agent and AI support agent work 24/7. We also build custom AI agents around how your business works. Request a demo.';
const url = `${siteConfig.url}/products`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/products' },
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
        alt: 'BSi Innovation — AI Receptionist & AI Agents for Business',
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
  inLanguage: 'en-US',
  isPartOf: { '@id': `${siteConfig.url}/#website` },
  about: { '@id': `${siteConfig.url}/#organization` },
  publisher: { '@id': `${siteConfig.url}/#organization` },
  mainEntity: { '@id': `${url}#products` },
  hasPart: { '@id': `${url}#faq` },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: `${siteConfig.url}/og.jpg`,
    width: 1200,
    height: 630,
  },
  dateModified: '2026-11-02',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Products', item: url },
    ],
  },
};

/** Described as services the organisation provides — no prices, ratings or availability claims. */
const productSchemaDetails: Record<
  (typeof products)[number]['id'],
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

const offeringsSchema = {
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
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  isPartOf: { '@id': `${url}#webpage` },
  mainEntity: productsFaq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

/**
 * Products & AI Solutions: HERO → WHAT WE OFFER + PRODUCT INDEX → THREE PRODUCTS →
 * CUSTOM AI → INDUSTRY EXPLORER → AGENT BUILDER → PROCESS & INTEGRATIONS → WHY BSi → FAQ → CTA
 */
export default function ProductsPage() {
  return (
    <>
      <JsonLd schema={pageSchema} />
      <JsonLd schema={offeringsSchema} />
      <JsonLd schema={faqSchema} />
      <ProductsHero />
      <ProductCatalog />
      <AgentBuilder />
      <ProcessIntegrations />
      <WhyBsi />
      <ServicesFAQ
        items={productsFaq}
        index="08"
        eyebrow="FAQ"
        title="Frequently Asked Questions"
      />
      <ProductsCTA />
    </>
  );
}
