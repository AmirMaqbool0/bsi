export const services = [
  { number: '01', title: 'Web systems', short: 'Web', description: 'Fast, considered websites and web applications built around the way your business actually operates.', tags: ['Websites', 'Web apps', 'E-commerce'], image: '/images/services/web-dev.jpg' },
  { number: '02', title: 'Mobile products', short: 'Apps', description: 'Mobile experiences with a clear product logic, from early prototype through launch and iteration.', tags: ['iOS', 'Android', 'Product design'], image: '/images/services/mobile-apps.jpg' },
  { number: '03', title: 'AI solutions', short: 'AI', description: 'Useful agents, automation and intelligent workflows designed around a specific business bottleneck.', tags: ['AI agents', 'Automation', 'Business AI'], image: '/images/services/ai-solutions.jpg' },
  { number: '04', title: 'Growth systems', short: 'Marketing', description: 'Digital marketing infrastructure that connects awareness, acquisition, conversion and measurement.', tags: ['Campaigns', 'Analytics', 'Conversion'] },
  { number: '05', title: 'Search advantage', short: 'SEO', description: 'Search visibility built into information architecture, content and technical performance from the start.', tags: ['Technical SEO', 'Content', 'Performance'] },
  { number: '06', title: 'Interface design', short: 'UI/UX', description: 'Clear customer journeys and high-fidelity interaction design for product teams and growing brands.', tags: ['UX strategy', 'UI design', 'Design systems'] },
  { number: '07', title: 'Brand identity', short: 'Brand', description: 'Identity systems that make a serious offering feel precise, recognizable and ready to scale.', tags: ['Identity', 'Creative direction', 'Campaigns'] },
  { number: '08', title: 'SaaS platforms', short: 'SaaS', description: 'From idea validation to a scalable customer experience, aligned with your product and revenue model.', tags: ['MVP', 'Platform', 'Operations'] },
];

export const ecosystem = [
  ['01', 'Strategy', 'Positioning, scope and the critical path.'], ['02', 'Experience', 'Journeys and interfaces that make complex things clear.'],
  ['03', 'Engineering', 'Web, apps and products made for the real world.'], ['04', 'Intelligence', 'AI workflows designed around useful outcomes.'],
  ['05', 'Growth', 'Acquisition, search and measurement connected.'], ['06', 'Identity', 'A brand system that carries the product forward.'],
  ['07', 'Operations', 'Tools and automation that remove friction.'], ['08', 'Evolution', 'A partner for the next release, launch or shift.'],
] as const;

export const industries = ['Healthcare', 'E-commerce', 'Hospitality', 'Professional services', 'Real estate', 'Education', 'Logistics', 'Food & retail', 'SaaS companies'];

export const process = [
  ['01', 'Find the leverage', 'We frame the opportunity, confirm the outcomes that matter, and turn the brief into a focused system.'],
  ['02', 'Make it tangible', 'Strategy turns into structure, interaction and a design direction your team can react to.'],
  ['03', 'Build the system', 'We ship the web, product, automation or growth work in clear, reviewable stages.'],
  ['04', 'Keep momentum', 'Launch is the first useful checkpoint. We use what we learn to improve the next move.'],
] as const;

export const proofSlots = [
  ['01', 'Verified outcomes', 'Add an approved delivery metric or result before publishing.'],
  ['02', 'Client perspective', 'Add a cleared client quote, name and role before publishing.'],
  ['03', 'Case study detail', 'Add a project story and approved screenshots when available.'],
] as const;
