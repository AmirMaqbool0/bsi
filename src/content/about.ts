/**
 * About page content — kept separate from presentation so it can move to a CMS later.
 *
 * Content rule: nothing here is invented. There are no dates, clients, awards, employee
 * names or statistics. Story chapters are written as editable narrative; team members,
 * client logos and milestones render only when real data is added to the arrays below.
 */
import type { ServiceVisualKey } from './services';

export const aboutHero = {
  eyebrow: 'About BSi Innovation',
  heading: 'About BSi Innovation',
  displayLine: ['Behind every', 'digital product', 'is an', 'idea.'],
  copy: 'BSi Innovation is a software company and digital agency. We turn bold ideas into websites, mobile apps, AI agents, brands and growth plans that bring real business results.',
  transition: 'Technology only matters when it solves a real problem.',
};

export const whoWeAre = {
  statement:
    'A software and digital agency for businesses that refuse to stand still.',
  paragraphs: [
    'Our team brings strategy, design, engineering, AI and marketing together, so your website, app, automation and marketing are built as one system, not five separate projects.',
    'We start with the business problem, not the technology. Every design and every line of code is checked against one simple question: does it help your business grow?',
    'From the first idea to launch and beyond, we stay with you. Our team works from Rahim Yar Khan, Pakistan, with clients in the US, the UAE and worldwide.',
  ],
  disciplines: ['Technology', 'Design', 'AI', 'Growth'],
};

/** The signature pipeline: an idea becoming a business system. */
export const coreIdea = {
  intro: ['Ideas', 'are only', 'the beginning.'],
  steps: [
    {
      word: 'Idea',
      line: 'Every great system starts with a question worth answering.',
    },
    {
      word: 'Design',
      line: 'We shape it into an experience people understand right away.',
    },
    {
      word: 'Technology',
      line: 'We build it to be fast, secure and ready to grow.',
    },
    {
      word: 'Intelligence',
      line: 'We add AI where it saves time and gets more done.',
    },
    {
      word: 'Growth',
      line: 'We put it in front of the right people, then keep improving it.',
    },
  ],
};

/** Editable narrative chapters. Replace with the company's real story when available. */
export const storyChapters = [
  {
    label: 'The beginning',
    title: 'It started with a gap.',
    text: 'Businesses had big ideas but had to hire one agency for design, another for development and a third for marketing. Nothing worked together. BSi Innovation was started to close that gap.',
  },
  {
    label: 'The evolution',
    title: 'From building websites to building systems.',
    text: 'We started with web development, then grew into apps, platforms, branding and marketing, because our clients needed every part of their business online to work together.',
  },
  {
    label: 'Today',
    title: 'Technology + design + AI + growth.',
    text: 'Today we design, build and grow complete digital systems: websites, apps, software and AI workflows built around how each business really works.',
  },
  {
    label: 'The next chapter',
    title: 'Building around AI.',
    text: "We're investing in AI agents, automation and smart products, helping businesses work faster, decide better and get ready for what's next.",
  },
];

export const whyWeExist = {
  lines: [
    'Businesses have ideas.',
    'Ideas need strategy.',
    'Strategy needs design.',
    'Design needs technology.',
    'Technology needs intelligence.',
    'And all of it needs execution.',
  ],
  resolution: 'BSi exists to connect these pieces.',
};

export const aboutEcosystemNodes = [
  { id: 'web', label: 'Web' },
  { id: 'apps', label: 'Apps' },
  { id: 'ai', label: 'AI' },
  { id: 'automation', label: 'Automation' },
  { id: 'design', label: 'Design' },
  { id: 'branding', label: 'Branding' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'seo', label: 'SEO' },
  { id: 'saas', label: 'SaaS' },
];

export const ecosystemFlow = [
  'Idea',
  'Strategy',
  'Design',
  'Development',
  'AI & Automation',
  'Marketing',
  'Growth',
];

export const silos = {
  pairs: [
    { a: 'Design', b: 'should understand technology.' },
    { a: 'Technology', b: 'should understand business.' },
    { a: 'AI', b: 'should understand workflows.' },
    { a: 'Marketing', b: 'should understand the product.' },
  ],
};

