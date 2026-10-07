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
      'High-performance websites and web applications engineered around how your business actually operates — fast, secure and built to scale.',
    outcomes: [
      'Faster load, higher conversion',
      'Content your team controls',
      'Architecture that scales',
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
      'Native-quality mobile products with clear product logic — from prototype to App Store launch and every release after.',
    outcomes: [
      'One codebase, two platforms',
      'Offline-ready experiences',
      'Analytics from day one',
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
    kicker: 'Intelligence, put to work',
    description:
      'AI agents and automated workflows that answer, qualify, book and act — connected to the systems your business already runs on.',
    outcomes: [
      '24/7 response coverage',
      'Fewer manual handoffs',
      'Human control where it matters',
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
    kicker: 'Acquisition & performance',
    description:
      'Campaign infrastructure that connects awareness, acquisition, conversion and measurement into one accountable growth engine.',
    outcomes: [
      'Clear attribution',
      'Lower cost per lead',
      'Campaigns that compound',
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
    kicker: 'Search visibility',
    description:
      'Technical, content and local SEO built into architecture from the first line — so the right customers find you first.',
    outcomes: [
      'Durable organic traffic',
      'Technical health',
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
      'Research-led journeys and high-fidelity interfaces that make complex products feel effortless — and turn visitors into users.',
    outcomes: [
      'Clarity at every step',
      'Design systems that scale',
      'Validated before built',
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
    kicker: 'Identity systems',
    description:
      'Identity systems that make a serious offering look the part — logo, typography, colour, voice and every asset that carries them.',
    outcomes: [
      'Instant recognition',
      'Consistency everywhere',
      'Premium perception',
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
      'Subscription platforms and commerce systems — from MVP validation to billing, dashboards and operations at scale.',
    outcomes: [
      'Launch-ready MVPs',
      'Recurring revenue rails',
      'Operational dashboards',
    ],
    capabilities: [
      'SaaS platforms',
      'Stripe & billing',
      'E-commerce',
      'Admin & analytics',
    ],
  },
];
