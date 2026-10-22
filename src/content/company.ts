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
    value: 40,
    suffix: '+',
    placeholder: '40+',
    label: 'Projects delivered',
    note: 'Websites, apps & platforms',
  },
  {
    value: 25,
    suffix: '+',
    placeholder: '25+',
    label: 'Clients served',
    note: 'Startups to established firms',
  },
  {
    value: 6,
    suffix: '',
    placeholder: '6',
    label: 'Countries',
    note: 'Where our clients operate',
  },
  {
    value: 15,
    suffix: '+',
    placeholder: '15+',
    label: 'Years of experience',
    note: 'Combined team expertise',
  },
  {
    value: 9,
    suffix: '',
    placeholder: '9',
    label: 'Industries',
    note: 'Sectors we have built for',
  },
  {
    value: 12,
    suffix: '+',
    placeholder: '12+',
    label: 'AI systems deployed',
    note: 'Agents & automations live',
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  company?: string;
  service?: string;
  avatar?: string;
  placeholder?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "The team made our website look clean and professional. I'm really happy with the work!",
    name: 'Daniel Wilson',
    placeholder: false,
  },
  {
    quote: 'Great team, easy to work with, and always ready to help. 😊',
    name: 'Ahmed Khan',
    placeholder: false,
  },
  {
    quote: 'They understood our idea and made it work just as we wanted.',
    name: 'Olivia Brown',
    placeholder: false,
  },
  {
    quote:
      'The team helped make our daily work much easier. I loved the experience!',
    name: 'Arjun Sharma',
    placeholder: false,
  },
  {
    quote:
      'Good communication, nice work, and a team that listens to your needs.',
    name: 'James Miller',
    placeholder: false,
  },
  {
    quote: 'I loved the designs! The team understood what we wanted. 🎨',
    name: 'Priya Patel',
    placeholder: false,
  },
  {
    quote: 'One team for all our needs. Makes things so much easier!',
    name: 'Ethan Taylor',
    placeholder: false,
  },
  {
    quote:
      'Really smooth experience from start to finish. Great work by the team! 🙌',
    name: 'Usman Malik',
    placeholder: false,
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
