import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { aboutFaq } from '@/content/about';
import { JsonLd } from '@/components/common/JsonLd';
import { AboutHero } from '@/components/about/AboutHero';
import { AboutIntro } from '@/components/about/AboutIntro';
import { CoreIdea } from '@/components/about/CoreIdea';
import { StorySection } from '@/components/about/StorySection';
import { WhyWeExist } from '@/components/about/WhyWeExist';
import { EcosystemSection } from '@/components/about/EcosystemSection';
import { SilosSection } from '@/components/about/SilosSection';
import { PhilosophySection } from '@/components/about/PhilosophySection';
import { BuildSection } from '@/components/about/BuildSection';
import { AIPurpose } from '@/components/about/AIPurpose';
import { ThinkingStatement } from '@/components/about/ThinkingStatement';
import { ProcessJourney } from '@/components/about/ProcessJourney';
import { PeopleSection } from '@/components/about/PeopleSection';
import { ProofSection } from '@/components/about/ProofSection';
import { WhyBSi } from '@/components/about/WhyBSi';
import { Campaign } from '@/components/about/Campaign';
import { VisionSection } from '@/components/about/VisionSection';
import { ServicesFAQ } from '@/components/services/ServicesFAQ';
import { AboutCTA } from '@/components/about/AboutCTA';

const title = 'About BSi Innovation | Software Company & Digital Agency';
const description =
  'BSi Innovation is a software company and digital agency based in Pakistan, building websites, apps and AI agents for businesses in the US and worldwide.';
const url = `${siteConfig.url}/about`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/about' },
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

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${url}#webpage`,
  url,
  name: title,
  description,
  inLanguage: 'en-US',
  isPartOf: { '@id': `${siteConfig.url}/#website` },
  about: { '@id': `${siteConfig.url}/#organization` },
  publisher: { '@id': `${siteConfig.url}/#organization` },
  mainEntity: { '@id': `${siteConfig.url}/#organization` },
  hasPart: { '@id': `${url}#faq` },
  mentions: [
    {
      '@type': 'Organization',
      name: 'Merqury Shipping',
      url: 'https://merquryshipping.com/',
    },
    {
      '@type': 'Organization',
      name: '4 Aces Consultancy',
      url: 'https://4acesconsultancy.com/',
    },
  ],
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
      {
        '@type': 'ListItem',
        position: 2,
        name: 'About',
        item: url,
      },
    ],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  isPartOf: { '@id': `${url}#webpage` },
  mainEntity: aboutFaq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

/**
 * The About page — the deeper story, told in the Home page's design language:
 * INTRODUCTION → WHO WE ARE → THE CORE IDEA → STORY → WHY → ECOSYSTEM → HOW WE THINK →
 * WHAT WE BUILD → AI → PROCESS → PEOPLE → PROOF → WHY BSi → WHAT'S NEXT → NEXT IDEA
 */
export default function AboutPage() {
  return (
    <>
      <JsonLd schema={aboutSchema} />
      <JsonLd schema={faqSchema} />
      <AboutHero />
      <AboutIntro />
      <CoreIdea />
      <StorySection />
      <WhyWeExist />
      <EcosystemSection />
      <SilosSection />
      <PhilosophySection />
      <BuildSection />
      <AIPurpose />
      <ThinkingStatement />
      <ProcessJourney />
      <PeopleSection />
      <ProofSection />
      <WhyBSi />
      <Campaign />
      <VisionSection />
      <ServicesFAQ items={aboutFaq} index="15" eyebrow="FAQ" />
      <AboutCTA />
    </>
  );
}
