import type { Metadata } from 'next';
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
import { CTA } from '@/components/sections/CTA';
import { Contact } from '@/components/sections/Contact';

export const metadata: Metadata = {
  title: { absolute: 'BSi Innovation | Digital Solutions, AI, Web & Growth' },
  alternates: { canonical: '/' },
};

/**
 * The homepage is one continuous story:
 * THE IDEA → THE SYSTEM → THE EXPERIENCE → THE INTELLIGENCE → THE GROWTH → THE PROOF → THE NEXT MOVE
 */
export default function HomePage() {
  return (
    <>
      <JsonLd schema={servicesSchema} />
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
      {/* ACT 07 — The next move */}
      <CTA />
      <Contact />
    </>
  );
}