export type PrincipleGlyph =
  'problem' | 'purpose' | 'scale' | 'ai' | 'simplify' | 'people';

export const principles = [
  {
    title: 'Start with the problem',
    text: 'Before any design or code, we find the real roadblock: the one thing that, once fixed, changes the business.',
    glyph: 'problem' as PrincipleGlyph,
  },
  {
    title: 'Design with purpose',
    text: 'Every screen, button and word has a job. Looking good is the minimum. Being useful is the point.',
    glyph: 'purpose' as PrincipleGlyph,
  },
  {
    title: 'Build for scale',
    text: 'We build for where your business is going, so growth never means starting over.',
    glyph: 'scale' as PrincipleGlyph,
  },
  {
    title: 'Use AI intelligently',
    text: "We add AI where it removes repeat work or helps make better decisions, never just because it's trendy.",
    glyph: 'ai' as PrincipleGlyph,
  },
  {
    title: 'Simplify the complex',
    text: 'Complex systems behind the scenes, simple experiences up front.',
    glyph: 'simplify' as PrincipleGlyph,
  },
  {
    title: 'Create for real people',
    text: 'Customers, teams and staff: we design for the real people who will use the system every day.',
    glyph: 'people' as PrincipleGlyph,
  },
];

export const buildCategories: {
  title: string;
  text: string;
  scene: ServiceVisualKey;
}[] = [
  {
    title: 'Digital products',
    text: 'Product strategy, UX and UI design for ideas that need a serious home.',
    scene: 'design',
  },
  {
    title: 'Websites & web apps',
    text: 'Fast custom websites and web apps built to win customers and grow with you.',
    scene: 'web',
  },
  {
    title: 'Mobile apps',
    text: 'iPhone and Android apps that are smooth, simple and reliable.',
    scene: 'mobile',
  },
  {
    title: 'AI agents',
    text: 'AI agents that answer, qualify, book and act inside your business tools.',
    scene: 'ai',
  },
  {
    title: 'Automation systems',
    text: 'Workflows that remove manual hand-offs and keep your work moving.',
    scene: 'saas',
  },
  {
    title: 'SaaS products',
    text: 'Subscription software with billing, user roles, dashboards and reports.',
    scene: 'saas',
  },
  {
    title: 'E-commerce stores',
    text: 'Online stores and checkouts designed to turn visitors into buyers.',
    scene: 'marketing',
  },
  {
    title: 'Brand systems',
    text: 'Logos, fonts, colors and brand assets that make your business easy to recognize.',
    scene: 'brand',
  },
  {
    title: 'Growth systems',
    text: 'SEO, ads and analytics working together as one measurable system.',
    scene: 'seo',
  },
];

export const aiPurpose = {
  intro:
    'AI should never be added just because it is popular. We study your workflow, find where time is lost and add AI only where it brings clear, measurable value.',
  shouldDo: [
    'Cut out repeat tasks',
    'Give customers faster answers',
    'Speed up daily work',
    'Find your best leads',
    'Automate busy work',
    'Help your team',
    'Bring results you can measure',
  ],
  flow: [
    { label: 'Business problem', meta: 'Where time and money leak' },
    { label: 'AI agent', meta: 'Understands, thinks, replies' },
    { label: 'Automation', meta: 'Works across your tools, no hand-offs' },
    { label: 'Business system', meta: 'CRM, calendar, inbox, analytics' },
    { label: 'Result', meta: 'Faster, smarter, measurable' },
  ],
};

export type ProcessGlyph =
  'signals' | 'architecture' | 'ui' | 'code' | 'nodes' | 'deploy' | 'growth';

