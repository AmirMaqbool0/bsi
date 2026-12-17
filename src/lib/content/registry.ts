/**
 * Everything that can be edited in /admin: the defaults (from src/content) and the rules that
 * keep edits safe. How the dashboard groups it is in editors.ts.
 *
 * To make something new editable: export it from src/content, add it to `defaults` (and to
 * `rules` if it needs any), put its key in a section in editors.ts, and read it with
 * useContent() or, on the server, getContent(). Public components only import the types.
 */
import * as about from '@/content/about';
import { blogIntro } from '@/content/blog';
import * as company from '@/content/company';
import * as aboutCopy from '@/content/copy/about';
import * as blogCopy from '@/content/copy/blog';
import * as homeCopy from '@/content/copy/home';
import * as productsCopy from '@/content/copy/products';
import * as servicesCopy from '@/content/copy/services';
import * as sharedCopy from '@/content/copy/shared';
import * as startCopy from '@/content/copy/start';
import { faqs } from '@/content/faqs';
import { llmsIntro, llmsOfferings } from '@/content/llms';
import * as home from '@/content/home';
import * as inquiry from '@/content/inquiry';
import * as products from '@/content/products';
import { projects } from '@/content/projects';
import { seo } from '@/content/seo';
import { services } from '@/content/services';
import * as servicesPage from '@/content/servicesPage';
import * as solutions from '@/content/solutions';
import { enquiryDetails, navigation, siteDetails } from '@/config/site';
import { conform, isObject, type Rule, type Rules } from './rules';

