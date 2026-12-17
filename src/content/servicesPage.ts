/**
 * Services page content (structured for a future CMS).
 *
 * Honesty rules: capabilities describe what BSi offers; nothing here guarantees results,
 * rankings, timelines or prices. Numbers inside the demo visuals are illustrative and are
 * labelled as such in the UI. Service CTAs link to /start-project.
 */
import type { ServiceVisualKey } from './services';

export interface ServiceDetail {
  id: ServiceVisualKey;
  number: string;
  title: string;
  short: string;
  positioning: string;
  problem: string;
  solution: string;
  capabilities: string[];
  methods: string[];
  cta: string;
}

export const servicesHero = {
  eyebrow: 'Services — BSi Innovation',
  title: ['Custom Web & App', 'Development', 'Services'],
  copy: 'From custom websites and mobile apps to AI agents, SEO and branding, we bring the right services together to help your business win more customers.',
};

export const servicesIntro = {
  statement: ['More than individual services.', 'A connected digital system.'],
  copy: [
    'A website, an app, an AI agent and an ad campaign each fix part of a problem. The real gains come when they are built to work together, sharing data, design and goals.',
    "That's how we work: one team learns your business first, then brings in only the web, app, AI or marketing services you need.",
  ],
  pillars: ['Strategy', 'Design', 'Engineering', 'AI', 'Growth'],
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: 'web',
    number: '01',
    title: 'Custom Website Development',
    short: 'Custom Website Development',
    positioning: 'Fast websites and web apps that win customers.',
    problem:
      "Slow, hard-to-update websites lose visitors, rank poorly on Google and can't keep up with how your business really works.",
    solution:
      'We offer custom website development services built around your users and daily work: fast, accessible, easy to update and ready to grow.',
    capabilities: [
      'Business & company websites',
      'Landing pages',
      'Custom web applications',
      'Customer portals',
      'Admin dashboards',
      'API integrations',
      'E-commerce websites',
      'Speed optimization',
      'Mobile-friendly design',
      'Technical SEO setup',
    ],
    methods: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Headless CMS'],
    cta: 'Build Your Website',
  },
  {
    id: 'mobile',
    number: '02',
    title: 'Custom Mobile App Development',
    short: 'Custom Mobile App Development',
    positioning:
      'Smooth iPhone and Android apps people enjoy using every single day.',
    problem:
      'Customers want to book, buy and manage things from their phone, and a clumsy app is deleted within days.',
    solution:
      'We plan, design and build custom mobile apps with clear logic, connected to your systems and ready for the App Store and Google Play.',
    capabilities: [
      'iOS & Android apps',
      'Cross-platform apps',
      'Customer apps',
      'Internal business apps',
      'Booking & ordering apps',
      'Mobile dashboards',
      'Secure login',
      'Push notifications',
      'API integration',
      'App maintenance',
    ],
    methods: [
      'React Native',
      'Firebase',
      'REST & GraphQL APIs',
      'App Store & Play release',
    ],
    cta: 'Build Your App',
  },
  {
    id: 'ai',
    number: '03',
    title: 'AI Agents & Business Automation',
    short: 'AI Agents & Business Automation',
    positioning: 'Smart AI that does real work for your business.',
    problem:
      'Teams lose hours to repeat messages, bookings, data entry and hand-offs, while new leads wait for a reply.',
    solution:
      'We build AI agents and automated workflows that do useful work inside your real tools, like your CRM, calendar, inbox and WhatsApp, with your team in control.',
    capabilities: [
      'AI customer support agents',
      'AI receptionists',
      'AI sales assistants',
      'Lead qualification',
      'Appointment booking',
      'Workflow automation',
      'Document processing',
      'CRM integrations',
      'WhatsApp & chat integrations',
      'Data extraction & routing',
    ],
    methods: [
      'OpenAI',
      'Python',
      'Webhooks & APIs',
      'Human-in-the-loop review',
    ],
    cta: 'Explore AI Solutions',
  },
  {
    id: 'marketing',
    number: '04',
    title: 'Digital Marketing Services',
    short: 'Digital Marketing Services',
    positioning: 'Turn attention into real customers.',
    problem:
      "Ads and social posts that aren't tied to a clear funnel bring noise and clicks, not customers who are ready to buy.",
    solution:
      'Our social media marketing services and paid ads connect strategy, creative, landing pages and tracking, so every step is measured and improved.',
    capabilities: [
      'Digital marketing strategy',
      'Social media marketing',
      'Content planning',
      'Google & Meta ads management',
      'Ad creative',
      'Landing page strategy',
      'Conversion optimization',
      'Sales funnels',
      'Campaign analytics',
      'Monthly reporting',
    ],
    methods: [
      'Audience research',
      'A/B testing',
      'Analytics & tracking',
      'Reporting dashboards',
    ],
    cta: 'Plan Your Growth',
  },
  {
    id: 'seo',
    number: '05',
    title: 'Small Business SEO Services',
    short: 'Small Business SEO Services',
    positioning: 'Get found on Google and AI search, where buyers look.',
    problem:
      'If a site is slow, messy or answers the wrong questions, Google struggles to understand it, and your customers simply never find it.',
    solution:
      'We fix technical health, structure and content around what people really search. SEO is a long-term process we measure and improve, never a guaranteed ranking.',
    capabilities: [
      'Technical SEO',
      'On-page SEO',
      'Keyword research',
      'Search intent analysis',
      'Local & e-commerce SEO',
      'Internal linking',
      'Meta tags',
      'Schema markup',
      'Speed & crawlability',
      'Monthly SEO reports',
    ],
    methods: ['Site audits', 'Core Web Vitals', 'Schema.org', 'Search Console'],
    cta: 'Improve Your Visibility',
  },
  {
    id: 'design',
    number: '06',
    title: 'UI/UX & Product Design Services',
    short: 'UI/UX & Product Design Services',
    positioning: 'Make complex products feel easy to use.',
    problem:
      'Products designed one feature at a time get confusing. Users get lost, and every new screen makes it worse.',
    solution:
      'We turn your ideas into clear user flows, simple screens and reusable design systems, tested early and handed over ready for the developers.',
    capabilities: [
      'UX research',
      'Information architecture',
      'User flows',
      'Wireframes',
      'Interface design',
      'Design systems',
      'Clickable prototypes',
      'Dashboard design',
      'Responsive design',
      'Developer handoff',
    ],
    methods: [
      'Figma',
      'Design tokens',
      'Interactive prototypes',
      'Usability reviews',
    ],
    cta: 'Design Your Product',
  },
  {
    id: 'brand',
    number: '07',
    title: 'Branding & Brand Identity Design',
    short: 'Branding & Brand Identity Design',
    positioning: 'Give your business a look people remember and trust.',
    problem:
      'An inconsistent look across website, social and sales material makes a serious business feel smaller than it is.',
    solution:
      'We build full brand identity systems, not just a logo, and use them the same way across every digital and marketing touchpoint.',
    capabilities: [
      'Brand identity',
      'Logo design',
      'Typography',
      'Color palettes',
      'Brand guidelines',
      'Social media design',
      'Marketing materials',
      'Campaign visuals',
      'Digital brand kits',
      'Presentation design',
    ],
    methods: [
      'Brand workshops',
      'Identity systems',
      'Guidelines',
      'Asset libraries',
    ],
    cta: 'Build Your Brand',
  },
  {
    id: 'saas',
    number: '08',
    title: 'SaaS & E-commerce Development',
    short: 'SaaS & E-commerce Development',
    positioning:
      'Software platforms and online stores built to serve and scale.',
    problem:
      'Off-the-shelf tools stop fitting as you grow, and soon spreadsheets are running the whole business.',
    solution:
      'We build SaaS platforms and e-commerce websites around your real needs: user accounts, billing, product catalogs, orders and the dashboards that run them.',
    capabilities: [
      'SaaS applications',
      'Subscription platforms',
      'Customer dashboards',
      'Admin panels',
      'E-commerce websites',
      'Shopify & custom stores',
      'Carts & checkout',
      'Payment integrations',
      'Order management',
      'User login & roles',
    ],
    methods: ['Stripe', 'MongoDB', 'AWS', 'Role-based access'],
    cta: 'Build Your Platform',
  },
];

