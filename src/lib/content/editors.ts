/** How /admin groups the editable content into pages and sections. */
import type { ContentKey } from './registry';

export interface EditorSection {
  title: string;
  keys: ContentKey[];
  /** Where the section is on the page, so the preview can scroll to it. */
  at?: string;
  note?: string;
  /** Its public page, when that differs from the editor's. */
  path?: string;
}

export interface EditorPage {
  id: string;
  title: string;
  /** The public page shown in the preview. */
  path: string;
  intro?: string;
  /** Nothing to see on the page itself, so no preview is offered. */
  noPreview?: boolean;
  sections: EditorSection[];
}

const section = (
  title: string,
  at: string | undefined,
  keys: ContentKey[],
  note?: string
): EditorSection => ({ title, at, keys, note });

export const pageEditors: EditorPage[] = [
  {
    id: 'home',
    title: 'Home',
    path: '/',
    sections: [
      section('Hero', '.hero', ['copy.home.hero', 'home.heroLabels']),
      section('The shift', '.statement', [
        'copy.home.brandStatement',
        'home.brandStatement',
      ]),
      section('Services', '.services', [
        'copy.home.services',
        'services.services',
      ]),
      section('Ecosystem', '.eco', [
        'copy.home.ecosystem',
        'home.ecosystemPhases',
        'solutions.ecosystemNodes',
      ]),
      section(
        'Selected work',
        '.work',
        ['copy.home.work'],
        'The projects themselves are under Content → Projects.'
      ),
      section('Technology', '.tech', [
        'copy.home.technology',
        'solutions.technologies',
      ]),
      section('AI agents', '.ai', [
        'copy.home.aiSection',
        'solutions.aiUseCases',
      ]),
      section('Industries', '.industries', [
        'copy.home.industries',
        'solutions.industries',
      ]),
      section('Process', '.process', [
        'copy.home.process',
        'company.processSteps',
      ]),
      section('Why BSi', '.why', [
        'copy.home.whyUs',
        'home.whyPillars',
        'company.principles',
      ]),
      section(
        'Numbers',
        '.impact',
        ['copy.home.impact'],
        'The numbers themselves are under Content → Numbers.'
      ),
      section(
        'Reviews',
        '.testimonials',
        ['copy.home.testimonials'],
        'The reviews themselves are under Content → Reviews.'
      ),
      section('About', '.about', ['copy.home.about', 'home.beliefs']),
      section('Enquiry form', '.contact', [
        'copy.home.contact',
        'home.contactForm',
      ]),
      section('FAQ', '.sv2-faq', ['faqs.home']),
      section('Closing banner', '.cta', ['copy.home.cta', 'home.ctaLabels']),
      section('Background pictures', undefined, ['home.homeImages']),
    ],
  },
  {
    id: 'services',
    title: 'Services',
    path: '/services',
    sections: [
      section('Hero', '.sv2-hero', [
        'servicesPage.servicesHero',
        'copy.services.servicesHero',
      ]),
      section('Introduction', '.sv2-intro', [
        'copy.services.servicesIntro',
        'servicesPage.servicesIntro',
      ]),
      section('Service chapters', '.sv2-catalog', [
        'servicesPage.serviceDetails',
        'copy.services.serviceChapter',
      ]),
      section('Find your starting point', '.sv2-needs', [
        'copy.services.needsSelector',
        'servicesPage.objectives',
      ]),
      section('Better together', '.sv2-flow', [
        'copy.services.ecosystemFlow',
        'servicesPage.ecosystemStages',
        'servicesPage.ecosystemExamples',
      ]),
      section('Delivery', '.sv2-process', [
        'copy.services.deliveryProcess',
        'servicesPage.deliverySteps',
      ]),
      section('In practice', '.sv2-proof', [
        'copy.services.projectProof',
        'servicesPage.proof',
      ]),
      section('FAQ', '.sv2-faq', ['faqs.services']),
      section('Closing banner', '.sv2-cta', ['copy.services.servicesCta']),
    ],
  },
  {
    id: 'products',
    title: 'Products',
    path: '/products',
    sections: [
      section('Hero', '.pd-hero', [
        'products.productsHero',
        'copy.products.productsHero',
      ]),
      section('What we offer', '.pd-pos', [
        'copy.products.productCatalog',
        'products.positioning',
      ]),
      section('Products', '.pd-block', [
        'products.products',
        'copy.products.productShowcase',
        'products.statusLabel',
      ]),
      section('Custom AI', '.pd-custom', [
        'copy.products.customAi',
        'products.customAi',
        'products.comparison',
      ]),
      section('Industry explorer', '.pd-ind', [
        'copy.products.industryExplorer',
        'products.industries',
      ]),
      section('Imagine your agent', '.pd-build', [
        'products.builder',
        'copy.products.agentBuilder',
      ]),
      section('Process and integrations', '.pd-how', [
        'copy.products.processIntegrations',
        'products.processSteps',
        'products.integrationCategories',
        'products.integrationFlow',
      ]),
      section('Why BSi', '.pd-why', [
        'copy.products.whyBsi',
        'products.whyBsi',
      ]),
      section('FAQ', '.sv2-faq', ['faqs.products']),
      section('Closing banner', '.pd-cta', ['copy.products.productsCta']),
    ],
  },
  {
    id: 'about',
    title: 'About',
    path: '/about',
    sections: [
      section('Hero', '.ab-hero', [
        'about.aboutHero',
        'copy.about.aboutHero',
        'about.heroTags',
      ]),
      section('Who we are', '.ab-intro', [
        'copy.about.aboutIntro',
        'about.whoWeAre',
      ]),
      section('The core idea', '.ab-core', [
        'copy.about.coreIdea',
        'about.coreIdea',
      ]),
      section('Our story', '.ab-story', [
        'copy.about.storySection',
        'about.storyChapters',
      ]),
      section('Why we exist', '.ab-why', [
        'copy.about.whyWeExist',
        'about.whyWeExist',
      ]),
      section('Ecosystem', '.ab-eco', [
        'copy.about.ecosystemSection',
        'about.aboutEcosystemNodes',
        'about.ecosystemFlow',
      ]),
      section('No silos', '.ab-silos', [
        'copy.about.silosSection',
        'about.silos',
      ]),
      section('How we think', '.ab-think', [
        'copy.about.philosophySection',
        'about.principles',
      ]),
      section('What we build', '.ab-build', [
        'copy.about.buildSection',
        'about.buildCategories',
      ]),
      section('AI with purpose', '.ab-ai', [
        'copy.about.aiPurpose',
        'about.aiPurpose',
      ]),
      section('Thinking', '.ab-tool', ['copy.about.thinkingStatement']),
      section('Process', '.ab-process', [
        'copy.about.processJourney',
        'about.aboutProcess',
      ]),
      section(
        'People',
        '.ab-people',
        ['copy.about.peopleSection', 'about.disciplines', 'about.culture'],
        'Team members are under Content → Team.'
      ),
      section(
        'Proof',
        '.ab-proof',
        ['copy.about.proofSection'],
        'Clients are under Content → Clients, numbers under Content → Numbers.'
      ),
      section('What makes us different', '.ab-diff', [
        'copy.about.whyBSi',
        'about.differentiators',
      ]),
      section('What we do', '.ab-campaign', [
        'copy.about.campaign',
        'about.campaign',
      ]),
      section('What’s next', '.ab-vision', [
        'copy.about.visionSection',
        'about.vision',
        'about.aboutImages',
      ]),
      section('FAQ', '.sv2-faq', ['faqs.about']),
      section('Closing banner', '.ab-cta', ['copy.about.aboutCta']),
    ],
  },
  {
    id: 'start-project',
    title: 'Start a Project',
    path: '/start-project',
    sections: [
      section('Introduction', '.iq-aside', [
        'inquiry.inquiryIntro',
        'copy.start.inquiryAside',
      ]),
      section('Steps', '.iq-panel', ['inquiry.inquirySteps']),
      section('Questions and answers', '.iq-panel', [
        'copy.start.inquirySteps',
        'inquiry.inquiryOptions',
      ]),
      section('Buttons and messages', '.iq-panel', [
        'copy.start.projectInquiry',
        'copy.start.inquiryControls',
      ]),
      section('After sending', undefined, ['copy.start.inquirySuccess']),
    ],
  },
  {
    id: 'blog-page',
    title: 'Blog page',
    path: '/blog',
    intro: 'The wording around your articles. The articles are under Articles.',
    sections: [
      section('Introduction', '.page__hero', ['blog.blogIntro']),
      section('Article list', '.blog-feature', ['copy.blog.listing']),
      section('Article pages', undefined, [
        'copy.blog.article',
        'copy.blog.articleCta',
      ]),
      section('Closing box', '.blog-cta', ['copy.blog.cta']),
    ],
  },
  {
    id: 'menu-footer',
    title: 'Menu and footer',
    path: '/',
    intro: 'Shown on every page.',
    sections: [
      section('Menu', '.navbar', ['site.navigation', 'copy.shared.navbar']),
      section('Footer', '.footer', ['copy.shared.footer']),
      section('Floating button', undefined, ['copy.shared.scrollChrome']),
      section('Page not found', undefined, ['copy.shared.notFound']),
    ],
  },
];

