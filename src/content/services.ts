export type ServiceVisualKey =
  'web' | 'mobile' | 'ai' | 'marketing' | 'seo' | 'design' | 'brand' | 'saas';

export interface Service {
  id: ServiceVisualKey;
  number: string;
  title: string;
  kicker: string;
  description: string;
  outcomes: string[];
  capabilities: string[];
}

export const services: Service[] = [
  {
    id: 'web',
    number: '01',
    title: 'Web Development',
    kicker: 'Websites & web applications',
    description:
      'Fast, secure websites and web apps built around how your business really works. Easy to update, quick to load and ready to grow.',
    outcomes: [
      'Pages that load fast and sell',
      'Easy for your team to update',
      'Built to grow, not to rebuild',
    ],
    capabilities: [
      'Next.js & React',
      'Headless CMS',
      'Web apps & portals',
      'Performance engineering',
    ],
  },
  {
    id: 'mobile',
    number: '02',
    title: 'Mobile Apps',
    kicker: 'iOS · Android · Cross-platform',
    description:
      'iPhone and Android apps that feel smooth and simple, from first idea to App Store launch and every update after.',
    outcomes: [
      'One app for iPhone and Android',
      'Works even on weak internet',
      'Usage data from day one',
    ],
    capabilities: [
      'React Native',
      'Product strategy',
      'API & backend',
      'Store launch',
    ],
  },
  {
    id: 'ai',
    number: '03',
    title: 'AI Agents & Automation',
    kicker: 'AI that does the busy work',
    description:
      'AI agents that answer customers, qualify leads and book meetings 24/7, inside the tools you already use like your CRM and WhatsApp.',
    outcomes: [
      'Answers 24/7, in seconds',
      'Less copy-paste admin',
      'Your team stays in charge',
    ],
    capabilities: [
      'AI receptionists',
      'Lead qualification',
      'Workflow automation',
      'LLM integrations',
    ],
  },
  {
    id: 'marketing',
    number: '04',
    title: 'Digital Marketing',
    kicker: 'Ads, social & performance',
    description:
      'Google, Meta and LinkedIn ads that track every dollar. We find what brings in customers and spend your budget there.',
    outcomes: [
      'See what every ad earns',
      'Lower cost per lead',
      'Better results each month',
    ],
    capabilities: [
      'Paid media',
      'Content & social',
      'Conversion funnels',
      'Analytics',
    ],
  },
  {
    id: 'seo',
    number: '05',
    title: 'SEO',
    kicker: 'Google & AI search',
    description:
      'Technical, content and local SEO that helps the right customers find you on Google and in AI answers like ChatGPT.',
    outcomes: [
      'Traffic that keeps coming',
      'A fast, healthy site',
      'Content that ranks',
    ],
    capabilities: [
      'Technical SEO',
      'Content strategy',
      'Local SEO',
      'Schema & Core Web Vitals',
    ],
  },
  {
    id: 'design',
    number: '06',
    title: 'UI/UX & Product Design',
    kicker: 'Experience design',
    description:
      'Screens people understand in seconds. We research and test every design before we build it, so your product feels easy.',
    outcomes: [
      'Clear at every step',
      'Design systems that scale',
      'Tested before we build',
    ],
    capabilities: [
      'UX research',
      'Interface design',
      'Prototyping',
      'Design systems',
    ],
  },
  {
    id: 'brand',
    number: '07',
    title: 'Branding & Creative',
    kicker: 'Logo, brand & voice',
    description:
      'A brand that makes your business look as good as it really is. Logo, colors, fonts, voice and every asset that carries them.',
    outcomes: [
      'Easy to remember',
      'Looks the same everywhere',
      'Trusted at first look',
    ],
    capabilities: [
      'Logo & identity',
      'Brand guidelines',
      'Packaging',
      'Social & campaign assets',
    ],
  },
  {
    id: 'saas',
    number: '08',
    title: 'SaaS & E-commerce',
    kicker: 'Platforms & commerce',
    description:
      'SaaS platforms and online stores, from your first MVP to Stripe billing, dashboards and growth at scale.',
    outcomes: [
      'Launch an MVP fast',
      'Subscriptions and payments',
      'Clear live dashboards',
    ],
    capabilities: [
      'SaaS platforms',
      'Stripe & billing',
      'E-commerce',
      'Admin & analytics',
    ],
  },
];
