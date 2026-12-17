/** The FAQ section of each page. The same questions feed Google's FAQ data. */
import { aboutFaq } from './about';
import { homeFaq } from './company';
import { productsFaq } from './products';
import { servicesFaq } from './servicesPage';

export interface FaqSection {
  eyebrow: string;
  title: string;
  /** Second part of the title, in silver. */
  titleAccent: string;
  intro: string;
  items: { q: string; a: string }[];
}

export const faqs = {
  home: {
    eyebrow: 'FAQ',
    title: 'Questions people ask us.',
    titleAccent: '',
    intro: 'Short answers to what most clients ask before they start.',
    items: homeFaq,
  },
  services: {
    eyebrow: 'Frequently Asked Questions',
    title: 'Good to',
    titleAccent: 'know.',
    intro: '',
    items: servicesFaq,
  },
  products: {
    eyebrow: 'FAQ',
    title: 'Frequently Asked Questions',
    titleAccent: '',
    intro: '',
    items: productsFaq,
  },
  about: {
    eyebrow: 'FAQ',
    title: 'Good to',
    titleAccent: 'know.',
    intro: '',
    items: aboutFaq,
  },
} satisfies Record<string, FaqSection>;
