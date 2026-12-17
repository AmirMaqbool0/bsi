import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import type { PageSeo } from '@/content/seo';
import { imageSchema, pageMetadata } from '@/lib/content/pageMetadata';
import { getContent } from '@/lib/content/siteContent.server';
import { PageContent } from '@/components/common/PageContent';
import { faqs } from '@/content/faqs';
import type { recentClients } from '@/content/about';
import { faqSchema } from '@/lib/schema';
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

const url = `${siteConfig.url}/about`;

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata('seo.about', '/about');

const aboutSchema = (
  { title, description, image }: PageSeo,
  clients: typeof recentClients
) => ({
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
  mentions: clients.map(({ name, url: website }) => ({
    '@type': 'Organization',
    name,
    ...(website && { url: website }),
  })),
  primaryImageOfPage: imageSchema(image),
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
});

/**
 * The About page — the deeper story, told in the Home page's design language:
 * INTRODUCTION → WHO WE ARE → THE CORE IDEA → STORY → WHY → ECOSYSTEM → HOW WE THINK →
 * WHAT WE BUILD → AI → PROCESS → PEOPLE → PROOF → WHY BSi → WHAT'S NEXT → NEXT IDEA
 */
export default async function AboutPage() {
  const [seo, faq, clients] = await Promise.all([
    getContent('seo.about'),
    getContent('faqs.about'),
    getContent('about.recentClients'),
  ]);
  return (
    <PageContent scope="about">
      <JsonLd schema={aboutSchema(seo, clients)} />
      <JsonLd schema={faqSchema(url, faq.items)} />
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
      <ServicesFAQ section="faqs.about" fallback={faqs.about} index="15" />
      <AboutCTA />
    </PageContent>
  );
}
