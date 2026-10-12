import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { ProjectInquiry } from '@/components/inquiry/ProjectInquiry';

const title = 'Start a Project | BSi Innovation';
const description =
  'Tell BSi Innovation about your idea — websites, apps, AI agents, automation, branding and growth. A short guided inquiry so we can understand your goals and the best next step.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/start-project' },
  openGraph: {
    type: 'website',
    url: `${siteConfig.url}/start-project`,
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

/** The canonical project inquiry. Every project CTA on the site links here. */
export default function StartProjectPage() {
  return <ProjectInquiry />;
}
