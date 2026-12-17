/** What still has to be corrected before a section can be saved, in plain words. */
import {
  blank,
  childPath,
  exampleItem,
  isObject,
  isSafeImage,
  isSafeLink,
  ruleAt,
  same,
  type Rules,
} from '@/lib/content/rules';
import { fieldLabel } from './labels';

/** Messages by the field's position, e.g. "items.2.url". */
export type Problems = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s().-]{6,25}$/;

export function checkValue(
  base: unknown,
  value: unknown,
  rules: Rules | undefined,
  path = '',
  at = '',
  found: Problems = {}
): Problems {
  const rule = ruleAt(rules, path);
  if (rule.hidden) return found;
  if (typeof value === 'string') {
    const text = value.trim();
    if (rule.type === 'email' && !EMAIL.test(text)) {
      found[at] = 'Enter a valid email address.';
    }
    if (!text) return found;
    if (rule.type === 'link' && !isSafeLink(text)) {
      found[at] =
        'Start links with https:// or, for a page of this website, with / (for example /services).';
    }
    if (rule.type === 'image' && !isSafeImage(text)) {
      found[at] = 'Choose a picture, or use an address starting with https://';
    }
    if (rule.type === 'phone' && !PHONE.test(text)) {
      found[at] = 'Use digits and spaces only, starting with the country code.';
    }
    if (rule.type === 'color' && !/^#[0-9a-f]{6}$/i.test(text)) {
      found[at] = 'Choose a colour.';
    }
  } else if (Array.isArray(value)) {
    const list = Array.isArray(base) ? base : [];
    if (rule.options) {
      if (!value.length) found[at] = 'Choose at least one.';
      return found;
    }
    const example = exampleItem(list, rule);
    const min = rule.grow?.min ?? (rule.grow ? 1 : 0);
    const filled = value.filter((item) => item !== '').length;
    if (rule.grow && list.length && filled < min) {
      found[at] = `Keep at least ${min}.`;
    }
    value.forEach((item, i) => {
      const itemPath = childPath(path, i);
      const itemAt = at ? `${at}.${i}` : String(i);
      const model = rule.grow ? example : list[i];
      if (rule.grow && isObject(item)) {
        const shown = Object.entries(item).filter(
          ([key]) => !ruleAt(rules, childPath(itemPath, key)).hidden
        );
        const empty = blank(example, rules, itemPath) as Record<
          string,
          unknown
        >;
        if (shown.every(([key, part]) => same(part, empty[key]))) {
          found[itemAt] = 'This item is empty. Fill it in or remove it.';
        }
        // Without its picture the page would show a broken image.
        for (const [key, part] of shown) {
          const own = ruleAt(rules, childPath(itemPath, key));
          if (own.type === 'image' && !own.optional && !part) {
            found[`${itemAt}.${key}`] =
              `Choose a picture for “${fieldLabel(key)}”.`;
          }
          if (own.type === 'project' && !part) {
            found[`${itemAt}.${key}`] = 'Choose a project.';
          }
        }
      }
      checkValue(model, item, rules, itemPath, itemAt, found);
    });
  } else if (isObject(value)) {
    const model = isObject(base) ? base : {};
    for (const [key, item] of Object.entries(value)) {
      checkValue(
        model[key],
        item,
        rules,
        childPath(path, key),
        at ? `${at}.${key}` : key,
        found
      );
    }
  }
  return found;
}
