export interface Capability {
  id: string;
  number: string;
  title: string;
  description: string;
  techList: string[];
  slug: string;
  colSpan: string;
  rowSpan?: string;
  isFeatured?: boolean;
}

export const CAPABILITIES: Capability[] = [
  {
    id: 'ai-solutions',
    number: '01',
    title: 'AI Solutions',
    description: 'Autonomous workflows, LLM infrastructure, real-time embeddings, and bespoke neural agents embedded inside production software.',
    techList: ['PyTorch', 'LangChain', 'CUDA', 'Vector DB', 'Fine-tuning'],
    slug: '/services/ai-solutions',
    colSpan: 'lg:col-span-7',
    rowSpan: 'lg:row-span-2',
    isFeatured: true,
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web Development',
    description: 'Ultra-fast Next.js architectures, real-time sync systems, and distributed cloud applications engineered for resilience.',
    techList: ['Next.js', 'React 19', 'TypeScript', 'Turbopack', 'Node.js'],
    slug: '/services/web-development',
    colSpan: 'lg:col-span-5',
  },
  {
    id: 'mobile-apps',
    number: '03',
    title: 'Mobile Apps',
    description: 'Native iOS and Android performance with unified React Native cores, fluid gesture mechanics, and offline-first storage.',
    techList: ['React Native', 'Swift', 'Kotlin', 'SQLite', 'WebSockets'],
    slug: '/services/mobile-apps',
    colSpan: 'lg:col-span-5',
  },
  {
    id: 'seo',
    number: '04',
    title: 'SEO & Organic Systems',
    description: 'Algorithmic search dominance through semantic architecture, automated schema generation, and Core Web Vitals perfection.',
    techList: ['JSON-LD', 'SSR', 'Edge Cache', 'Core Vitals', 'Crawl Mesh'],
    slug: '/services/seo',
    colSpan: 'lg:col-span-4',
  },
  {
    id: 'marketing',
    number: '05',
    title: 'Marketing Systems',
    description: 'High-leverage conversion funnels, data-backed attribution pipelines, and automated multi-channel growth engines.',
    techList: ['Attribution', 'CDP', 'PostHog', 'A/B Testing', 'Events'],
    slug: '/services/marketing',
    colSpan: 'lg:col-span-3',
  },
  {
    id: 'design-brand',
    number: '06',
    title: 'Design & Brand Systems',
    description: 'Identities that command market authority, tokenized multi-platform design systems, and measured micro-interactions.',
    techList: ['Figma Tokens', 'Motion', 'Design Systems', '3D Marks', 'Typography'],
    slug: '/services/design-brand',
    colSpan: 'lg:col-span-5',
  },
];
