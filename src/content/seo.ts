/** Title, description and share image of each main page, as Google and social apps see them. */
export interface PageSeo {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const seo = {
  home: {
    title: 'Web & App Development Company + AI Agents | BSi Innovation',
    description:
      'BSi Innovation is a web and app development company and digital agency. We build software, mobile apps and AI agents, then grow them with SEO. Get a quote.',
    image: '/og.jpg',
    imageAlt: 'BSi Innovation — Turning Ideas Into Innovation',
  },
  services: {
    title: 'Custom Web & App Development Services | BSi Innovation',
    description:
      'Custom web and app development services, plus AI agents, SEO, digital marketing, UI/UX and branding. One team plans, builds and grows it. Get a free quote.',
    image: '/og.jpg',
    imageAlt: 'BSi Innovation — Custom Web & App Development Services',
  },
  products: {
    title: 'AI Receptionist & AI Agents for Business | BSi Innovation',
    description:
      'Our AI receptionist, WhatsApp order agent and AI support agent work 24/7. We also build custom AI agents around how your business works. Request a demo.',
    image: '/og.jpg',
    imageAlt: 'BSi Innovation — AI Receptionist & AI Agents for Business',
  },
  about: {
    title: 'About BSi Innovation | Software Company & Digital Agency',
    description:
      'BSi Innovation is a software company and digital agency based in Pakistan, building websites, apps and AI agents for businesses in the US and worldwide.',
    image: '/og.jpg',
    imageAlt: 'BSi Innovation — Turning Ideas Into Innovation',
  },
  blog: {
    title: 'Blog | BSi Innovation — AI, Digital Products, Design & Growth',
    description:
      'Practical articles from BSi Innovation on AI agents, web development, SEO, design and building digital systems that grow with your business.',
    image: '/og.jpg',
    imageAlt: 'BSi Innovation',
  },
  'start-project': {
    title: 'Start a Project | BSi Innovation',
    description:
      'Tell BSi Innovation about your idea — websites, apps, AI agents, automation, branding and growth. A short guided inquiry so we can understand your goals and the best next step.',
    image: '/og.jpg',
    imageAlt: 'BSi Innovation — Turning Ideas Into Innovation',
  },
} satisfies Record<string, PageSeo>;

export type SeoPage = keyof typeof seo;
