export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  href: string;
  image: string;
  badge: string;
  actionLabel: string;
  bentoSpan: {
    lg: string;
  };
}

export const DIGITAL_SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web',
    number: '01',
    title: 'Web',
    tagline: 'Web Architecture',
    description:
      'High-performance web applications, edge runtime performance, sub-second transitions, and responsive multi-platform interfaces built for scale.',
    tags: ['Next.js 15', 'React 19', 'Edge Caching', 'TypeScript'],
    href: '/services/web',
    image: '/images/services/web-dev.jpg',
    badge: 'Next.js 15 // Edge Runtime',
    actionLabel: 'Explore Web Architecture',
    bentoSpan: {
      lg: 'lg:col-span-2',
    },
  },
  {
    id: 'apps',
    number: '02',
    title: 'Apps',
    tagline: 'Mobile Engineering',
    description:
      'Cross-platform iOS and Android applications with fluid 120fps gesture animations, offline persistence, and seamless native hardware integration.',
    tags: ['React Native', 'Swift', 'Kotlin', '120Hz Fluid UI'],
    href: '/services/apps',
    image: '/images/services/mobile-apps.jpg',
    badge: 'Fluid Native // 120Hz',
    actionLabel: 'Explore Native Apps',
    bentoSpan: {
      lg: 'lg:col-span-1',
    },
  },
  {
    id: 'ai-solutions',
    number: '03',
    title: 'AI Solutions',
    tagline: 'Intelligent Systems',
    description:
      'Custom LLM orchestration, autonomous multi-agent pipelines, retrieval-augmented generation (RAG), and high-throughput real-time model inference.',
    tags: ['Custom LLMs', 'Autonomous Agents', 'Vector Indexing', 'RAG Pipelines'],
    href: '/services/ai-solutions',
    image: '/images/services/ai-solutions.jpg',
    badge: 'Autonomous Agents // Sub-100ms',
    actionLabel: 'Explore Intelligent Systems',
    bentoSpan: {
      lg: 'lg:col-span-1',
    },
  },
  {
    id: 'seo',
    number: '04',
    title: 'SEO',
    tagline: 'Search Architecture',
    description:
      'Programmatic search optimization, automated schema indexing, Core Web Vitals excellence, and structural crawlability that drives compounding organic reach.',
    tags: ['Programmatic SEO', 'Core Web Vitals', 'Schema JSON-LD', 'High-Freq Index'],
    href: '/services/seo',
    image: '/images/services/seo-edge.jpg',
    badge: 'Programmatic // Core Web Vitals',
    actionLabel: 'Explore Search Architecture',
    bentoSpan: {
      lg: 'lg:col-span-2',
    },
  },
  {
    id: 'marketing',
    number: '05',
    title: 'Marketing',
    tagline: 'Growth & Telemetry',
    description:
      'Data-driven acquisition loops, multi-touch attribution telemetry, conversion rate optimization (CRO), and omni-channel engagement funnels.',
    tags: ['Attribution Engine', 'Growth Loops', 'CRO Telemetry', 'Conversion Funnels'],
    href: '/services/marketing',
    image: '/images/services/marketing.jpg',
    badge: 'Attribution Loops // CRO',
    actionLabel: 'Explore Growth Telemetry',
    bentoSpan: {
      lg: 'lg:col-span-2',
    },
  },
  {
    id: 'design',
    number: '06',
    title: 'Design',
    tagline: 'Design Systems',
    description:
      'Scalable design tokens, WCAG 2.2 AA accessible typography scales, motion design primitives, and unified design language platforms.',
    tags: ['Design Tokens', 'Figma Systems', 'Micro-Interactions', 'Typography Scales'],
    href: '/services/design',
    image: '/images/services/design-brand.jpg',
    badge: 'Design Tokens // Systems',
    actionLabel: 'Explore Design Systems',
    bentoSpan: {
      lg: 'lg:col-span-1',
    },
  },
];
