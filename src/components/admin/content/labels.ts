/** Plain-language names for the fields of the content editor. */
import { isObject } from '@/lib/content/rules';

const NAMES: Record<string, string> = {
  q: 'Question',
  a: 'Answer',
  smallLabel: 'Small line above the title',
  heading: 'Title',
  headingAccent: 'Title, highlighted part',
  titleAccent: 'Title, highlighted part',
  textAccent: 'Text, highlighted part',
  introText: 'Introduction',
  intro: 'Introduction',
  copy: 'Text',
  text: 'Text',
  displayLine: 'Large title lines',
  columnLabel: 'Label',
  fieldLabel: 'Field name',
  placeholder: 'Example text in the empty field',
  hint: 'Hint',
  eyebrow: 'Small line above the title',
  cta: 'Button',
  button: 'Button or link',
  line: 'Short line',
  note: 'Small note',
  title: 'Title',
  copyright: 'Copyright',
  ui: 'Example screen',
};

const humanize = (name: string) => {
  const words = name
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[-_]/g, ' ')
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/** "heading2" → "Title 2" */
export function fieldLabel(name: string): string {
  if (NAMES[name]) return NAMES[name];
  const [, base, number] = /^(.*?)(\d+)$/.exec(name) ?? [];
  if (base) return `${NAMES[base] ?? humanize(base)} ${number}`;
  return humanize(name);
}

/** What to call a list item when it is folded. */
export function itemTitle(item: unknown, index: number): string {
  const fallback = `Item ${index + 1}`;
  if (typeof item === 'string') return item || fallback;
  if (Array.isArray(item)) return item.filter(Boolean).join(' · ') || fallback;
  if (!isObject(item)) return fallback;
  for (const name of ['title', 'name', 'label', 'q', 'verb', 'a', 'word']) {
    if (typeof item[name] === 'string' && item[name]) return item[name];
  }
  const text = Object.values(item).find(
    (value) => typeof value === 'string' && value
  );
  return typeof text === 'string' ? text : fallback;
}

/** "Reviews" → "review", for the button that adds one. */
export function singular(label: string): string {
  const word = label.toLowerCase();
  if (/^(faq|.*[^s])$/.test(word) || word.includes(':')) return 'item';
  if (word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  return word.split(' ').length > 2 ? 'item' : word.replace(/s$/, '');
}
