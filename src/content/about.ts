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
  title: ['Behind every', 'digital product', 'is an', 'idea.'],
  copy: 'BSi Innovation is a technology and digital solutions company. We turn ambitious ideas into websites, apps, AI systems, brands and growth engines that create real business outcomes.',
  transition: 'Technology is only powerful when it solves something real.',
};

export const whoWeAre = {
  statement:
    'A technology and digital solutions company built for businesses that refuse to stand still.',
  paragraphs: [
    'We bring strategy, design, engineering, AI and growth together in one team — so the website, the app, the automation and the marketing are built as one system instead of five disconnected projects.',
    'Our work starts with the business problem, not the technology. Every product we design and every line of code we ship is measured against one question: does it move the business forward?',
    'From first idea to launch and beyond, we stay close to the outcome — refining, measuring and improving long after go-live.',
  ],
  disciplines: ['Technology', 'Design', 'AI', 'Growth'],
};

/** The signature pipeline: an idea becoming a business system. */
export const coreIdea = {
  intro: ['Ideas', 'are only', 'the beginning.'],
  steps: [
    {
      word: 'Idea',
      line: 'Every system starts as a question worth answering.',
    },
    {
      word: 'Design',
      line: 'We shape it into an experience people understand instantly.',
    },
    {
      word: 'Technology',
      line: 'We engineer it into something fast, secure and scalable.',
    },
    {
      word: 'Intelligence',
      line: 'We add AI where it removes friction and multiplies output.',
    },
    {
      word: 'Growth',
      line: 'We put it in front of the right people — and keep improving it.',
    },
  ],
};

/** Editable narrative chapters. Replace with the company's real story when available. */
export const storyChapters = [
  {
    label: 'The beginning',
    title: 'It started with a gap.',
    text: 'Businesses had ambitious ideas but were forced to hire one agency for design, another for development and a third for marketing. Nothing connected. BSi Innovation was created to close that gap.',
  },
  {
    label: 'The evolution',
    title: 'From building sites to building systems.',
    text: 'What began with web development grew into apps, platforms, branding and growth — because our clients needed every layer of their digital presence to work together.',
  },
  {
    label: 'Today',
    title: 'Technology + design + AI + growth.',
    text: 'Today we design, engineer and grow complete digital systems: products, automation and intelligent workflows built around how each business actually operates.',
  },
  {
    label: 'The next chapter',
    title: 'Building around intelligence.',
    text: 'We are investing in AI agents, automation and product thinking — helping businesses become faster, smarter and ready for what comes next.',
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
    text: 'Before any design or code, we find the real bottleneck — the thing that, once solved, changes the business.',
    glyph: 'problem' as PrincipleGlyph,
  },
  {
    title: 'Design with purpose',
    text: 'Every screen, interaction and word earns its place. Beautiful is the minimum; useful is the point.',
    glyph: 'purpose' as PrincipleGlyph,
  },
  {
    title: 'Build for scale',
    text: 'We choose architecture for where the business is going, so success never means a rebuild.',
    glyph: 'scale' as PrincipleGlyph,
  },
  {
    title: 'Use AI intelligently',
    text: 'AI goes where it removes repetitive work or improves decisions — never just because it is trending.',
    glyph: 'ai' as PrincipleGlyph,
  },
  {
    title: 'Simplify the complex',
    text: 'Complicated systems behind the scenes, effortless experiences in front of them.',
    glyph: 'simplify' as PrincipleGlyph,
  },
  {
    title: 'Create for real people',
    text: 'Customers, teams and operators — we design for the humans who will use the system every day.',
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
    text: 'Product strategy, UX and interfaces for ideas that need a serious home.',
    scene: 'design',
  },
  {
    title: 'Web platforms',
    text: 'High-performance websites and web applications built to convert and scale.',
    scene: 'web',
  },
  {
    title: 'Mobile applications',
    text: 'Native-quality iOS and Android apps with clear product logic.',
    scene: 'mobile',
  },
  {
    title: 'AI agents',
    text: 'Agents that answer, qualify, book and act inside your business systems.',
    scene: 'ai',
  },
  {
    title: 'Automation systems',
    text: 'Workflows that remove manual handoffs and keep operations moving.',
    scene: 'saas',
  },
  {
    title: 'SaaS products',
    text: 'Subscription platforms with billing, roles, dashboards and analytics.',
    scene: 'saas',
  },
  {
    title: 'E-commerce experiences',
    text: 'Storefronts and checkout journeys engineered around conversion.',
    scene: 'marketing',
  },
  {
    title: 'Brand systems',
    text: 'Identity, typography, colour and assets that make a business recognisable.',
    scene: 'brand',
  },
  {
    title: 'Growth systems',
    text: 'SEO, campaigns and analytics connected into one measurable engine.',
    scene: 'seo',
  },
];

export const aiPurpose = {
  intro:
    'AI should never be implemented simply because it is trending. We start with the workflow, find the friction, and add intelligence only where it creates measurable value.',
  shouldDo: [
    'Remove repetitive work',
    'Improve customer experience',
    'Speed up operations',
    'Qualify leads',
    'Automate workflows',
    'Assist teams',
    'Create measurable business value',
  ],
  flow: [
    { label: 'Business problem', meta: 'Where time and revenue leak' },
    { label: 'AI agent', meta: 'Understands, reasons, responds' },
    { label: 'Automation', meta: 'Acts across tools without handoffs' },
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
    text: 'Understand the business, audience, problem and opportunity.',
    glyph: 'signals',
  },
  {
    number: '02',
    title: 'Strategize',
    text: 'Define the direction, scope and technical approach.',
    glyph: 'architecture',
  },
  {
    number: '03',
    title: 'Design',
    text: 'Build the visual and product experience — validated early.',
    glyph: 'ui',
  },
  {
    number: '04',
    title: 'Engineer',
    text: 'Develop the actual system in visible, tested increments.',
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
    text: 'Deploy, test and optimise with a controlled release.',
    glyph: 'deploy',
  },
  {
    number: '07',
    title: 'Grow',
    text: 'Improve continuously based on real-world data.',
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
    a: 'One team.',
    b: 'Multiple disciplines.',
    text: 'Strategy, design, engineering, AI and growth under one roof — one point of accountability.',
  },
  {
    a: 'Design',
    b: 'Engineering',
    text: 'Designers who understand code and engineers who care about the experience.',
  },
  {
    a: 'AI',
    b: 'Automation',
    text: 'Intelligence that does not stop at answers — it acts across your tools.',
  },
  {
    a: 'Business',
    b: 'Technology',
    text: 'Every technical decision is made against a commercial outcome.',
  },
  {
    a: 'Strategy',
    b: 'Execution',
    text: 'We do not hand over a deck. We build, launch and improve the thing.',
  },
];

export const campaign = [
  { verb: 'Design', rest: 'the experience.' },
  { verb: 'Engineer', rest: 'the system.' },
  { verb: 'Build', rest: 'the future.' },
];

export const vision = {
  statement:
    'The next generation of businesses will not simply use technology. They will be built around it.',
  text: 'We are building toward that future — helping ambitious companies design intelligent products, automate how they operate and grow with systems that compound.',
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
