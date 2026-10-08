import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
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
import { AboutCTA } from '@/components/about/AboutCTA';

const title = 'About BSi Innovation | Technology, AI & Digital Solutions';
const description =
  'Meet BSi Innovation — a technology and digital solutions company that turns ambitious ideas into websites, apps, AI agents, automation, brands and growth systems built as one connected system.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'website',
    url: `${siteConfig.url}/about`,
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
  '@id': `${siteConfig.url}/about#page`,
  url: `${siteConfig.url}/about`,
  name: title,
  description,
  isPartOf: { '@id': `${siteConfig.url}/#website` },
  about: { '@id': `${siteConfig.url}/#organization` },
  mainEntity: { '@id': `${siteConfig.url}/#organization` },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'About',
        item: `${siteConfig.url}/about`,
      },
    ],
  },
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
      <AboutCTA />
    </>
  );
}
