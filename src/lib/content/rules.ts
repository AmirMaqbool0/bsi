/**
 * Turns whatever is stored for a content section into something the page can safely render.
 *
 * The content in src/content is both the default and the model: stored values keep its
 * structure, and anything missing, of the wrong type or unsafe falls back to it. A bad or
 * outdated record can therefore never break a page.
 */
export type FieldType =
  'text' | 'long' | 'image' | 'link' | 'color' | 'email' | 'phone' | 'project';

export interface Rule {
  label?: string;
  help?: string;
  type?: FieldType;
  /** Kept for the page's code; never shown in the dashboard. */
  hidden?: boolean;
  /** The only values the page understands. */
  options?: readonly { value: string; label: string }[];
  /** Lists only: items may be added and removed. Other lists keep their length. */
  grow?: { min?: number; max?: number };
  /** Lists only: the structure of an item, for lists that are empty by default. */
  item?: unknown;
  /** May be left empty; the page then treats it as not set. */
  optional?: boolean;
  /** Shows how much of the text fits in Google's results. */
  meter?: 'title' | 'description';
  /** Fields that exist on the type but not in every default item. */
  extra?: Record<string, unknown>;
}

/** Rules by path, with * for list positions: '', 'items', 'items.*.image'. */
export type Rules = Record<string, Rule>;

/** Field names that mean the same thing everywhere. */
const BY_NAME: Record<string, Rule> = {
  id: { hidden: true },
  slug: { hidden: true },
  key: { hidden: true },
  number: { hidden: true },
  glyph: { hidden: true },
  scene: { hidden: true },
  visual: { hidden: true },
  href: { type: 'link', label: 'Link' },
  url: { type: 'link', label: 'Link' },
  accent: { type: 'color', label: 'Accent colour' },
  cover: { type: 'image', label: 'Cover image' },
  image: { type: 'image', label: 'Image' },
};

const MAX_TEXT = 6000;
const MAX_ITEMS = 60;

export const childPath = (path: string, key: string | number) => {
  const part = typeof key === 'number' ? '*' : key;
  return path ? `${path}.${part}` : part;
};

export function ruleAt(rules: Rules | undefined, path: string): Rule {
  const name = path.split('.').pop() ?? '';
  return { ...BY_NAME[name], ...rules?.[path] };
}

type Obj = Record<string, unknown>;
export const isObject = (value: unknown): value is Obj =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const slugOf = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

