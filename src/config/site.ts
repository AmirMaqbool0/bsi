/**
 * Global company configuration.
 * Anything marked TODO is a placeholder — replace with verified company details before launch.
 * Empty strings are treated as "not set" and hidden from the UI.
 */
export const siteConfig = {
  name: 'BSi Innovation',
  shortName: 'BSi',
  tagline: 'Turning Ideas Into Innovation',
  url: 'https://bsinnovation.com',
  title: 'BSi Innovation | Digital Solutions, AI, Web & Growth',
  description:
    'BSi Innovation designs and engineers websites, web apps, mobile products, AI agents, automation, brands and growth systems for ambitious businesses — one partner from idea to digital advantage.',
  keywords: [
    'website development',
    'web application development',
    'mobile app development',
    'AI agents',
    'AI automation',
    'digital marketing',
    'SEO',
    'UI/UX design',
    'brand identity',
    'SaaS development',
    'e-commerce development',
  ],
  contact: {
    email: 'contact@bsinnovation.com', // TODO: confirm public inbox
    phone: '' as string, // TODO: e.g. '+1 000 000 0000'
    location: '' as string, // TODO: e.g. 'City, Country'
  },
  socials: [
    // TODO: add real profile URLs — entries with an empty url are hidden.
    { label: 'LinkedIn', url: '' as string },
    { label: 'Instagram', url: '' as string },
    { label: 'X', url: '' as string },
    { label: 'Behance', url: '' as string },
    { label: 'GitHub', url: '' as string },
  ],
  founded: '' as string, // TODO: e.g. '2019'
} as const;

export const navigation = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Solutions', href: '/#ai' },
  { label: 'About', href: '/#about' },
  { label: 'Insights', href: '/insights' },
] as const;

export const activeSocials = siteConfig.socials.filter((s) => s.url.length > 0);
