/**
 * Proof & credibility content.
 * Do NOT invent numbers, clients or quotes. `value: null` renders the editable placeholder.
 * Replace with verified figures — counters animate automatically once a number is set.
 */
export interface Stat {
  value: number | null;
  suffix?: string;
  placeholder: string;
  label: string;
  note: string;
}

export const companyStats: Stat[] = [
  {
    value: null,
    suffix: '+',
    placeholder: 'XX+',
    label: 'Projects delivered',
    note: 'Websites, apps & platforms',
  },
  {
    value: null,
    suffix: '+',
    placeholder: 'XX+',
    label: 'Clients served',
    note: 'Startups to established firms',
  },
  {
    value: null,
    suffix: '',
    placeholder: 'XX',
    label: 'Countries',
    note: 'Where our clients operate',
  },
  {
    value: null,
    suffix: '+',
    placeholder: 'XX+',
    label: 'Years of experience',
    note: 'Combined team expertise',
  },
  {
    value: null,
    suffix: '',
    placeholder: 'XX',
    label: 'Industries',
    note: 'Sectors we have built for',
  },
  {
    value: null,
    suffix: '+',
    placeholder: 'XX+',
    label: 'AI systems deployed',
    note: 'Agents & automations live',
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  service: string;
  avatar?: string;
  placeholder: boolean;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      '[Client testimonial pending approval] — a short, specific statement about the result BSi Innovation delivered.',
    name: 'Client Name',
    role: 'Position',
    company: 'Company',
    service: 'AI Automation',
    placeholder: true,
  },
  {
    quote:
      '[Client testimonial pending approval] — what changed for the business after launch, in the client’s own words.',
    name: 'Client Name',
    role: 'Position',
    company: 'Company',
    service: 'Web Platform',
    placeholder: true,
  },
  {
    quote:
      '[Client testimonial pending approval] — how the collaboration felt: communication, pace and quality.',
    name: 'Client Name',
    role: 'Position',
    company: 'Company',
    service: 'Brand & Design',
    placeholder: true,
  },
  {
    quote:
      '[Client testimonial pending approval] — a measurable outcome, once the client agrees to share it.',
    name: 'Client Name',
    role: 'Position',
    company: 'Company',
    service: 'Mobile App',
    placeholder: true,
  },
];

export const principles = [
  {
    title: 'Business-first thinking',
    text: 'Every decision starts with the commercial outcome, not the technology.',
  },
  {
    title: 'Modern engineering',
    text: 'Fast, secure, maintainable stacks chosen for where you are going.',
  },
  {
    title: 'Premium design',
    text: 'Interfaces and brands that earn trust in the first five seconds.',
  },
  {
    title: 'AI expertise',
    text: 'Practical intelligence — agents and automation that remove real friction.',
  },
  {
    title: 'Long-term support',
    text: 'We stay after launch to measure, improve and evolve the system.',
  },
  {
    title: 'Scalable solutions',
    text: 'Foundations that grow with you instead of being rebuilt every year.',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    line: 'Understand the business.',
    text: 'Goals, customers, constraints and the real problem behind the brief.',
  },
  {
    number: '02',
    title: 'Strategize',
    line: 'Define the opportunity.',
    text: 'Scope, priorities, architecture and a roadmap everyone can see.',
  },
  {
    number: '03',
    title: 'Design',
    line: 'Create the experience.',
    text: 'Journeys, interfaces and identity — prototyped and validated early.',
  },
  {
    number: '04',
    title: 'Build',
    line: 'Engineer the solution.',
    text: 'Production-grade code, integrations and AI, shipped in visible increments.',
  },
  {
    number: '05',
    title: 'Launch',
    line: 'Deploy and test.',
    text: 'QA, performance, SEO and a controlled release with zero guesswork.',
  },
  {
    number: '06',
    title: 'Grow',
    line: 'Optimize and scale.',
    text: 'Measure, iterate and extend — the launch is where growth begins.',
  },
];
