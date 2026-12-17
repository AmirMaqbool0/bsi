import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import type { PageSeo } from '@/content/seo';
import { imageSchema, pageMetadata } from '@/lib/content/pageMetadata';
import { getContent } from '@/lib/content/siteContent.server';
import { PageContent } from '@/components/common/PageContent';
import { faqs } from '@/content/faqs';
import { JsonLd } from '@/components/common/JsonLd';
import { faqSchema, servicesSchema } from '@/lib/schema';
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

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata('seo.home', '/');

const homePageSchema = ({ title, description, image }: PageSeo) => ({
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
  primaryImageOfPage: imageSchema(image),
  mainEntity: { '@id': `${siteConfig.url}/#faq` },
});

/**
 * The homepage is one continuous story:
 * THE IDEA → THE SYSTEM → THE EXPERIENCE → THE INTELLIGENCE → THE GROWTH → THE PROOF → THE NEXT MOVE
 */
export default async function HomePage() {
  const [seo, faq, services] = await Promise.all([
    getContent('seo.home'),
    getContent('faqs.home'),
    getContent('services.services'),
  ]);
  return (
    <PageContent scope="home">
      <JsonLd schema={servicesSchema(services)} />
      <JsonLd schema={homePageSchema(seo)} />
      <JsonLd schema={faqSchema(siteConfig.url + '/', faq.items)} />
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
      <ServicesFAQ section="faqs.home" fallback={faqs.home} index="015" />
      {/* ACT 07 — The next move */}
      <CTA />
      <Contact />
    </PageContent>
  );
}
