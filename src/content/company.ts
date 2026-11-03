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
    value: 7,
    suffix: '+',
    placeholder: '7+',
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
    text: 'Every choice starts with your sales and goals, not the latest tech.',
  },
  {
    title: 'Modern engineering',
    text: 'Fast, secure code that is easy to keep up as your business grows.',
  },
  {
    title: 'Premium design',
    text: 'Designs and brands that earn trust in the first five seconds.',
  },
  {
    title: 'AI expertise',
    text: 'Useful AI agents and automation that save hours, not hype demos.',
  },
  {
    title: 'Long-term support',
    text: 'We stay after launch to fix, improve and grow what we built.',
  },
  {
    title: 'Scalable solutions',
    text: 'Built to grow with you, so you never have to rebuild it every year.',
  },
];

export const homeFaq = [
  {
    q: 'What does BSi Innovation do?',
    a: 'BSi Innovation is a web and app development company and digital agency. We build websites, mobile apps, custom software and AI agents, then help them grow with SEO and digital marketing. One team does it all, from the first plan to launch and beyond.',
  },
  {
    q: 'Where is your team, and do you work with US clients?',
    a: 'Our team is based in Pakistan and works with clients in the United States and around the world. We share updates every week and meet on video calls at times that suit you, so it feels like working with a team down the hall.',
  },
  {
    q: 'How much does a website or app cost?',
    a: 'It depends on what you need. A business website costs less than a mobile app or a SaaS platform. After a short call, we send a fixed quote with clear steps, so you know the full price before we start.',
  },
  {
    q: 'How long does a project take?',
    a: 'Most websites take 4 to 8 weeks. Mobile apps and SaaS products usually take 2 to 4 months for the first version. We agree on dates at the start and show you progress every week.',
  },
  {
    q: 'What can an AI agent do for my business?',
    a: 'An AI agent can answer customer questions, qualify leads, book meetings and update your CRM, day and night. It works inside tools like WhatsApp, email and your website chat. Your team stays in control and steps in when a person is needed.',
  },
  {
    q: 'Do you help after launch?',
    a: 'Yes. We stay after launch to fix issues, add features, keep your site fast and secure, and grow your traffic with SEO and marketing. You can keep us on a simple monthly plan.',
  },
  {
    q: 'Who owns the code and designs?',
    a: 'You do. Once the project is paid, you own the code, designs and accounts. We hand over everything with clear notes, so any developer can work on it later.',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    line: 'Understand the business.',
    text: 'Your goals, customers, limits and the real problem behind the brief.',
  },
  {
    number: '02',
    title: 'Strategize',
    line: 'Plan the right thing.',
    text: 'Scope, priorities, tech choices and a roadmap everyone can see.',
  },
  {
    number: '03',
    title: 'Design',
    line: 'Design it with you.',
    text: 'Screens, user journeys and brand, tested early before any code.',
  },
  {
    number: '04',
    title: 'Build',
    line: 'Build it properly.',
    text: 'Clean code, integrations and AI, shipped in small steps you can see.',
  },
  {
    number: '05',
    title: 'Launch',
    line: 'Test and go live.',
    text: 'Testing, speed checks, SEO setup and a calm, planned launch day.',
  },
  {
    number: '06',
    title: 'Grow',
    line: 'Improve every month.',
    text: 'We measure, fix and add more. Launch day is where growth starts.',
  },
];
