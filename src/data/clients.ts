export interface Client {
  name: string;
  market: string;
}

export const CLIENTS: Client[] = [
  { name: 'Vanguard Systems', market: 'Fintech' },
  { name: 'Aether Health', market: 'HealthTech' },
  { name: 'OmniLogistics', market: 'Supply Chain' },
  { name: 'Kroma Studio', market: 'Creative Platforms' },
  { name: 'Nexus Energy', market: 'CleanTech' },
  { name: 'Synthetix AI', market: 'Enterprise AI' },
  { name: 'Hyperion Capital', market: 'Asset Mgmt' },
  { name: 'Cobalt Retail', market: 'E-commerce' },
  { name: 'Stratum Data', market: 'Analytics' },
  { name: 'Velocita Labs', market: 'Bioinformatics' },
];
