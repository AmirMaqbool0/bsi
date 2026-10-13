/**
 * Blog posts (/blog). Structured for an easy move to a CMS later.
 *
 * Editorial rules: practical, general guidance in BSi's voice. No invented statistics,
 * client names, results or quotes. These four posts are starter drafts — review before launch.
 */
export type BlogBlock =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'callout'; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: 'AI' | 'Engineering' | 'Growth' | 'Design';
  /** Illustrated thumbnail scene (components/blog/BlogThumb.tsx). */
  thumb: 'agents' | 'stack' | 'seo' | 'design';
  /** ISO date (YYYY-MM-DD). */
  published: string;
  author: string;
  body: BlogBlock[];
}

export const blogIntro = {
  eyebrow: 'Blog',
  title: ['Notes from', 'the build.'],
  copy: 'Practical thinking on AI, digital products, design and growth — what we’ve learned building systems for businesses, written for the people who run them.',
};

export const posts: BlogPost[] = [
  {
    slug: 'where-ai-agents-create-real-value',
    thumb: 'agents',
    title: 'Where AI agents create real value — and where they don’t',
    excerpt:
      'AI agents are most useful when they take on a clear, repeated task inside a real workflow. Here is how to tell a strong use case from an expensive experiment.',
    category: 'AI',
    published: '2026-10-13',
    author: 'BSi Innovation',
    body: [
      {
        type: 'p',
        text: 'Almost every business is being told it needs an AI agent. Some genuinely do. Others would get more from fixing a form, a process or a database first. The difference rarely comes down to the model — it comes down to the job you give it.',
      },
      { type: 'h2', text: 'Strong use cases share three traits' },
      {
        type: 'p',
        text: 'When we assess a potential agent, we look for the same pattern: a task that happens often, follows recognisable rules, and costs your team time or responsiveness when it is handled by hand.',
      },
      {
        type: 'list',
        items: [
          'It repeats. Booking appointments, answering the same product questions, qualifying inbound leads, collecting order details.',
          'It has boundaries. The agent can be told what it may answer, what it must never say, and when to hand over to a person.',
          'It connects to something. The value usually appears when the agent can check a calendar, read approved information or create a record — not when it only chats.',
        ],
      },
      { type: 'h2', text: 'Where agents struggle' },
      {
        type: 'p',
        text: 'Agents are a poor fit when the work depends on judgement that is hard to define, when the right answer changes case by case, or when a mistake carries serious consequences. Medical, legal and financial decisions belong with qualified people; an agent can collect information and route it, but it should not be the one deciding.',
      },
      {
        type: 'p',
        text: 'They also struggle when the underlying information is messy. If your team cannot agree on the current price list or opening hours, an agent will not resolve that — it will repeat the confusion faster.',
      },
      { type: 'h2', text: 'Design the handoff before the conversation' },
      {
        type: 'p',
        text: 'The most important part of an agent is often what happens when it cannot help. A good design says so honestly, captures the details the team will need, and routes the conversation to the right person. Customers are generally fine with an assistant that knows its limits; they are not fine with one that guesses.',
      },
      {
        type: 'callout',
        text: 'A useful test: if you can write down the steps a new employee would follow for the task, and list the questions they should escalate, you are probably looking at a good candidate for an agent.',
      },
      { type: 'h2', text: 'Start small, then widen' },
      {
        type: 'p',
        text: 'Begin with one channel and one workflow — for example, answering calls and booking appointments, or taking WhatsApp orders for a single menu. Measure what the agent handles, review the conversations it escalates, and refine the rules. Once that loop works, adding channels and integrations becomes a much safer decision.',
      },
      {
        type: 'p',
        text: 'AI is most valuable when it quietly removes repetitive work and gives your team better information. If an idea does neither, it may be worth solving the problem another way.',
      },
    ],
  },
  {
    slug: 'choosing-a-web-stack-you-wont-rebuild',
    thumb: 'stack',
    title: 'Choosing a web stack you won’t have to rebuild in two years',
    excerpt:
      'The right technology choice is the one your business can maintain, extend and hire for. A practical way to think about frameworks, content and hosting.',
    category: 'Engineering',
    published: '2026-10-13',
    author: 'BSi Innovation',
    body: [
      {
        type: 'p',
        text: 'Many rebuilds are not caused by bad code. They happen because the original stack was chosen for the launch, not for the years after it — and the business outgrew it. A few questions asked early can save a great deal of time and money later.',
      },
      { type: 'h2', text: 'Start from what the site needs to do' },
      {
        type: 'p',
        text: 'A marketing website, a customer portal and a subscription platform have very different requirements. Before comparing frameworks, write down what the system must support over the next few years:',
      },
      {
        type: 'list',
        items: [
          'Who updates the content, and how often?',
          'Which systems must it connect to — CRM, payments, booking, inventory?',
          'Will users log in, and will they have different roles?',
          'How important are search visibility and page speed to the business?',
          'Who will maintain it once it is live?',
        ],
      },
      { type: 'h2', text: 'Prefer widely used, well-documented tools' },
      {
        type: 'p',
        text: 'Mainstream frameworks with large communities tend to have better documentation, more integrations and a deeper pool of developers. That matters when you need to extend the system or change teams. A niche tool can be the right choice, but it should be a deliberate one.',
      },
      { type: 'h2', text: 'Separate content from code' },
      {
        type: 'p',
        text: 'If your marketing team needs a developer to change a headline, the system will slow the business down. A headless CMS, or a clearly structured content layer, lets non-technical people manage pages while developers keep control of design and performance.',
      },
      { type: 'h2', text: 'Plan for integrations from day one' },
      {
        type: 'p',
        text: 'Most growing businesses eventually connect their website to other tools. Choosing a stack that works comfortably with APIs — and keeping business logic out of fragile plugins — makes those connections far simpler when the time comes.',
      },
      {
        type: 'callout',
        text: 'Ask any proposed technology one question: if the person who built this left tomorrow, how hard would it be for someone else to continue?',
      },
      { type: 'h2', text: 'Performance and accessibility are not extras' },
      {
        type: 'p',
        text: 'Fast, accessible websites are easier to use, easier to rank and easier to maintain. They are much cheaper to build in from the start than to retrofit, so make them requirements rather than nice-to-haves.',
      },
      {
        type: 'p',
        text: 'There is no universally best stack. There is the stack that fits your requirements, your team and your plans — and that is worth agreeing on before the first line of code is written.',
      },
    ],
  },
  {
    slug: 'seo-is-architecture',
    thumb: 'seo',
    title: 'SEO is architecture, not an afterthought',
    excerpt:
      'Search visibility is shaped by how a site is structured, built and written — long before anyone adds keywords. What to get right at the foundation.',
    category: 'Growth',
    published: '2026-10-13',
    author: 'BSi Innovation',
    body: [
      {
        type: 'p',
        text: 'SEO is often treated as something that happens after launch: a plugin, a list of keywords, a few meta descriptions. By then, many of the decisions that matter most have already been made. Search engines reward sites that are easy to crawl, clearly organised and genuinely useful — and those qualities are designed in.',
      },
      { type: 'h2', text: 'Structure comes first' },
      {
        type: 'p',
        text: 'A clear information architecture helps people and search engines understand what you offer. Each important service, product or topic should have its own page with a clear purpose, and those pages should link to each other in a logical way.',
      },
      {
        type: 'list',
        items: [
          'One primary topic per page, matched to what people actually search for.',
          'Descriptive, stable URLs that reflect the structure of the site.',
          'Internal links that connect related pages and show what matters most.',
          'A sitemap and sensible navigation so nothing important is hidden.',
        ],
      },
      { type: 'h2', text: 'Technical health is the foundation' },
      {
        type: 'p',
        text: 'Slow pages, broken links, duplicate content and pages that cannot be crawled all work against you. Fast loading, valid HTML, correct canonical tags, structured data where it is accurate, and mobile-friendly layouts give your content a fair chance to be found.',
      },
      { type: 'h2', text: 'Write for intent, not for keywords' },
      {
        type: 'p',
        text: 'Behind every search is a question. Someone searching for a service usually wants to know what it is, whether it fits them, what it involves and how to get started. Pages that answer those questions clearly tend to perform better than pages written around a keyword list.',
      },
      {
        type: 'callout',
        text: 'Be wary of anyone who guarantees rankings. Search engines change, competitors improve, and results depend on many factors outside any one team’s control. What can be promised is a sound foundation and a disciplined process.',
      },
      { type: 'h2', text: 'Measure, then refine' },
      {
        type: 'p',
        text: 'Search performance improves over time through measurement: which pages are found, for which queries, and where visitors drop off. Tools such as Search Console show what is working and where content or structure needs attention.',
      },
      {
        type: 'p',
        text: 'Treat SEO as part of how the site is built and maintained, and it becomes a steady source of qualified visitors rather than a last-minute fix.',
      },
    ],
  },
  {
    slug: 'premium-design-is-a-conversion-strategy',
    thumb: 'design',
    title: 'Why premium design is a conversion strategy',
    excerpt:
      'Good design is not decoration. Clarity, consistency and attention to detail shape whether a visitor trusts you enough to take the next step.',
    category: 'Design',
    published: '2026-10-13',
    author: 'BSi Innovation',
    body: [
      {
        type: 'p',
        text: 'When people visit a website for the first time, they form an impression quickly — often before they have read a full sentence. That impression influences whether they keep reading, whether they trust what they read, and whether they get in touch. Design is how that impression is made.',
      },
      { type: 'h2', text: 'Premium means clear, not complicated' },
      {
        type: 'p',
        text: 'A premium experience is not about adding effects. It is about removing friction: a clear message, an obvious next step, comfortable reading and nothing that makes the visitor work harder than necessary. Restraint is usually what separates a polished site from a busy one.',
      },
      { type: 'h2', text: 'Consistency builds trust' },
      {
        type: 'p',
        text: 'Consistent typography, colour, spacing and tone signal that a business is organised and careful. When every page looks like it belongs to the same company, visitors spend less effort working out where they are and more on what you are offering. A design system makes that consistency sustainable as the site grows.',
      },
      { type: 'h2', text: 'Design the path, not just the page' },
      {
        type: 'p',
        text: 'Conversion happens across a journey: landing, understanding, comparing, deciding and acting. Good design maps that journey and makes each step easy.',
      },
      {
        type: 'list',
        items: [
          'Lead with what you do and who it is for.',
          'Show how it works before asking for commitment.',
          'Keep forms short and explain why each question is asked.',
          'Place calls to action where the decision is made, not only at the bottom.',
          'Make the experience work just as well on a phone.',
        ],
      },
      { type: 'h2', text: 'Honesty is part of the design' },
      {
        type: 'p',
        text: 'Inflated claims, stock testimonials and invented numbers can undermine trust the moment a visitor notices them. Real explanations, clear labels and genuine examples are more convincing over time — and they are easier to stand behind.',
      },
      {
        type: 'callout',
        text: 'A simple review question for any page: what does the visitor need to understand, believe and do here — and does every element help with one of those three?',
      },
      {
        type: 'p',
        text: 'Investing in design is investing in how clearly your business is understood. When that clarity improves, the people who should contact you find it easier to do so.',
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Reading time at ~220 words per minute (rounded up, minimum 1). */
export function readingMinutes(post: BlogPost) {
  const words = post.body
    .map((b) => (b.type === 'list' ? b.items.join(' ') : b.text))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 220));
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
