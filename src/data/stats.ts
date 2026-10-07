export interface StatItem {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
  description: string;
  offsetDesktop: string;
}

export const STATS: StatItem[] = [
  {
    value: 147,
    suffix: '',
    label: 'Systems shipped',
    description: 'Production releases since 2018',
    offsetDesktop: 'mt-0',
  },
  {
    value: 99.98,
    suffix: '%',
    decimals: 2,
    label: 'Fleet uptime',
    description: 'Rolling twelve-month average',
    offsetDesktop: 'lg:mt-[44px]',
  },
  {
    value: 6.4,
    suffix: '×',
    decimals: 1,
    label: 'Median ROI',
    description: 'Against engagement fee, first year',
    offsetDesktop: 'lg:mt-[88px]',
  },
  {
    value: 91,
    suffix: '%',
    label: 'Clients retained',
    description: 'Partners who extend past the first engagement',
    offsetDesktop: 'lg:mt-[132px]',
  },
];
