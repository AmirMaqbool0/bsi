export interface WorkProject {
  id: string;
  widthDesktop: number; // 540, 390, 640, 430, 560
  category: string;
  title: string;
  clientYear: string;
  result: string;
  resultLabel: string;
  accentGradient: string;
  svgType: 'neural' | 'mobile' | 'dashboard' | 'chart' | 'brand';
}

export const SELECTED_WORK: WorkProject[] = [
  {
    id: 'aether-health-intelligence',
    widthDesktop: 540,
    category: 'AI & Healthcare',
    title: 'Autonomous Clinical Intelligence Core',
    clientYear: 'Aether Health · 2024',
    result: '4.8×',
    resultLabel: 'Diagnostic throughput',
    accentGradient: 'from-[#EBF3FB] via-[#F2F7FD] to-[#DFEAF8]',
    svgType: 'neural',
  },
  {
    id: 'vanguard-fintech',
    widthDesktop: 390,
    category: 'Web Platform',
    title: 'High-Frequency Asset Engine',
    clientYear: 'Vanguard Systems · 2024',
    result: '18ms',
    resultLabel: 'P99 execution latency',
    accentGradient: 'from-[#EDF4FC] via-[#F6F9FD] to-[#E3EDF9]',
    svgType: 'dashboard',
  },
  {
    id: 'omnilogistics-global',
    widthDesktop: 640,
    category: 'Mobile & IoT',
    title: 'Real-Time Fleet Orchestration',
    clientYear: 'OmniLogistics · 2023',
    result: '99.99%',
    resultLabel: 'System uptime in field',
    accentGradient: 'from-[#EAF2FB] via-[#F0F6FD] to-[#DCE8F7]',
    svgType: 'mobile',
  },
  {
    id: 'kroma-brand-platform',
    widthDesktop: 430,
    category: 'Design & SEO',
    title: 'Multi-Market Design System & Engine',
    clientYear: 'Kroma Studio · 2023',
    result: '+340%',
    resultLabel: 'Organic enterprise leads',
    accentGradient: 'from-[#EEF5FC] via-[#F8FBFE] to-[#E4EFF9]',
    svgType: 'brand',
  },
  {
    id: 'nexus-cleantech-grid',
    widthDesktop: 560,
    category: 'Intelligent Systems',
    title: 'Predictive Renewable Load Dispatch',
    clientYear: 'Nexus Energy · 2022',
    result: '1.2GW',
    resultLabel: 'Managed load capacity',
    accentGradient: 'from-[#E8F1FA] via-[#EFF6FC] to-[#D9E6F6]',
    svgType: 'chart',
  },
];