/** Rule-based starting points (no AI involved — a transparent mapping). */
export const objectives: {
  label: string;
  primary: ServiceVisualKey[];
  supporting: string[];
}[] = [
  {
    label: 'Launch a new digital product',
    primary: ['design', 'web', 'mobile'],
    supporting: ['SaaS & E-commerce for subscriptions or sales'],
  },
  {
    label: 'Improve an existing website',
    primary: ['web'],
    supporting: ['UI/UX & Product Design', 'SEO for technical health'],
  },
  {
    label: 'Build a mobile application',
    primary: ['mobile'],
    supporting: ['UI/UX & Product Design', 'API integrations'],
  },
  {
    label: 'Automate repetitive work',
    primary: ['ai'],
    supporting: ['Web Development for dashboards', 'API integrations'],
  },
  {
    label: 'Add AI to daily operations',
    primary: ['ai'],
    supporting: ['UI/UX & Product Design for the interface', 'Web Development'],
  },
  {
    label: 'Generate more qualified leads',
    primary: ['marketing', 'seo'],
    supporting: ['Web Development for landing pages', 'AI lead qualification'],
  },
  {
    label: 'Improve search visibility',
    primary: ['seo'],
    supporting: [
      'Web Development for technical improvements',
      'Content planning',
    ],
  },
  {
    label: 'Create a new brand identity',
    primary: ['brand'],
    supporting: [
      'Web Development to launch it',
      'Digital Marketing to promote it',
    ],
  },
  {
    label: 'Build an online store',
    primary: ['saas', 'web'],
    supporting: ['Digital Marketing', 'SEO'],
  },
  {
    label: 'Develop a SaaS platform',
    primary: ['saas', 'design'],
    supporting: ['AI & automation features', 'Mobile companion app'],
  },
];