/** Lists that people think of as things rather than as part of one page. */
export const collectionEditors: EditorPage[] = [
  {
    id: 'projects',
    title: 'Projects',
    path: '/',
    intro: 'Shown in “Selected work” on the home page.',
    sections: [section('Projects', '.work', ['projects.projects'])],
  },
  {
    id: 'reviews',
    title: 'Reviews',
    path: '/',
    intro: 'Shown on the home page.',
    sections: [section('Reviews', '.testimonials', ['company.testimonials'])],
  },
  {
    id: 'numbers',
    title: 'Numbers',
    path: '/',
    intro:
      'Shown on the home and About pages. Only publish numbers you can prove.',
    sections: [section('Numbers', '.impact', ['company.companyStats'])],
  },
  {
    id: 'team',
    title: 'Team',
    path: '/about',
    intro: 'Shown on the About page.',
    sections: [section('Team', '.ab-people', ['about.team'])],
  },
  {
    id: 'clients',
    title: 'Clients',
    path: '/about',
    intro: 'Shown on the About page.',
    sections: [
      section('Recent clients', '.ab-proof', ['about.recentClients']),
      section('Client logos', '.ab-proof', ['about.clientLogos']),
    ],
  },
];

export const contactEditor: EditorPage = {
  id: 'contact',
  title: 'Contact details',
  path: '/',
  intro: 'Used everywhere on the website and in the data search engines read.',
  sections: [
    section('Contact and social media', '.footer', ['site.details']),
    section('Enquiry emails', undefined, ['site.enquiries']),
  ],
};

