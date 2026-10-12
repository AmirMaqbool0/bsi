import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { servicesSchema } from '@/lib/schema';
import { servicesFaq } from '@/content/servicesPage';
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

const title = 'Services | BSi Innovation — Web, AI, Apps & Digital Growth';
const description =
  'Web development, mobile apps, AI agents and automation, digital marketing, SEO, UI/UX, branding and SaaS & e-commerce — brought together by BSi Innovation as one connected digital system.';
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
      { '@type': 'ListItem', position: 2, name: 'Services', item: url },
    ],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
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
      <JsonLd schema={servicesSchema} />
      <JsonLd schema={faqSchema} />
      <ServicesHero />
      <ServicesIntro />
      <ServiceCatalog />
      <NeedsSelector />
      <EcosystemFlow />
      <DeliveryProcess />
      <ProjectProof />
      <ServicesFAQ />
      <ServicesCTA />
    </>
  );
}
