/** Hand-written parts of /llms.txt ({email}, {phone} and {whatsapp} are filled in). Pages and blog posts are added by app/llms.txt/route.ts. */
export const llmsIntro = `# BSi Innovation

> BSi Innovation is a software company and digital agency. We build websites, mobile apps, custom software and AI agents, then help them grow with SEO and digital marketing. Our team is based in Rahim Yar Khan, Pakistan, and works with startups and small to mid-size businesses in the United States, the UAE and worldwide.

Key facts:
- One team covers strategy, UI/UX design, web and app development, AI agents and automation, SEO, digital marketing and branding.
- AI products: BSi AI Receptionist, BSi WhatsApp Order Agent and BSi AI Customer Support Agent. We also build custom AI agents.
- Tech we use: Next.js, React, TypeScript, Node.js, React Native, Firebase, Stripe, AWS, OpenAI.
- Recent clients include Merqury Shipping LLC (Dubai) and 4 Aces Consultancy FZC (Sharjah).
- Contact: {email} · {phone} · {whatsapp} (call & WhatsApp)
- Start a project: https://bsinnovation.com/start-project`;

/** Nicer wording for known pages; any other page uses its own title and description. */
export const llmsPages: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Home',
    description:
      'Web and app development company and digital agency for startups and growing businesses.',
  },
  '/services': {
    title: 'Services',
    description:
      'Custom web and app development services, plus AI agents, SEO, digital marketing, UI/UX and branding.',
  },
  '/products': {
    title: 'AI Products',
    description:
      'AI receptionist, WhatsApp ordering agent for restaurants, AI customer support agent and custom AI agents.',
  },
  '/about': {
    title: 'About',
    description:
      "Who we are, how we work, where we're based and the clients we serve.",
  },
  '/start-project': {
    title: 'Start a Project',
    description:
      'Tell us about your project and get a quote.',
  },
};

export const llmsOfferings = `## Services

- [Custom Website Development](https://bsinnovation.com/services#web): Fast business websites, landing pages, web apps, customer portals and dashboards.
- [Custom Mobile App Development](https://bsinnovation.com/services#mobile): iPhone, Android and cross-platform apps, from plan to App Store and Google Play.
- [AI Agents & Business Automation](https://bsinnovation.com/services#ai): AI agents and workflows that work inside your CRM, calendar, inbox and WhatsApp.
- [Digital Marketing Services](https://bsinnovation.com/services#marketing): Social media marketing, Google and Meta ads, landing pages and tracking.
- [Small Business SEO Services](https://bsinnovation.com/services#seo): Technical SEO, on-page SEO, schema and content for Google and AI search.
- [UI/UX & Product Design](https://bsinnovation.com/services#design): User flows, interface design, design systems and clickable prototypes.
- [Branding & Brand Identity Design](https://bsinnovation.com/services#brand): Logos, brand guidelines and brand assets.
- [SaaS & E-commerce Development](https://bsinnovation.com/services#saas): SaaS platforms, subscription billing, Shopify and custom online stores.

## AI products

- [BSi AI Receptionist](https://bsinnovation.com/products#ai-receptionist): Answers business calls, books appointments and sends summaries to your team.
- [BSi WhatsApp Order Agent](https://bsinnovation.com/products#whatsapp-order-agent): Takes restaurant orders on WhatsApp and sends them to staff.
- [BSi AI Customer Support Agent](https://bsinnovation.com/products#customer-support-agent): Answers common questions from approved information and hands off to a person.
- [Custom AI Agents](https://bsinnovation.com/products#custom-ai): AI agents built around one business workflow, in any industry.`;

export const llmsOptional = `## Optional

- [Blog](https://bsinnovation.com/blog): All articles on AI, web development, design and growth.
- [LinkedIn](https://www.linkedin.com/company/bsinnovation)
- [Sitemap](https://bsinnovation.com/sitemap.xml)`;
