import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { homeFaq } from '@/content/company';
import { JsonLd } from '@/components/common/JsonLd';
import { servicesSchema } from '@/lib/schema';
import { Hero } from '@/components/sections/Hero';
import { BrandStatement } from '@/components/sections/BrandStatement';
import { Services } from '@/components/sections/Services';
import { Ecosystem } from '@/components/sections/Ecosystem';
import { Work } from '@/components/sections/Work';
import { Technology } from '@/components/sections/Technology';
import { AISection } from '@/components/sections/AISection';
import { Industries } from '@/components/sections/Industries';
import { Process } from '@/components/sections/Process';
import { WhyUs } from '@/components/sections/WhyUs';
import { Impact } from '@/components/sections/Impact';
import { Testimonials } from '@/components/sections/Testimonials';
import { About } from '@/components/sections/About';
import { ServicesFAQ } from '@/components/services/ServicesFAQ';
import { CTA } from '@/components/sections/CTA';
import { Contact } from '@/components/sections/Contact';

const title = 'Web & App Development Company + AI Agents | BSi Innovation';
const description =
  'BSi Innovation is a web and app development company and digital agency. We build software, mobile apps and AI agents, then grow them with SEO. Get a quote.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteConfig.url,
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

const homePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${siteConfig.url}/#webpage`,
  url: siteConfig.url,
  name: title,
  description,
  inLanguage: 'en-US',
  isPartOf: { '@id': `${siteConfig.url}/#website` },
  about: { '@id': `${siteConfig.url}/#organization` },
  publisher: { '@id': `${siteConfig.url}/#organization` },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: `${siteConfig.url}/og.jpg`,
    width: 1200,
    height: 630,
  },
  mainEntity: { '@id': `${siteConfig.url}/#faq` },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${siteConfig.url}/#faq`,
  isPartOf: { '@id': `${siteConfig.url}/#webpage` },
  mainEntity: homeFaq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

/**
 * The homepage is one continuous story:
 * THE IDEA → THE SYSTEM → THE EXPERIENCE → THE INTELLIGENCE → THE GROWTH → THE PROOF → THE NEXT MOVE
 */
export default function HomePage() {
  return (
    <>
      <JsonLd schema={servicesSchema} />
      <JsonLd schema={homePageSchema} />
      <JsonLd schema={faqSchema} />
      {/* ACT 01 — The idea */}
      <Hero />
      <BrandStatement />
      {/* ACT 02 — The system */}
      <Services />
      <Ecosystem />
      {/* ACT 03 / 06 — The experience & proof */}
      <Work />
      <Technology />
      {/* ACT 04 — The intelligence */}
      <AISection />
      {/* ACT 05 — The growth */}
      <Industries />
      <Process />
      <WhyUs />
      {/* ACT 06 — The proof */}
      <Impact />
      <Testimonials />
      <About />
      <ServicesFAQ
        items={homeFaq}
        index="015"
        eyebrow="FAQ"
        title="Questions people ask us."
        intro="Short answers to what most clients ask before they start."
      />
      {/* ACT 07 — The next move */}
      <CTA />
      <Contact />
    </>
  );
}
