export interface ProcessStep {
  number: string;
  weekTag: string;
  title: string;
  description: string;
  marginLeftDesktop: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    weekTag: 'WEEKS 01–02',
    title: 'Audit, Scope & Architecture Lock',
    description:
      'We run an exhaustive technical audit across your stack, define schema contracts, lock latency constraints, and establish clear release criteria. Zero vague promises.',
    marginLeftDesktop: 'lg:ml-0',
  },
  {
    number: '02',
    weekTag: 'WEEKS 03–06',
    title: 'Design System & Foundation Engineering',
    description:
      'Tokenized design primitives, component blueprints, CI/CD harnesses, and initial data layer migrations built in parallel. You review live preview builds weekly.',
    marginLeftDesktop: 'lg:ml-[40px]',
  },
  {
    number: '03',
    weekTag: 'WEEKS 07–10',
    title: 'Core Build, AI Integrations & Instrumentation',
    description:
      'Production engineering of all critical flows, model inference pipelines, automated testing coverage, and telemetry hooks for real-time observability.',
    marginLeftDesktop: 'lg:ml-[80px]',
  },
  {
    number: '04',
    weekTag: 'WEEKS 11–12+',
    title: 'Hardening, Zero-Downtime Launch & Scale',
    description:
      'Stress testing, security review, edge-caching warmup, and zero-downtime cutover. Our engineers stay embedded post-launch to monitor fleet health and iterate.',
    marginLeftDesktop: 'lg:ml-[120px]',
  },
];