export const aboutProcess: {
  number: string;
  title: string;
  text: string;
  glyph: ProcessGlyph;
}[] = [
  {
    number: '01',
    title: 'Discover',
    text: 'Learn about your business, customers, problems and opportunities.',
    glyph: 'signals',
  },
  {
    number: '02',
    title: 'Strategize',
    text: 'Set the direction, scope and technical plan.',
    glyph: 'architecture',
  },
  {
    number: '03',
    title: 'Design',
    text: 'Design the look and product experience, tested early.',
    glyph: 'ui',
  },
  {
    number: '04',
    title: 'Engineer',
    text: 'Build the real system in small, tested steps you can see.',
    glyph: 'code',
  },
  {
    number: '05',
    title: 'Integrate',
    text: 'Connect APIs, AI, automation, analytics and business tools.',
    glyph: 'nodes',
  },
  {
    number: '06',
    title: 'Launch',
    text: 'Go live carefully, then test and fine-tune.',
    glyph: 'deploy',
  },
  {
    number: '07',
    title: 'Grow',
    text: 'Keep improving it using real-world data.',
    glyph: 'growth',
  },
];

/** Add real team members here (with a photo in /public/team) to enable the portrait gallery. */
export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  photo: string;
}
export const team: TeamMember[] = [];

export const disciplines = [
  'Designers',
  'Developers',
  'Strategists',
  'AI specialists',
  'Marketers',
  'Problem solvers',
];

export const culture = {
  traits: [
    'Curious',
    'Builders',
    'Problem solvers',
    'Creators',
    'Continuous learners',
  ],
  quotes: ['Curiosity is part of the job.', 'Build. Learn. Improve. Repeat.'],
};

/** Add real client/partner logos (SVG/PNG in /public/clients) to show the logo wall. */
export const clientLogos: { name: string; src: string }[] = [];

export const differentiators = [
  {
    a: 'One team',
    b: 'many skills',
    text: 'Strategy, design, engineering, AI and marketing under one roof, with one team responsible for results.',
  },
  {
    a: 'Design',
    b: 'Engineering',
    text: 'Designers who understand code, and developers who care about the experience.',
  },
  {
    a: 'AI',
    b: 'Automation',
    text: "AI that doesn't just answer questions. It takes action across your tools.",
  },
  {
    a: 'Business',
    b: 'Technology',
    text: 'Every technical choice is made to help your business grow.',
  },
  {
    a: 'Strategy',
    b: 'Execution',
    text: "We don't just hand you a plan. We build it, launch it and improve it.",
  },
];

export const campaign = [
  { verb: 'Design', rest: 'the experience.' },
  { verb: 'Engineer', rest: 'the system.' },
  { verb: 'Build', rest: 'the future.' },
];

export const vision = {
  statement:
    "The next generation of businesses won't just use technology. They'll be built around it.",
  text: "We're building toward that future, helping growing companies design smart products, automate their work and grow with systems that get stronger over time.",
  focus: [
    'AI agents',
    'Automation',
    'Digital products',
    'Software platforms',
    'Creative technology',
    'Business transformation',
    'Global digital solutions',
  ],
};

export const aboutFaq = [
  {
    q: 'What does BSi Innovation do?',
    a: 'BSi Innovation is a software company and digital agency. We build websites, mobile apps, custom software and AI agents, then help them grow with SEO and digital marketing.',
  },
  {
    q: 'Where is BSi Innovation based?',
    a: 'Our team is based in Rahim Yar Khan, Pakistan. We work with clients in the United States, the UAE and around the world.',
  },
  {
    q: 'Do you work with businesses in the United States?',
    a: 'Yes. We work with US businesses, share updates every week and meet on video calls at times that suit your time zone.',
  },
  {
    q: 'What makes BSi Innovation different?',
    a: 'One team covers strategy, design, development, AI and marketing, so everything is built to work together. You get one partner and one point of contact.',
  },
];

/** Background picture of the "What's next" section. */
export const aboutImages = { vision: '/images/optimized/ai-orchestration' };

/** The clients named under the numbers. */
export const recentClients = [
  {
    name: 'Merqury Shipping',
    place: 'Dubai',
    url: 'https://merquryshipping.com/',
  },
  {
    name: '4 Aces Consultancy',
    place: 'Sharjah',
    url: 'https://4acesconsultancy.com/',
  },
];

/** Words floating around the logo in the hero (one per position). */
export const heroTags = ['Strategy', 'Design', 'Technology', 'AI', 'Growth'];