export const isSafeLink = (value: string) =>
  /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)[^\s<>"]*$/i.test(value);

export const isSafeImage = (value: string) =>
  /^(\/(?!\/)|https:\/\/)[^\s<>"]+$/i.test(value);

/** One item showing every field the list's items can have. */
export function exampleItem(list: unknown[], rule: Rule): unknown {
  const items = rule.item === undefined ? list : [...list, rule.item];
  if (!isObject(items[0])) return items[0];
  const merged: Obj = {};
  for (const item of items as Obj[]) {
    for (const [key, value] of Object.entries(item)) {
      const current = merged[key];
      const empty =
        current === undefined ||
        current === '' ||
        current === false ||
        (Array.isArray(current) && !current.length);
      if (empty) merged[key] = value;
    }
  }
  return { ...rule.extra, ...merged };
}

/** Fields missing from some of the default items may stay empty. */
export const isOptional = (list: unknown[], key: string, rule: Rule) =>
  rule.optional ||
  (list.length > 0 && list.some((item) => isObject(item) && !(key in item)));

/** The same structure with nothing filled in: what a newly added item starts as. */
export function blank(example: unknown, rules?: Rules, path = ''): unknown {
  const rule = ruleAt(rules, path);
  if (rule.options) return Array.isArray(example) ? [] : rule.options[0].value;
  if (Array.isArray(example)) {
    return rule.grow
      ? []
      : example.map((item, i) => blank(item, rules, childPath(path, i)));
  }
  if (isObject(example)) {
    return Object.fromEntries(
      Object.entries(example).map(([key, value]) => [
        key,
        blank(value, rules, childPath(path, key)),
      ])
    );
  }
  if (rule.type === 'color') return '#00D1FF';
  if (typeof example === 'number') return 0;
  if (typeof example === 'boolean') return false;
  return '';
}

function conformText(base: string, value: unknown, rule: Rule): string {
  if (typeof value !== 'string') return base;
  const text = value
    // control characters other than line breaks
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '')
    .slice(0, MAX_TEXT);
  if (rule.options) {
    return rule.options.some((option) => option.value === text) ? text : base;
  }
  const trimmed = text.trim();
  if (!trimmed) return '';
  if (rule.type === 'link') return isSafeLink(trimmed) ? trimmed : base;
  if (rule.type === 'image') return isSafeImage(trimmed) ? trimmed : base;
  if (rule.type === 'color') {
    return /^#[0-9a-f]{6}$/i.test(trimmed) ? trimmed : base;
  }
  return text;
}

/** Fits `value` to the structure of `base`, using `base` wherever it can't be used. */
export function conform<T>(
  base: T,
  value: unknown,
  rules?: Rules,
  path = ''
): T {
  return fit(base, value, rules, path) as T;
}

function fit(
  base: unknown,
  value: unknown,
  rules: Rules | undefined,
  path: string
): unknown {
  const rule = ruleAt(rules, path);

  if (Array.isArray(base)) {
    if (!Array.isArray(value)) return base;
    if (!rule.grow) {
      // Several choices from a fixed set, e.g. the services shown for a goal.
      if (rule.options) {
        const chosen = value.filter((item) =>
          rule.options!.some((option) => option.value === item)
        );
        return chosen.length ? [...new Set(chosen)] : base;
      }
      return base.map((item, i) =>
        fit(item, value[i], rules, childPath(path, i))
      );
    }
    const { min = 1, max = MAX_ITEMS } = rule.grow;
    const example = exampleItem(base, rule);
    const used = new Set<string>();
    const items = value.slice(0, max).flatMap((item, i) => {
      if (isObject(example) ? !isObject(item) : typeof item !== typeof example)
        return [];
      const empty = blank(example, rules, childPath(path, i));
      const fitted = fitNew(example, empty, item, rules, childPath(path, i));
      if (!isObject(fitted)) return fitted === '' ? [] : [fitted];
      for (const key of Object.keys(fitted)) {
        const own = ruleAt(rules, childPath(childPath(path, i), key));
        if (
          isOptional(base, key, own) &&
          (fitted[key] === '' || fitted[key] === false)
        ) {
          delete fitted[key];
        }
      }
      if ('number' in fitted) fitted.number = String(i + 1).padStart(2, '0');
      for (const key of ['id', 'slug'] as const) {
        if (!(key in fitted)) continue;
        const name = [
          fitted[key],
          fitted.label,
          fitted.title,
          fitted.name,
        ].find((text) => typeof text === 'string' && slugOf(text));
        const start = slugOf(String(name ?? 'item')) || 'item';
        let id = start;
        for (let n = 2; used.has(id); n++) id = `${start}-${n}`;
        used.add(id);
        fitted[key] = id;
      }
      return [fitted];
    });
    return items.length < Math.min(min, base.length || min) ? base : items;
  }

  if (isObject(base)) {
    if (!isObject(value)) return base;
    return Object.fromEntries(
      Object.entries(base).map(([key, item]) => {
        const own = ruleAt(rules, childPath(path, key));
        // Code decides these, so a stored copy never wins.
        if (own.hidden) return [key, item];
        return [key, fit(item, value[key], rules, childPath(path, key))];
      })
    );
  }

  if (typeof base === 'string') return conformText(base, value, rule);
  if (typeof base === 'number' || base === null) {
    return typeof value === 'number' && Number.isFinite(value) ? value : base;
  }
  return typeof value === typeof base ? value : base;
}

/** An item of a list that can grow: gaps stay empty instead of showing another item's text. */
function fitNew(
  example: unknown,
  empty: unknown,
  value: unknown,
  rules: Rules | undefined,
  path: string
): unknown {
  if (!isObject(example)) {
    if (Array.isArray(example)) {
      const rule = ruleAt(rules, path);
      if (!Array.isArray(value)) return empty;
      if (rule.options) {
        return value.filter((item) =>
          rule.options!.some((option) => option.value === item)
        );
      }
      if (rule.grow) {
        if (!value.length) return [];
        const fitted = fit(example, value, rules, path);
        return fitted === example ? empty : fitted;
      }
      return example.map((item, i) =>
        fitNew(
          item,
          (empty as unknown[])[i],
          value[i],
          rules,
          childPath(path, i)
        )
      );
    }
    return fit(empty, value, rules, path);
  }
  const source = isObject(value) ? value : {};
  return Object.fromEntries(
    Object.entries(example).map(([key, item]) => [
      key,
      fitNew(
        item,
        (empty as Obj)[key],
        source[key],
        rules,
        childPath(path, key)
      ),
    ])
  );
}

/** Equal content, whatever the order of the fields. */
export function same(a: unknown, b: unknown): boolean {
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, i) => same(item, b[i]));
  }
  if (isObject(a) && isObject(b)) {
    const keys = Object.keys(a);
    return (
      keys.length === Object.keys(b).length &&
      keys.every((key) => key in b && same(a[key], b[key]))
    );
  }
  return a === b;
}

/**
 * What has to be stored to turn `base` into `value`: for objects only the changed fields, so
 * later changes to the defaults still reach the rest. Undefined when nothing differs.
 */
export function difference(base: unknown, value: unknown): unknown {
  if (same(base, value)) return undefined;
  if (!isObject(base) || !isObject(value)) return value;
  const changed = Object.entries(base).flatMap(([key, item]) => {
    const change = difference(item, value[key]);
    return change === undefined ? [] : [[key, change]];
  });
  return changed.length ? Object.fromEntries(changed) : undefined;
}
