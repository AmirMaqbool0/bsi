/**
 * Services page content (structured for a future CMS).
 *
 * Honesty rules: capabilities describe what BSi offers; nothing here guarantees results,
 * rankings, timelines or prices. Numbers inside the demo visuals are illustrative and are
 * labelled as such in the UI. Service CTAs link to /start-project with the service
 * preselected (see inquiryHref).
 */
import type { ServiceVisualKey } from './services';
import { serviceFromChapter, startProjectHref } from './inquiry';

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

/** Service CTAs open the canonical inquiry with the service(s) preselected. */
export const inquiryHref = (services: ServiceVisualKey[], from: string) =>
  startProjectHref({
    service: services.map((id) => serviceFromChapter[id]).join(','),
    from,
  });

export const servicesHero = {
  eyebrow: 'Services — BSi Innovation',
  title: ['We build the', 'digital', 'advantage.'],
  copy: 'From digital products and intelligent automation to brand experiences and business growth, we bring the right capabilities together to move your business forward.',
};

export const servicesIntro = {
  statement: ['More than individual services.', 'A connected digital system.'],
  copy: [
    'A website, an app, an automation and a campaign each solve part of a problem. The real gains come when they are designed to work together — sharing data, design language and goals.',
    'That is how we build: one team that understands the business first, then brings in exactly the capabilities the project needs.',
  ],
  pillars: ['Strategy', 'Design', 'Engineering', 'AI', 'Growth'],
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: 'web',
    number: '01',
    title: 'Web Development',
    short: 'Web',
    positioning: 'Digital experiences engineered to perform.',
    problem:
      'Slow, hard-to-update websites lose visitors, rank poorly and cannot keep up with how the business actually works.',
    solution:
      'We design and build modern websites and web applications around your users and operations — fast, accessible, easy to manage and ready to grow.',
    capabilities: [
      'Business & corporate websites',
      'Landing pages',
      'Custom web applications',
      'Customer portals',
      'Admin dashboards',
      'API integrations',
      'E-commerce interfaces',
      'Performance optimisation',
      'Responsive development',
      'Technical SEO foundations',
    ],
    methods: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Headless CMS'],
    cta: 'Build Your Website',
  },
  {
    id: 'mobile',
    number: '02',
    title: 'Mobile App Development',
    short: 'Apps',
    positioning:
      'Powerful experiences, built for the devices people use every day.',
    problem:
      'Customers and teams expect to book, buy and manage things from their phone — and a clumsy app is quickly uninstalled.',
    solution:
      'We plan, design and build mobile applications with clear product logic, connected to your existing systems and ready for the app stores.',
    capabilities: [
      'iOS & Android apps',
      'Cross-platform apps',
      'Customer apps',
      'Internal business apps',
      'Booking & commerce apps',
      'Mobile dashboards',
      'Authentication',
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
    title: 'AI Agents & Automation',
    short: 'AI',
    positioning: 'Intelligent systems that move business forward.',
    problem:
      'Teams lose hours to repetitive messages, bookings, data entry and hand-offs — while leads wait for a reply.',
    solution:
      'We design AI agents and automated workflows that do useful work inside your real processes — connected to your CRM, calendar, inbox and messaging, with people in control.',
    capabilities: [
      'AI customer support agents',
      'AI receptionists',
      'AI sales assistants',
      'Lead qualification',
      'Appointment booking',
      'Workflow automation',
      'Document processing',
      'CRM integrations',
      'Messaging integrations',
      'Data extraction & routing',
    ],
    methods: [
      'OpenAI',
      'Python',
      'Node.js',
      'Webhooks & APIs',
      'Human-in-the-loop review',
    ],
    cta: 'Explore AI Solutions',
  },
  {
    id: 'marketing',
    number: '04',
    title: 'Digital Marketing',
    short: 'Marketing',
    positioning: 'Turn attention into meaningful action.',
    problem:
      'Ad spend and social posts that are not connected to a clear funnel produce noise instead of qualified opportunities.',
    solution:
      'We connect strategy, creative, landing pages and analytics so campaigns reach the right audience and every step can be measured and improved.',
    capabilities: [
      'Digital marketing strategy',
      'Social media campaigns',
      'Content planning',
      'Paid advertising management',
      'Campaign creative',
      'Landing page strategy',
      'Conversion optimisation',
      'Marketing funnels',
      'Campaign analytics',
      'Performance reporting',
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
    title: 'Search Engine Optimization',
    short: 'SEO',
    positioning: 'Build visibility where your customers are searching.',
    problem:
      'If a site is slow, poorly structured or answers the wrong questions, search engines struggle to understand it — and customers never find it.',
    solution:
      'We improve technical health, structure and content around real search intent — a long-term process measured and refined over time, never a guaranteed ranking.',
    capabilities: [
      'Technical SEO',
      'On-page SEO',
      'Keyword research',
      'Search intent analysis',
      'Content structure',
      'Internal linking',
      'Metadata optimisation',
      'Structured data',
      'Performance & crawlability',
      'Search performance reporting',
    ],
    methods: ['Site audits', 'Core Web Vitals', 'Schema.org', 'Search Console'],
    cta: 'Improve Your Visibility',
  },
  {
    id: 'design',
    number: '06',
    title: 'UI/UX & Product Design',
    short: 'Design',
    positioning: 'Make complex products feel effortless.',
    problem:
      'Products designed feature-by-feature become confusing — users get lost, and every new screen makes it worse.',
    solution:
      'We turn requirements into clear flows, structured interfaces and reusable design systems — prototyped early and handed over ready for development.',
    capabilities: [
      'UX research',
      'Information architecture',
      'User flows',
      'Wireframes',
      'Interface design',
      'Design systems',
      'Prototypes',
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
    title: 'Branding & Creative Design',
    short: 'Brand',
    positioning: 'Give your business a visual identity people remember.',
    problem:
      'An inconsistent look across website, social and sales material makes a serious business feel smaller than it is.',
    solution:
      'We build complete identity systems — not just a logo — and apply them consistently across digital and marketing touchpoints.',
    capabilities: [
      'Brand identity',
      'Logo development',
      'Typography systems',
      'Colour systems',
      'Brand guidelines',
      'Social media design',
      'Marketing collateral',
      'Campaign visuals',
      'Digital brand systems',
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
    title: 'SaaS & E-commerce',
    short: 'SaaS',
    positioning:
      'Digital products built to serve customers and scale operations.',
    problem:
      'Off-the-shelf tools stop fitting as a business grows — and spreadsheets start running the operation.',
    solution:
      'We build subscription platforms and commerce experiences around your real requirements: accounts, billing, catalogues, orders and the dashboards that run them.',
    capabilities: [
      'SaaS applications',
      'Subscription platforms',
      'Customer dashboards',
      'Admin panels',
      'E-commerce websites',
      'Product catalogues',
      'Carts & checkout',
      'Payment integrations',
      'Order management',
      'User authentication',
    ],
    methods: ['Next.js', 'Stripe', 'MongoDB', 'AWS', 'Role-based access'],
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
    label: 'Introduce AI into operations',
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
    text: 'Understand the business, users, goals, constraints and existing systems.',
  },
  {
    number: '02',
    title: 'Define',
    text: 'Clarify scope, requirements, priorities and success criteria.',
  },
  {
    number: '03',
    title: 'Design',
    text: 'Develop the experience, interface, architecture or creative direction.',
  },
  {
    number: '04',
    title: 'Build',
    text: 'Implement the agreed solution in visible, reviewable increments.',
  },
  {
    number: '05',
    title: 'Validate',
    text: 'Test functionality, usability, compatibility and integrations.',
  },
  {
    number: '06',
    title: 'Launch',
    text: 'Prepare and release the solution with care.',
  },
  {
    number: '07',
    title: 'Improve',
    text: 'Where support continues, use feedback and data to refine.',
  },
];

export const servicesFaq = [
  {
    q: 'What services does BSi Innovation offer?',
    a: 'Web development, mobile apps, AI agents and automation, digital marketing, SEO, UI/UX and product design, branding and creative design, and SaaS & e-commerce development.',
  },
  {
    q: 'Can I combine multiple services in one project?',
    a: 'Yes — that is often where the best results come from. We recommend only the capabilities your goals actually require, and they can be delivered together or in phases.',
  },
  {
    q: 'Can you work with an existing website or application?',
    a: 'Yes. We can review what you have, then improve, extend, redesign or integrate with it — or recommend a rebuild if that is genuinely the better option.',
  },
  {
    q: 'Do you build custom solutions?',
    a: 'Yes. We build around your requirements and existing systems, and use proven platforms where they serve you better than custom code.',
  },
  {
    q: 'How does the project process work?',
    a: 'Typically: discover, define, design, build, validate, launch and improve. The depth of each stage adapts to the size and type of the project.',
  },
  {
    q: 'Can you integrate AI and automation into existing workflows?',
    a: 'In many cases, yes. We first map the workflow and the tools involved — such as your CRM, calendar, inbox or messaging — then design automation where it adds clear value, with human review where needed.',
  },
  {
    q: 'How is project scope determined?',
    a: 'Through an initial conversation and discovery: goals, users, required features, integrations and constraints. Scope is agreed in writing before the build begins.',
  },
  {
    q: 'How can I get a project estimate?',
    a: 'Share a few details through the project inquiry form. We will follow up to understand your needs before preparing an estimate.',
  },
  {
    q: 'Do you provide ongoing support?',
    a: 'Ongoing support and improvement can be arranged as part of an engagement. The details are agreed per project.',
  },
];