export const defaults = {
  'site.details': siteDetails,
  'site.navigation': navigation,
  'site.enquiries': enquiryDetails,
  'site.llms': { intro: llmsIntro, offerings: llmsOfferings },
  'copy.shared.navbar': sharedCopy.navbarCopy,
  'copy.shared.footer': sharedCopy.footerCopy,
  'copy.shared.scrollChrome': sharedCopy.scrollChromeCopy,
  'copy.shared.notFound': sharedCopy.notFoundCopy,

  'seo.home': seo.home,
  'seo.services': seo.services,
  'seo.products': seo.products,
  'seo.about': seo.about,
  'seo.blog': seo.blog,
  'seo.start-project': seo['start-project'],

  'home.heroLabels': home.heroLabels,
  'home.brandStatement': home.brandStatement,
  'home.ecosystemPhases': home.ecosystemPhases,
  'home.whyPillars': home.whyPillars,
  'home.beliefs': home.beliefs,
  'home.ctaLabels': home.ctaLabels,
  'home.contactForm': home.contactForm,
  'home.homeImages': home.homeImages,
  'copy.home.hero': homeCopy.heroCopy,
  'copy.home.brandStatement': homeCopy.brandStatementCopy,
  'copy.home.services': homeCopy.servicesCopy,
  'copy.home.ecosystem': homeCopy.ecosystemCopy,
  'copy.home.work': homeCopy.workCopy,
  'copy.home.technology': homeCopy.technologyCopy,
  'copy.home.aiSection': homeCopy.aiSectionCopy,
  'copy.home.industries': homeCopy.industriesCopy,
  'copy.home.process': homeCopy.processCopy,
  'copy.home.whyUs': homeCopy.whyUsCopy,
  'copy.home.impact': homeCopy.impactCopy,
  'copy.home.testimonials': homeCopy.testimonialsCopy,
  'copy.home.about': homeCopy.aboutCopy,
  'copy.home.contact': homeCopy.contactCopy,
  'copy.home.cta': homeCopy.ctaCopy,
  'company.companyStats': company.companyStats,
  'company.testimonials': company.testimonials,
  'company.principles': company.principles,
  'company.processSteps': company.processSteps,
  'services.services': services,
  'projects.projects': projects,
  'solutions.industries': solutions.industries,
  'solutions.technologies': solutions.technologies,
  'solutions.aiUseCases': solutions.aiUseCases,
  'solutions.ecosystemNodes': solutions.ecosystemNodes,

  'servicesPage.servicesHero': servicesPage.servicesHero,
  'servicesPage.servicesIntro': servicesPage.servicesIntro,
  'servicesPage.serviceDetails': servicesPage.serviceDetails,
  'servicesPage.objectives': servicesPage.objectives,
  'servicesPage.ecosystemStages': servicesPage.ecosystemStages,
  'servicesPage.ecosystemExamples': servicesPage.ecosystemExamples,
  'servicesPage.deliverySteps': servicesPage.deliverySteps,
  'servicesPage.proof': servicesPage.proof,
  'copy.services.servicesHero': servicesCopy.servicesHeroCopy,
  'copy.services.servicesIntro': servicesCopy.servicesIntroCopy,
  'copy.services.serviceChapter': servicesCopy.serviceChapterCopy,
  'copy.services.needsSelector': servicesCopy.needsSelectorCopy,
  'copy.services.ecosystemFlow': servicesCopy.ecosystemFlowCopy,
  'copy.services.deliveryProcess': servicesCopy.deliveryProcessCopy,
  'copy.services.projectProof': servicesCopy.projectProofCopy,
  'copy.services.servicesCta': servicesCopy.servicesCtaCopy,

  'products.productsHero': products.productsHero,
  'products.positioning': products.positioning,
  'products.statusLabel': products.statusLabel,
  'products.products': products.products,
  'products.customAi': products.customAi,
  'products.comparison': products.comparison,
  'products.industries': products.industries,
  'products.builder': products.builder,
  'products.processSteps': products.processSteps,
  'products.integrationCategories': products.integrationCategories,
  'products.integrationFlow': products.integrationFlow,
  'products.whyBsi': products.whyBsi,
  'copy.products.productsHero': productsCopy.productsHeroCopy,
  'copy.products.productCatalog': productsCopy.productCatalogCopy,
  'copy.products.productShowcase': productsCopy.productShowcaseCopy,
  'copy.products.customAi': productsCopy.customAiCopy,
  'copy.products.industryExplorer': productsCopy.industryExplorerCopy,
  'copy.products.agentBuilder': productsCopy.agentBuilderCopy,
  'copy.products.processIntegrations': productsCopy.processIntegrationsCopy,
  'copy.products.whyBsi': productsCopy.whyBsiCopy,
  'copy.products.productsCta': productsCopy.productsCtaCopy,

  'about.aboutHero': about.aboutHero,
  'about.heroTags': about.heroTags,
  'about.whoWeAre': about.whoWeAre,
  'about.coreIdea': about.coreIdea,
  'about.storyChapters': about.storyChapters,
  'about.whyWeExist': about.whyWeExist,
  'about.aboutEcosystemNodes': about.aboutEcosystemNodes,
  'about.ecosystemFlow': about.ecosystemFlow,
  'about.silos': about.silos,
  'about.principles': about.principles,
  'about.buildCategories': about.buildCategories,
  'about.aiPurpose': about.aiPurpose,
  'about.aboutProcess': about.aboutProcess,
  'about.team': about.team,
  'about.disciplines': about.disciplines,
  'about.culture': about.culture,
  'about.clientLogos': about.clientLogos,
  'about.recentClients': about.recentClients,
  'about.differentiators': about.differentiators,
  'about.campaign': about.campaign,
  'about.vision': about.vision,
  'about.aboutImages': about.aboutImages,
  'copy.about.aboutHero': aboutCopy.aboutHeroCopy,
  'copy.about.aboutIntro': aboutCopy.aboutIntroCopy,
  'copy.about.coreIdea': aboutCopy.coreIdeaCopy,
  'copy.about.storySection': aboutCopy.storySectionCopy,
  'copy.about.whyWeExist': aboutCopy.whyWeExistCopy,
  'copy.about.ecosystemSection': aboutCopy.ecosystemSectionCopy,
  'copy.about.silosSection': aboutCopy.silosSectionCopy,
  'copy.about.philosophySection': aboutCopy.philosophySectionCopy,
  'copy.about.buildSection': aboutCopy.buildSectionCopy,
  'copy.about.aiPurpose': aboutCopy.aiPurposeCopy,
  'copy.about.thinkingStatement': aboutCopy.thinkingStatementCopy,
  'copy.about.processJourney': aboutCopy.processJourneyCopy,
  'copy.about.peopleSection': aboutCopy.peopleSectionCopy,
  'copy.about.proofSection': aboutCopy.proofSectionCopy,
  'copy.about.whyBSi': aboutCopy.whyBSiCopy,
  'copy.about.campaign': aboutCopy.campaignCopy,
  'copy.about.visionSection': aboutCopy.visionSectionCopy,
  'copy.about.aboutCta': aboutCopy.aboutCtaCopy,

  'inquiry.inquiryIntro': inquiry.inquiryIntro,
  'inquiry.inquirySteps': inquiry.inquirySteps,
  'inquiry.inquiryOptions': inquiry.inquiryOptions,
  'copy.start.inquiryAside': startCopy.inquiryAsideCopy,
  'copy.start.inquirySteps': startCopy.inquiryStepsCopy,
  'copy.start.inquiryControls': startCopy.inquiryControlsCopy,
  'copy.start.projectInquiry': startCopy.projectInquiryCopy,
  'copy.start.inquirySuccess': startCopy.inquirySuccessCopy,

  'blog.blogIntro': blogIntro,
  'copy.blog.listing': blogCopy.listingCopy,
  'copy.blog.article': blogCopy.articleCopy,
  'copy.blog.cta': blogCopy.blogCtaCopy,
  'copy.blog.articleCta': blogCopy.articleCtaCopy,

  'faqs.home': faqs.home,
  'faqs.services': faqs.services,
  'faqs.products': faqs.products,
  'faqs.about': faqs.about,
};