export const ecosystemStages = [
  {
    id: 'objective',
    label: 'Business objective',
    text: 'What must change for the business?',
  },
  {
    id: 'strategy',
    label: 'Strategy',
    text: 'Scope, priorities and the right mix of capabilities.',
  },
  { id: 'design', label: 'Design', text: 'Experience, interface and brand.' },
  {
    id: 'development',
    label: 'Development',
    text: 'Websites, apps and platforms.',
  },
  {
    id: 'ai',
    label: 'AI & automation',
    text: 'Agents and workflows where they add value.',
  },
  { id: 'growth', label: 'Marketing & SEO', text: 'Reach the right audience.' },
  {
    id: 'measure',
    label: 'Measure & improve',
    text: 'Learn from data and refine.',
  },
];

/** Example engagement shapes — showing that not every project needs every capability. */
export const ecosystemExamples = [
  {
    label: 'New SaaS product',
    stages: ['objective', 'strategy', 'design', 'development', 'measure'],
  },
  {
    label: 'Automation roll-out',
    stages: ['objective', 'strategy', 'ai', 'development', 'measure'],
  },
  {
    label: 'Local business growth',
    stages: ['objective', 'strategy', 'design', 'growth', 'measure'],
  },
  {
    label: 'Full digital launch',
    stages: [
      'objective',
      'strategy',
      'design',
      'development',
      'ai',
      'growth',
      'measure',
    ],
  },
];

export const deliverySteps = [
  {
    number: '01',
    title: 'Discover',
    text: 'Learn your business, users, goals, limits and the systems you already use.',
  },
  {
    number: '02',
    title: 'Define',
    text: 'Agree on scope, features, priorities and what success looks like.',
  },
  {
    number: '03',
    title: 'Design',
    text: 'Shape the user experience, screens, technical plan or creative direction.',
  },
  {
    number: '04',
    title: 'Build',
    text: 'Build the agreed solution in small steps you can see and review.',
  },
  {
    number: '05',
    title: 'Validate',
    text: 'Test features, ease of use, devices and every integration.',
  },
  {
    number: '06',
    title: 'Launch',
    text: 'Go live carefully, with tracking and SEO ready.',
  },
  {
    number: '07',
    title: 'Improve',
    text: 'Use real feedback and data to keep making it better.',
  },
];

export const servicesFaq = [
  {
    q: 'What services does BSi Innovation offer?',
    a: 'We offer custom web and app development services, AI agents and automation, digital marketing, SEO, UI/UX design, branding, and SaaS and e-commerce development. You can hire us for one service or all of them.',
  },
  {
    q: 'Can I combine multiple services in one project?',
    a: "Yes, and that's often where the best results come from. We only suggest the services your goals need, and we can deliver them together or in phases.",
  },
  {
    q: 'Can you work with my existing website or app?',
    a: "Yes. We review what you have, then improve, extend, redesign or connect to it. If a rebuild is truly the better option, we'll tell you honestly.",
  },
  {
    q: 'Do you build custom software?',
    a: "Yes. We build custom websites, apps and software around your needs and current systems. Where a ready-made platform like Shopify serves you better, we'll use that instead.",
  },
  {
    q: 'What services do software and IT companies usually offer?',
    a: 'Most offer website and app development, UI/UX design and maintenance. Full-service agencies like BSi also add AI automation, SEO, digital marketing and branding, so one team covers everything from build to growth.',
  },
  {
    q: 'Can you add AI and automation to the tools we already use?',
    a: 'In most cases, yes. We first map your workflow and tools, like your CRM, calendar, inbox or WhatsApp, then automate the steps where it clearly saves time, with a person checking where needed.',
  },
  {
    q: 'How is project scope determined?',
    a: 'We start with a call and a short discovery: your goals, users, features, integrations and limits. The scope is agreed in writing before any build work begins.',
  },
  {
    q: 'How can I get a project estimate?',
    a: "Fill in the short project form. We'll follow up to understand your needs, then send a clear estimate with steps and timelines.",
  },
  {
    q: 'Do you provide ongoing support?',
    a: 'Yes. After launch we can keep fixing, improving and growing your product on a monthly plan. The details are agreed for each project.',
  },
];

/** "In practice": which projects to show, with wording made for this page. */
export const proof = [
  {
    project: 'ai-receptionist-platform',
    title: 'AI Receptionist & Booking Agent',
    summary:
      'An AI front desk that answers, qualifies and books 24/7, then hands each chat to your team with full notes.',
    services: ['AI Agents', 'Automation', 'CRM Integration'],
  },
  {
    project: 'commerce-growth-system',
    title: 'Headless E-commerce Store',
    summary:
      'A fast online store, SEO base and ad engine built together as one system that grows sales.',
    services: ['E-commerce', 'Ecommerce SEO', 'Digital Marketing'],
  },
  {
    project: 'patient-experience-portal',
    title: 'Patient Portal Web App',
    summary:
      'A simple, accessible portal for booking, records and follow-ups, with automatic reminders that cut no-shows.',
    services: ['Web App', 'UI/UX', 'AI Automation'],
  },
];
