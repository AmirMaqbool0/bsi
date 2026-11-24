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
  title: 'Web & App Development Company + AI Agents | BSi Innovation',
  description:
    'BSi Innovation is a web and app development company and digital agency. We build websites, mobile apps, custom software and AI agents, then help them grow with SEO and digital marketing.',
  keywords: [
    'web and app development company',
    'software development company',
    'website development',
    'web application development',
    'mobile app development',
    'custom software development',
    'AI agents',
    'AI automation',
    'digital marketing',
    'SEO',
    'UI/UX design',
    'brand identity',
    'SaaS development',
    'e-commerce development',
    'AI search optimization',
  ],
  contact: {
    email: 'info@bsinnovation.com',
    phone: '+92-68-5877166' as string, // landline — calls
    whatsapp: '+971 55 406 5212' as string, // UAE mobile — calls + WhatsApp
    location: 'Punjab, Pakistan' as string,
  },
  /**
   * Google Business Profile (BS Innovation). Linked from the footer and listed in
   * the Organization schema (sameAs/hasMap) so Google ties the site to the listing.
   * Keep name, phone and address on the site identical to the GBP listing.
   */
  googleBusiness: {
    url: 'https://share.google/wyia5CUNebkO4mGgA',
    mapsUrl: 'https://www.google.com/maps?kgmid=/g/11p2twbdv9',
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