export type ContentKey = keyof typeof defaults;
export type ContentValue<K extends ContentKey> = (typeof defaults)[K];
export const contentKeys = Object.keys(defaults) as ContentKey[];
export const isContentKey = (key: string): key is ContentKey =>
  Object.prototype.hasOwnProperty.call(defaults, key);

/* ---------- Rules ---------- */

const list = (min = 1, max?: number): Rule => ({ grow: { min, max } });
const choices = (labels: Record<string, string>) =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));

const TITLE_PARTS: Rule = {
  help: 'The last part is shown in the silver highlight style.',
};
const faqRules: Rules = {
  items: { ...list(1, 40), label: 'Questions' },
  titleAccent: { optional: true },
  intro: { optional: true },
};
const seoRules: Rules = {
  title: { label: 'Title in Google', meter: 'title' },
  description: {
    type: 'long',
    label: 'Description in Google',
    meter: 'description',
  },
  image: { type: 'image', label: 'Share image' },
  imageAlt: { label: 'Share image description' },
};

const rules: Partial<Record<ContentKey, Rules>> = {
  'site.details': {
    'contact.email': { type: 'email', label: 'Email shown on the website' },
    'contact.phone': {
      type: 'phone',
      label: 'Phone (calls)',
      help: 'With the country code, e.g. +92-68-5877166. Leave empty to hide it.',
    },
    'contact.whatsapp': {
      type: 'phone',
      label: 'WhatsApp number',
      help: 'With the country code, e.g. +971 50 123 4567. Leave empty to hide it.',
    },
    'contact.location': { help: 'Leave empty to hide it.' },
    googleBusiness: {
      help: 'Keep the name, phone and address the same as on your Google listing.',
    },
    'googleBusiness.url': { label: 'Google Business link (footer)' },
    'googleBusiness.mapsUrl': {
      type: 'link',
      label: 'Google Maps link (for search engines)',
    },
    socials: {
      ...list(1, 10),
      label: 'Social media',
      help: 'Profiles with an empty link are hidden.',
    },
    'socials.*.url': { type: 'link', label: 'Profile link' },
    'socials.*.label': { label: 'Name' },
  },
  'site.navigation': { '': { ...list(1, 6), label: 'Menu links' } },
  'site.enquiries': {
    email: {
      type: 'email',
      label: 'Send enquiries to',
      help: 'After changing this, send yourself a test enquiry: FormSubmit emails an activation link to a new address, and nothing is delivered there until it is clicked.',
    },
  },

  'site.llms': {
    intro: {
      type: 'long',
      label: 'Introduction',
      help: '{email}, {phone} and {whatsapp} are replaced by your contact details.',
    },
    offerings: { type: 'long', label: 'Services and products' },
  },

  'home.heroLabels': {
    '': {
      label: 'Names around the logo',
      help: 'The animation has eight places.',
    },
  },
  'home.brandStatement': {
    words: { label: 'Changing words' },
    statement: { type: 'long' },
  },
  'home.ecosystemPhases': { '': { label: 'Phases' } },
  'home.whyPillars': { '': { label: 'Large words' } },
  'home.beliefs': { '': { ...list(2, 8), label: 'Statements' } },
  'home.ctaLabels': { '': { label: 'Floating labels' } },
  'home.contactForm': {
    steps: { label: 'Step names' },
    build: { ...list(2, 12), label: 'Answers: what are you building' },
    goals: { ...list(2, 10), label: 'Answers: goal' },
    budgets: { ...list(2, 10), label: 'Answers: budget' },
    timelines: { ...list(2, 10), label: 'Answers: timeline' },
  },
  'home.homeImages': {
    ai: { type: 'image', label: 'Background of “AI agents”' },
    about: { type: 'image', label: 'Background of “About”' },
  },
  'company.companyStats': {
    '': { ...list(2, 8), label: 'Numbers' },
    '*.value': { label: 'Number' },
    '*.suffix': { label: 'Sign after the number' },
    '*.placeholder': { hidden: true },
  },
  'company.testimonials': {
    '': {
      ...list(1, 30),
      label: 'Reviews',
      help: 'Only publish reviews from real clients who agreed to it.',
      extra: { role: '', company: '', service: '' },
    },
    '*.quote': { type: 'long', label: 'Review' },
    '*.role': { optional: true, label: 'Job title' },
    '*.company': { optional: true },
    '*.service': { optional: true, label: 'Service (small tag)' },
    '*.placeholder': { hidden: true },
  },
  'company.principles': { '': { label: 'Principles' } },
  'company.processSteps': { '': { label: 'Steps' } },
  'services.services': {
    '': {
      label: 'Services',
      help: 'Also used in the footer, the moving text under the hero, and Google’s data. Each service has its own animated picture, so the number of services is fixed.',
    },
    '*.kicker': { label: 'Small line above the title' },
    '*.outcomes': list(1, 6),
    '*.capabilities': list(1, 10),
  },
  'projects.projects': {
    '': {
      ...list(1, 20),
      label: 'Projects',
      help: 'Only show clients who agreed to be named.',
      extra: { url: '', cover: '' },
    },
    '*.client': { hidden: true },
    '*.url': {
      type: 'link',
      label: 'Live website link',
      optional: true,
      help: 'Shows “Visit live site” when filled in.',
    },
    '*.services': { ...list(1, 8), label: 'Tags' },
    '*.year': { hidden: true },
    '*.challenge': { hidden: true },
    '*.approach': { hidden: true, grow: { min: 0 } },
    '*.deliverables': { hidden: true, grow: { min: 0 } },
    '*.stack': { hidden: true, grow: { min: 0 } },
    '*.results': {
      ...list(0, 4),
      label: 'Result',
      item: { value: '', label: '' },
      help: 'The first one is shown when the project has no website link.',
    },
    '*.visual': {
      hidden: false,
      label: 'Animated picture (used when there is no cover image)',
      options: choices({
        saas: 'Dashboard',
        commerce: 'Marketing charts',
        health: 'Website',
        'ai-reception': 'AI assistant',
        restaurant: 'Mobile app',
      }),
    },
    '*.cover': { type: 'image', label: 'Cover image', optional: true },
    '*.placeholder': { label: 'Show the “Capability study” badge' },
  },
  'solutions.industries': {
    '': { ...list(3, 14), label: 'Industries' },
    '*.pitch': { label: 'Description', type: 'long' },
    '*.builds': { ...list(1, 6), label: 'What we build' },
    '*.ui': { label: 'Example screen' },
    '*.ui.app': { label: 'App name' },
    '*.ui.chart': {
      options: choices({ line: 'Line', bars: 'Bars', ring: 'Ring' }),
    },
    '*.ui.metrics': { label: 'Numbers on the screen' },
    '*.ui.rows': { label: 'List on the screen' },
    '*.ui.rows.*.meta': { label: 'Detail' },
  },
  'solutions.technologies': {
    '': {
      ...list(6, 14),
      label: 'Technologies',
      help: 'Known names get their logo automatically; others show the short code.',
    },
    '*.mono': { label: 'Short code (2 letters)' },
    '*.group': { label: 'Group' },
  },
  'solutions.aiUseCases': {
    '': { ...list(2, 10), label: 'Examples' },
    '*.user': { label: 'Customer says', type: 'long' },
    '*.steps': { ...list(1, 5), label: 'What the AI does' },
    '*.reply': { label: 'AI replies', type: 'long' },
    '*.systems': {
      label: 'Connected tools',
      options: solutions.aiSystems.map((value) => ({ value, label: value })),
    },
  },
  'solutions.ecosystemNodes': {
    '': { label: 'Names in the diagram' },
    '*.phase': { hidden: true },
  },

  'servicesPage.servicesHero': { title: { label: 'Title lines' } },
  'servicesPage.servicesIntro': {
    statement: { label: 'Statement', ...TITLE_PARTS },
    copy: { ...list(1, 5), label: 'Paragraphs' },
    'copy.*': { type: 'long' },
    pillars: { label: 'Words' },
  },
  'servicesPage.serviceDetails': {
    '': {
      label: 'Service chapters',
      help: 'Each chapter has its own animated picture, so the number of chapters is fixed.',
    },
    '*.short': { label: 'Name in the page index' },
    '*.positioning': { type: 'long', label: 'Introduction' },
    '*.capabilities': { ...list(1, 16), label: 'What we deliver' },
    '*.methods': { ...list(1, 12), label: 'Tools & methods' },
    '*.cta': { label: 'Button' },
  },
  'servicesPage.objectives': {
    '': { ...list(3, 14), label: 'Goals' },
    '*.label': { label: 'Goal' },
    '*.primary': {
      label: 'Recommended services',
      options: services.map((s) => ({ value: s.id, label: s.title })),
    },
    '*.supporting': { ...list(0, 8), label: 'Often supported by' },
  },
  'servicesPage.ecosystemStages': { '': { label: 'Stages' } },
  'servicesPage.ecosystemExamples': {
    '': { ...list(1, 6), label: 'Example projects' },
    '*.label': { label: 'Name' },
    '*.stages': {
      label: 'Stages used',
      options: servicesPage.ecosystemStages.map((s) => ({
        value: s.id,
        label: s.label,
      })),
    },
  },
  'servicesPage.deliverySteps': { '': { label: 'Steps' } },
  'servicesPage.proof': {
    '': { ...list(1, 9), label: 'Projects shown' },
    '*.project': {
      type: 'project',
      label: 'Project',
      help: 'The picture and badge come from this project (Content → Projects).',
    },
    '*.services': { ...list(1, 6), label: 'Tags' },
  },

  'products.productsHero': {
    displayLine: { label: 'Large title lines' },
    flows: { hidden: true },
  },
  'products.positioning': { title: TITLE_PARTS },
  'products.statusLabel': { '': { label: 'Product badges' } },
  'products.products': {
    '': {
      label: 'Products',
      help: 'Each product has its own animated demo, so the number of products is fixed.',
    },
    '*.nav': { label: 'Name in the page index' },
    '*.status': { label: 'Badge', options: choices(products.statusLabel) },
    '*.channels': list(1, 6),
    '*.headline': TITLE_PARTS,
    '*.capabilities': { ...list(1, 20), label: 'What it does' },
    '*.capabilities.*.integration': {
      label: 'Depends on integration (adds *)',
    },
    '*.benefits': list(1, 12),
    '*.industries': { ...list(1, 16), label: 'Built for' },
    '*.steps': { ...list(2, 10), label: 'Workflow steps' },
    '*.primaryCta': { label: 'Main button' },
    '*.secondaryCta': { label: 'Second button' },
  },
  'products.customAi': {
    title: TITLE_PARTS,
    areas: { ...list(2, 20), label: 'What agents can help with' },
  },
  'products.comparison': { '': { label: 'Comparison table' } },
  'products.industries': {
    '': { ...list(3, 30), label: 'Industries' },
    '*.scene': {
      hidden: false,
      label: 'Animated picture',
      options: choices({
        appointment: 'Appointment',
        order: 'Order',
        property: 'Property',
        shop: 'Shop',
        course: 'Course',
        shipment: 'Shipment',
        lead: 'Lead',
        knowledge: 'Knowledge base',
        ticket: 'Support ticket',
        schedule: 'Schedule',
      }),
    },
    '*.challenges': list(1, 6),
    '*.agents': { ...list(1, 8), label: 'Possible AI agents' },
    '*.agents.*.kind': {
      label: 'Type',
      options: choices({ product: 'Ready product', custom: 'Custom build' }),
    },
    '*.message': { label: 'Example chat' },
    '*.card': { label: 'Example card' },
    '*.card.rows': { ...list(1, 5), label: 'Lines (name and value)' },
    '*.workflow': list(2, 6),
    '*.integrations': list(1, 8),
    '*.benefits': list(1, 6),
    '*.note': { optional: true, label: 'Small note' },
  },
  'products.builder': {
    title: TITLE_PARTS,
    goals: { ...list(2, 16), label: 'Answers: improve' },
    channels: { ...list(2, 12), label: 'Answers: where' },
    systems: { ...list(2, 12), label: 'Answers: systems' },
    startingPoint: { label: 'Suggested starting point per answer' },
  },
  'products.processSteps': { '': { label: 'Steps' } },
  'products.integrationCategories': { '': { ...list(4, 14), label: 'Tools' } },
  'products.integrationFlow': { '': { label: 'Example flow' } },
  'products.whyBsi': { '': { ...list(2, 12), label: 'Reasons' } },

  'about.aboutHero': { displayLine: { label: 'Large title lines' } },
  'about.heroTags': { '': { label: 'Floating words' } },
  'about.whoWeAre': {
    statement: { type: 'long' },
    paragraphs: list(1, 6),
    'paragraphs.*': { type: 'long' },
    disciplines: { label: 'Words' },
  },
  'about.coreIdea': {
    intro: { label: 'Opening words' },
    steps: { label: 'Steps' },
  },
  'about.storyChapters': { '': { label: 'Chapters' } },
  'about.whyWeExist': { resolution: { label: 'Closing line', type: 'long' } },
  'about.aboutEcosystemNodes': { '': { label: 'Names in the diagram' } },
  'about.ecosystemFlow': { '': { label: 'Flow' } },
  'about.silos': {
    pairs: { label: 'Pairs' },
    'pairs.*.a': { label: 'First part' },
    'pairs.*.b': { label: 'Second part' },
  },
  'about.principles': { '': { label: 'Principles' } },
  'about.buildCategories': { '': { label: 'What we build' } },
  'about.aiPurpose': {
    shouldDo: { ...list(2, 10), label: 'AI should…' },
    flow: { label: 'Flow' },
    'flow.*.meta': { label: 'Detail' },
  },
  'about.aboutProcess': { '': { label: 'Stages' } },
  'about.team': {
    '': {
      ...list(0, 24),
      label: 'Team members',
      help: 'With at least one person, the team gallery replaces the list of disciplines.',
      item: { name: '', role: '', specialty: '', photo: '' },
    },
    '*.photo': { type: 'image', label: 'Photo (portrait)' },
  },
  'about.disciplines': { '': { label: 'Disciplines' } },
  'about.culture': { traits: list(1, 10), quotes: { label: 'Quotes' } },
  'about.clientLogos': {
    '': {
      ...list(0, 24),
      label: 'Client logos',
      help: 'Logos appear on the About page as soon as you add one.',
      item: { name: '', src: '' },
    },
    '*.src': { type: 'image', label: 'Logo' },
  },
  'about.recentClients': {
    '': {
      ...list(0, 8),
      label: 'Recent clients',
      help: 'Named under the numbers on the About page.',
    },
    '*.url': { optional: true },
    '*.place': { optional: true },
  },
  'about.differentiators': {
    '': { label: 'Differences' },
    '*.a': { label: 'First part' },
    '*.b': { label: 'Second part' },
  },
  'about.campaign': {
    '': { label: 'Lines' },
    '*.rest': { label: 'Rest of the line' },
  },
  'about.vision': { focus: { ...list(2, 12), label: 'Focus areas' } },
  'about.aboutImages': {
    vision: { type: 'image', label: 'Background picture' },
  },

  'inquiry.inquiryIntro': { title: TITLE_PARTS },
  'inquiry.inquirySteps': { '': { label: 'Steps' } },
  'inquiry.inquiryOptions': {
    '': { label: 'Answers to choose from' },
    services: list(2, 20),
    projectTypes: list(2, 12),
    goals: list(2, 20),
    budgets: list(2, 12),
    timelines: list(2, 12),
    priorities: list(2, 12),
  },

  'blog.blogIntro': { title: TITLE_PARTS },
  'faqs.home': faqRules,
  'faqs.services': faqRules,
  'faqs.products': faqRules,
  'faqs.about': faqRules,
  'seo.home': seoRules,
  'seo.services': seoRules,
  'seo.products': seoRules,
  'seo.about': seoRules,
  'seo.blog': seoRules,
  'seo.start-project': seoRules,
};

