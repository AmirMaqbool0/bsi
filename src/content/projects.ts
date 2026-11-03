/**
 * Case studies.
 *
 * IMPORTANT: No verified client projects were supplied with this codebase, so every entry
 * below is a clearly-flagged PLACEHOLDER ("capability study") describing the *type* of system
 * BSi Innovation builds. They contain no client names and no outcome figures.
 *
 * To publish a real case study: replace the copy, set `placeholder: false`, add `client`,
 * real `results`, and drop real screenshots into /public/work/<slug>/ (then set `cover`).
 */
export type ProjectVisual =
  'ai-reception' | 'commerce' | 'health' | 'saas' | 'restaurant';

export interface ProjectResult {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  client?: string;
  url?: string;
  industry: string;
  services: string[];
  year?: string;
  summary: string;
  challenge: string;
  approach: string[];
  deliverables: string[];
  stack: string[];
  results: ProjectResult[];
  visual: ProjectVisual;
  accent: string;
  cover?: string;
  placeholder: boolean;
}

export const projects: Project[] = [
  {
    slug: 'merqury-shipping',
    title: 'Merqury Shipping LLC',
    client: 'Merqury Shipping LLC',
    url: 'https://merquryshipping.com/',
    industry: 'Logistics · Dubai, UAE',
    services: ['Web Development', 'UI/UX', 'Web Platform', 'SEO'],
    summary:
      'A fast freight site for a Dubai logistics firm, with shipment tracking, quick quotes and a GCC route map.',
    challenge:
      'Present freight services clearly while giving prospective customers quick ways to request quotes and track shipments.',
    approach: [
      'Structure services and GCC routes around the questions customers ask first.',
      'Design quick-quote and shipment-tracking journeys for desktop and mobile.',
      'Build the site with a fast, search-friendly web foundation.',
    ],
    deliverables: [
      'Freight services website',
      'Shipment tracking journey',
      'Quick quote experience',
      'GCC route map',
    ],
    stack: ['Next.js', 'TypeScript', 'SEO'],
    results: [],
    visual: 'commerce',
    accent: '#00D1FF',
    placeholder: false,
  },
  {
    slug: '4-aces-consultancy',
    title: '4 Aces Consultancy',
    client: '4 Aces Consultancy FZC',
    url: 'https://4acesconsultancy.com/',
    industry: 'Regulatory Compliance · Sharjah, UAE',
    services: ['Web Development', 'UI/UX', 'Lead Generation', 'SEO'],
    summary:
      'A lead-focused site for a UAE compliance consultancy, with clear service pages, enquiry forms and WhatsApp.',
    challenge:
      'Make a specialist compliance offering easier to understand and easier for prospective clients to enquire about.',
    approach: [
      'Clarify the service structure and lead users to the right next step.',
      'Design service pages that establish trust and explain complex requirements simply.',
      'Connect enquiries and WhatsApp to make initial contact straightforward.',
    ],
    deliverables: [
      'Lead-generation website',
      'Service page system',
      'Enquiry forms',
      'WhatsApp contact flow',
    ],
    stack: ['Next.js', 'TypeScript', 'SEO'],
    results: [],
    visual: 'saas',
    accent: '#4FFFD0',
    placeholder: false,
  },
  {
    slug: 'ai-receptionist-platform',
    title: 'AI Receptionist Platform',
    industry: 'Professional Services',
    services: ['AI Agents', 'Automation', 'Web Platform'],
    summary:
      'An AI front desk that answers, qualifies and books 24/7, then hands each chat to your team with full notes.',
    challenge:
      'Service businesses lose leads outside office hours and spend staff time on repetitive enquiries that follow predictable patterns.',
    approach: [
      'Map every inbound enquiry type and the decision each one needs.',
      'Design an AI agent with guardrails, tone of voice and clear escalation rules.',
      'Connect calendar, CRM and messaging so the agent can actually act.',
      'Launch with a human-in-the-loop dashboard and refine from real conversations.',
    ],
    deliverables: [
      'Conversational AI agent',
      'Booking & CRM integration',
      'Operator dashboard',
      'Analytics & transcripts',
    ],
    stack: ['Next.js', 'OpenAI', 'Node.js', 'MongoDB', 'WhatsApp API'],
    results: [],
    visual: 'ai-reception',
    accent: '#00D1FF',
    placeholder: true,
  },
  {
    slug: 'commerce-growth-system',
    title: 'Commerce Growth System',
    industry: 'E-commerce',
    services: ['E-commerce', 'SEO', 'Digital Marketing'],
    summary:
      'A fast online store, SEO base and ad engine built together as one system that grows sales.',
    challenge:
      'Growing retailers outgrow template storefronts: pages slow down, search visibility stalls and marketing data lives in silos.',
    approach: [
      'Rebuild the storefront on a fast, headless architecture.',
      'Engineer technical SEO and structured product data from the start.',
      'Connect campaigns, analytics and email into a single attribution view.',
      'Iterate on conversion with structured experiments.',
    ],
    deliverables: [
      'Headless storefront',
      'Product & category SEO',
      'Campaign landing system',
      'Analytics dashboard',
    ],
    stack: ['Next.js', 'Stripe', 'Cloudinary', 'Node.js'],
    results: [],
    visual: 'commerce',
    accent: '#10C981',
    placeholder: true,
  },
  {
    slug: 'patient-experience-portal',
    title: 'Patient Experience Portal',
    industry: 'Healthcare',
    services: ['Web App', 'UI/UX', 'AI Automation'],
    summary:
      'A simple, accessible portal for booking, records and follow-ups, with automatic reminders that cut no-shows.',
    challenge:
      'Clinics juggle phone bookings, paper forms and missed appointments, while patients expect the convenience of modern apps.',
    approach: [
      'Research patient and staff journeys end to end.',
      'Design an accessible interface with a clear, reassuring tone.',
      'Automate reminders, intake forms and follow-ups.',
      'Build secure, role-based access for staff.',
    ],
    deliverables: [
      'Patient portal',
      'Staff dashboard',
      'Automated reminders',
      'Accessible design system',
    ],
    stack: ['React', 'Node.js', 'Firebase', 'AWS'],
    results: [],
    visual: 'health',
    accent: '#4FFFD0',
    placeholder: true,
  },
  {
    slug: 'saas-operations-dashboard',
    title: 'SaaS Operations Dashboard',
    industry: 'SaaS',
    services: ['SaaS', 'Product Design', 'Web App'],
    summary:
      'From tested MVP to a full subscription platform with billing, user roles and live business data.',
    challenge:
      'Founders need to prove an idea quickly without building on foundations they will have to throw away at scale.',
    approach: [
      'Define the smallest product that proves the value.',
      'Design a scalable component system and data model.',
      'Ship billing, onboarding and roles as first-class features.',
      'Instrument everything for product analytics.',
    ],
    deliverables: [
      'MVP platform',
      'Subscription billing',
      'Admin console',
      'Product analytics',
    ],
    stack: ['Next.js', 'TypeScript', 'Stripe', 'MongoDB', 'AWS'],
    results: [],
    visual: 'saas',
    accent: '#0066FF',
    placeholder: true,
  },
  {
    slug: 'restaurant-ordering-experience',
    title: 'Restaurant Ordering Experience',
    industry: 'Restaurants',
    services: ['Mobile App', 'Brand', 'Automation'],
    summary:
      'Direct ordering, loyalty rewards and kitchen flow in one branded app. No marketplace fees.',
    challenge:
      'Restaurants depend on third-party platforms that take margin and own the customer relationship.',
    approach: [
      'Design a branded ordering journey for web and mobile.',
      'Connect orders directly to the kitchen workflow.',
      'Add loyalty and re-ordering to drive repeat visits.',
      'Automate order notifications and reviews.',
    ],
    deliverables: [
      'Ordering app',
      'Kitchen display flow',
      'Loyalty system',
      'Brand refresh',
    ],
    stack: ['React Native', 'Firebase', 'Stripe'],
    results: [],
    visual: 'restaurant',
    accent: '#00D1FF',
    placeholder: true,
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
