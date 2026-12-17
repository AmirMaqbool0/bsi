import type { Metadata, Viewport } from 'next';
import './globals.css';
import { fontSans, fontMono } from '@/lib/fonts';
import { siteConfig } from '@/config/site';
import { organizationSchema, websiteSchema } from '@/lib/schema';
import { ContentPreview } from '@/components/common/ContentProvider';
import { PageContent } from '@/components/common/PageContent';
import { getContent } from '@/lib/content/siteContent.server';
import { JsonLd } from '@/components/common/JsonLd';
import { SkipLink } from '@/components/common/SkipLink';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Loader } from '@/components/layout/Loader';
import { ScrollChrome } from '@/components/layout/ScrollChrome';
import { CustomCursor } from '@/components/ui/CustomCursor';

/** Pages are cached, refreshed when /admin saves, and at least every 5 minutes. */
export const revalidate = 300;

export const viewport: Viewport = {
  themeColor: '#020812',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/brand/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/brand/apple-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: 'en_US',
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
    title: siteConfig.title,
    description: siteConfig.description,
    images: ['/og.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  verification: {
    google: 'kYx0yN6ELZBifxQjiVhMx7aGrVE8xN4W7rdo2-l9MUw',
    other: {
      'msvalidate.01': '47C245EF6D7E9B17074197D55584F33B',
    },
  },
  formatDetection: { telephone: false },
};

/**
 * Runs before first paint. Marks the document for the intro sequence only when JS is on and
 * motion is allowed, on a fresh page load. A failsafe guarantees content is never hidden.
 */
const introScript = `(function(){try{var d=document.documentElement;d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&location.pathname==='/'&&!location.hash){d.classList.add('intro-pending');setTimeout(function(){d.classList.remove('intro-pending')},4000)}}catch(e){}if(typeof window!=='undefined'){window.addEventListener('unhandledrejection',function(e){if(e&&e.reason&&(e.reason.name==='InvalidStateError'||(typeof e.reason.message==='string'&&(e.reason.message.indexOf('Transition was aborted')!==-1||e.reason.message.indexOf('message channel closed')!==-1||e.reason.message.indexOf('listener indicated an asynchronous response')!==-1)))){e.preventDefault();}});}})();`;

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const site = await getContent('site.details');
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta
          name="google-site-verification"
          content="kYx0yN6ELZBifxQjiVhMx7aGrVE8xN4W7rdo2-l9MUw"
        />
        <meta name="msvalidate.01" content="47C245EF6D7E9B17074197D55584F33B" />
        <link
          rel="alternate"
          type="text/markdown"
          title="LLMs.txt"
          href="/llms.txt"
        />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <JsonLd schema={organizationSchema(site)} />
        <JsonLd schema={websiteSchema} />
        <PageContent scope="every">
          <ContentPreview>
            <SiteChrome
              before={
                <>
                  <SkipLink />
                  <Loader />
                  <Navbar />
                </>
              }
              after={
                <>
                  <Footer />
                  <ScrollChrome />
                  <CustomCursor />
                </>
              }
            >
              {children}
            </SiteChrome>
          </ContentPreview>
        </PageContent>
      </body>
    </html>
  );
}