export const rulesFor = (key: ContentKey): Rules | undefined => rules[key];

/** The content to show for a section, whatever was stored for it. */
export function resolveContent<K extends ContentKey>(
  key: K,
  stored: unknown
): ContentValue<K> {
  const base: ContentValue<K> = defaults[key];
  if (stored === undefined || stored === null) return base;
  const value = conform(base, stored, rules[key]);
  if (key.startsWith('seo.') && isObject(value) && isObject(base)) {
    // A page can't go without a title, description or share image.
    return Object.fromEntries(
      Object.entries(value).map(([field, text]) => [
        field,
        text || (base as Record<string, unknown>)[field],
      ])
    ) as ContentValue<K>;
  }
  return value;
}

/* ---------- Which public page needs which content ---------- */

const PAGE_PREFIXES = {
  every: [
    'site.details',
    'site.navigation',
    'site.enquiries',
    'copy.shared.',
    'services.services',
  ],
  home: [
    'home.',
    'copy.home.',
    'company.',
    'projects.',
    'solutions.',
    'faqs.home',
  ],
  services: ['servicesPage.', 'copy.services.', 'projects.', 'faqs.services'],
  products: ['products.', 'copy.products.', 'faqs.products'],
  about: [
    'about.',
    'copy.about.',
    'faqs.about',
    'company.companyStats',
    'copy.home.impact',
  ],
  'start-project': ['inquiry.', 'copy.start.'],
  blog: ['blog.', 'copy.blog.'],
};

export type ContentScope = keyof typeof PAGE_PREFIXES;

/** Pages send the browser only the edited content they use. */
export const keysFor = (scope: ContentScope): ContentKey[] =>
  contentKeys.filter((key) =>
    PAGE_PREFIXES[scope].some((prefix) => key.startsWith(prefix))
  );
