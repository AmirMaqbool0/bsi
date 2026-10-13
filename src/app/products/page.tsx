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

const title = 'AI Products & Custom AI Agents | BSi Innovation';
const description =
  'Explore the BSi AI Receptionist, WhatsApp Order Agent and AI Customer Support Agent — plus custom AI agents and automation designed around businesses across industries.';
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
        alt: 'BSi Innovation — Turning Ideas Into Innovation',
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
  '@type': 'WebPage',
  '@id': `${url}#page`,
  url,
  name: title,
  description,
  isPartOf: { '@id': `${siteConfig.url}/#website` },
  about: { '@id': `${siteConfig.url}/#organization` },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Products', item: url },
    ],
  },
};

/** Described as services the organisation provides — no prices, ratings or availability claims. */
const offeringsSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `${siteConfig.name} AI products`,
  itemListElement: [
    ...products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: p.name,
        serviceType: p.category,
        description: p.copy,
        url: `${url}#${p.id}`,
        provider: { '@id': `${siteConfig.url}/#organization` },
      },
    })),
    {
      '@type': 'ListItem',
      position: products.length + 1,
      item: {
        '@type': 'Service',
        name: 'Custom AI agents and automation',
        serviceType: 'Custom AI development',
        url: `${url}#custom-ai`,
        provider: { '@id': `${siteConfig.url}/#organization` },
      },
    },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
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
      <ServicesFAQ items={productsFaq} index="08" />
      <ProductsCTA />
    </>
  );
}
