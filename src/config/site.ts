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
    email: 'info@bsinnovation.com',
    phone: '068 5877166' as string, // landline — calls
    whatsapp: '+971 56 842 8368' as string, // WhatsApp
    location: '' as string, // TODO: e.g. 'City, Country'
  },
  socials: [
    // TODO: add real profile URLs — entries with an empty url are hidden.
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/bsinnovation' },
    { label: 'Instagram', url: 'https://www.instagram.com/bs.innovation/' },
    {
      label: 'Facebook',
      url: 'https://www.facebook.com/officialbsinnovation/',
    },
    { label: 'X', url: '' as string },
    { label: 'Behance', url: '' as string },
    { label: 'GitHub', url: '' as string },
  ],
  founded: '' as string, // TODO: e.g. '2019'
} as const;

export const navigation = [
  { label: 'Services', href: '/services' },
  { label: 'Solutions', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
] as const;

/** tel: link for the landline (spaces/punctuation stripped). */
export const phoneHref = (n: string = siteConfig.contact.phone) =>
  `tel:${n.replace(/[^\d+]/g, '')}`;
/** wa.me chat link (international number, digits only). */
export const whatsappHref = (n: string = siteConfig.contact.whatsapp) =>
  `https://wa.me/${n.replace(/\D/g, '')}`;

export const activeSocials = siteConfig.socials.filter((s) => s.url.length > 0);