export const llmsEditor: EditorPage = {
  id: 'ai-assistants',
  title: 'AI assistants',
  path: '/llms.txt',
  noPreview: true,
  intro:
    'What ChatGPT and other AI tools read about your company, at /llms.txt. Pages and articles are added automatically.',
  sections: [section('Company summary', undefined, ['site.llms'])],
};

const seoSection = (title: string, path: string, key: ContentKey) => ({
  title,
  path,
  keys: [key],
});

export const seoEditor: EditorPage = {
  id: 'seo',
  title: 'SEO',
  path: '/',
  noPreview: true,
  intro:
    'What Google and social media show for each page. For articles and blog categories, edit them under Articles.',
  sections: [
    seoSection('Home', '/', 'seo.home'),
    seoSection('Services', '/services', 'seo.services'),
    seoSection('Products', '/products', 'seo.products'),
    seoSection('About', '/about', 'seo.about'),
    seoSection('Start a Project', '/start-project', 'seo.start-project'),
    seoSection('Blog', '/blog', 'seo.blog'),
  ],
};

export const allEditors = [
  ...pageEditors,
  ...collectionEditors,
  contactEditor,
  seoEditor,
  llmsEditor,
];

/** "Home → Hero", for the history list. */
export function placeOf(key: string): string {
  for (const page of allEditors) {
    const found = page.sections.find((s) => (s.keys as string[]).includes(key));
    if (found) {
      return page.title === found.title
        ? page.title
        : `${page.title} → ${found.title}`;
    }
  }
  return key;
}
