'use client';

import { createContext, useContext, useId, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Copy,
  Image as ImageIcon,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  blank,
  childPath,
  exampleItem,
  isObject,
  ruleAt,
  type Rules,
} from '@/lib/content/rules';
import { MediaPicker, pictureSrc } from '../MediaLibrary';
import { SeoMeter } from '../SeoMeter';
import { fieldClass, iconButton, secondaryButton } from '../ui';
import type { Problems } from './check';
import { fieldLabel, itemTitle, singular } from './labels';

/** The same for every field of a section. */
interface EditorContext {
  rules: Rules | undefined;
  problems: Problems;
  /** Projects to choose from, for fields that point to one. */
  projects: { value: string; label: string }[];
}
export const EditorSettings = createContext<EditorContext>({
  rules: undefined,
  problems: {},
  projects: [],
});

interface FieldProps {
  /** The original content, which the value keeps the structure of. */
  base: unknown;
  value: unknown;
  onChange: (value: unknown) => void;
  /** Position with list indexes as * (for rules) and as numbers (for problems). */
  path?: string;
  at?: string;
  label?: string;
}

const join = (at: string, key: string | number) =>
  at ? `${at}.${key}` : `${key}`;

/** Edits any part of the content: text, switches, pictures, groups and lists. */
export function FieldEditor({
  base,
  value,
  onChange,
  path = '',
  at = '',
  label,
}: FieldProps) {
  const { rules, problems, projects } = useContext(EditorSettings);
  const id = useId();
  const rule = ruleAt(rules, path);
  if (rule.hidden) return null;

  const name = label ?? rule.label ?? fieldLabel(path.split('.').pop() ?? '');
  const problem = problems[at];
  const message = problem ? (
    <p role="alert" className="mt-1 text-xs font-semibold text-rose-600">
      {problem}
    </p>
  ) : rule.help ? (
    <p className="mt-1 text-xs text-slate-500">{rule.help}</p>
  ) : null;

  if (Array.isArray(base) && Array.isArray(value)) {
    if (rule.options) {
      const chosen = new Set(value as string[]);
      return (
        <fieldset>
          <legend className="text-sm font-semibold text-slate-900">
            {name}
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {rule.options.map((option) => (
              <label
                key={option.value}
                className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold ${
                  chosen.has(option.value)
                    ? 'border-[#0066ff] bg-blue-50 text-[#0066ff]'
                    : 'border-slate-300 text-slate-600'
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={chosen.has(option.value)}
                  onChange={(event) =>
                    onChange(
                      rule
                        .options!.map((o) => o.value)
                        .filter((v) =>
                          v === option.value
                            ? event.target.checked
                            : chosen.has(v)
                        )
                    )
                  }
                />
                {option.label}
              </label>
            ))}
          </div>
          {message}
        </fieldset>
      );
    }
    return (
      <ListEditor
        base={base}
        value={value}
        onChange={onChange}
        path={path}
        at={at}
        name={name}
        message={message}
      />
    );
  }

  if (isObject(base) && isObject(value)) {
    const fields = Object.keys(base).filter(
      (key) => !ruleAt(rules, childPath(path, key)).hidden
    );
    const body = fields.map((key) => (
      <FieldEditor
        key={key}
        base={base[key]}
        value={value[key] ?? blank(base[key], rules, childPath(path, key))}
        onChange={(next) => onChange({ ...value, [key]: next })}
        path={childPath(path, key)}
        at={join(at, key)}
      />
    ));
    // The outermost group is the section itself, which already has a title.
    if (!path && !label) return <div className="space-y-5">{body}</div>;
    return (
      <fieldset className="rounded-xl border border-slate-200 p-4">
        <legend className="px-1 text-sm font-semibold text-slate-900">
          {name}
        </legend>
        {message}
        <div className="mt-1 space-y-4">{body}</div>
      </fieldset>
    );
  }

  if (typeof base === 'boolean') {
    return (
      <div>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-slate-900">
          <input
            type="checkbox"
            className="h-4 w-4 accent-[#0066ff]"
            checked={value === true}
            onChange={(event) => onChange(event.target.checked)}
          />
          {name}
        </label>
        {message}
      </div>
    );
  }

  if (typeof base === 'number' || base === null) {
    return (
      <div>
        <label htmlFor={id} className="text-sm font-semibold text-slate-900">
          {name}
        </label>
        <input
          id={id}
          type="number"
          value={typeof value === 'number' ? value : ''}
          onChange={(event) => {
            const number = event.target.valueAsNumber;
            onChange(Number.isFinite(number) ? number : 0);
          }}
          className={`mt-1.5 ${fieldClass}`}
        />
        {message}
      </div>
    );
  }

  const text = typeof value === 'string' ? value : '';
  const options =
    rule.options ?? (rule.type === 'project' ? projects : undefined);
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-slate-900">
        {name}
      </label>
      <div className="mt-1.5">
        {options ? (
          <select
            id={id}
            value={text}
            onChange={(event) => onChange(event.target.value)}
            className={fieldClass}
          >
            {!options.some((option) => option.value === text) && (
              <option value={text}>Choose…</option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : rule.type === 'image' ? (
          <ImageField id={id} value={text} onChange={onChange} />
        ) : rule.type === 'color' ? (
          <input
            id={id}
            type="color"
            value={/^#[0-9a-f]{6}$/i.test(text) ? text : '#00D1FF'}
            onChange={(event) => onChange(event.target.value)}
            className="h-10 w-20 cursor-pointer rounded-lg border border-slate-300 bg-white p-1"
          />
        ) : (
          <TextField
            id={id}
            value={text}
            onChange={onChange}
            long={
              rule.type === 'long' ||
              (!rule.type && typeof base === 'string' && base.length > 60) ||
              /(^|\.)(text|copy|summary|description|a|introText|intro|note)\d*$/.test(
                path
              )
            }
            type={
              rule.type === 'email'
                ? 'email'
                : rule.type === 'phone'
                  ? 'tel'
                  : 'text'
            }
            list={rule.type === 'link' ? 'admin-site-pages' : undefined}
            invalid={Boolean(problem)}
          />
        )}
      </div>
      {rule.meter && <SeoMeter kind={rule.meter} value={text} />}
      {message}
    </div>
  );
}

function TextField({
  id,
  value,
  onChange,
  long,
  type,
  list,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  long: boolean;
  type: string;
  list?: string;
  invalid: boolean;
}) {
  const shared = {
    id,
    value,
    'aria-invalid': invalid || undefined,
    className: `${fieldClass} ${invalid ? 'border-rose-400' : ''}`,
  };
  return long ? (
    <textarea
      {...shared}
      rows={2}
      className={`${shared.className} admin-grow`}
      onChange={(event) => onChange(event.target.value)}
    />
  ) : (
    <input
      {...shared}
      type={type}
      list={list}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

function ImageField({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [picking, setPicking] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex h-20 w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element -- a thumbnail of any address
          <img
            src={pictureSrc(value)}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <ImageIcon className="h-6 w-6 text-slate-400" aria-hidden="true" />
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          id={id}
          type="button"
          onClick={() => setPicking(true)}
          className={secondaryButton}
        >
          {value ? 'Change picture' : 'Choose picture'}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className={iconButton}
            aria-label="Remove picture"
            title="Remove picture"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
      {picking && (
        <MediaPicker
          onClose={() => setPicking(false)}
          onPick={(url) => {
            onChange(url);
            setPicking(false);
          }}
        />
      )}
    </div>
  );
}

function ListEditor({
  base,
  value,
  onChange,
  path,
  at,
  name,
  message,
}: {
  base: unknown[];
  value: unknown[];
  onChange: (value: unknown) => void;
  path: string;
  at: string;
  name: string;
  message: React.ReactNode;
}) {
  const { rules, problems } = useContext(EditorSettings);
  const rule = ruleAt(rules, path);
  const [open, setOpen] = useState<number | null>(null);
  const example = exampleItem(base, rule);
  const itemPath = childPath(path, 0);
  const simple = !isObject(example) && !Array.isArray(example);
  const min = rule.grow
    ? base.length
      ? (rule.grow.min ?? 1)
      : 0
    : value.length;
  const max = rule.grow ? (rule.grow.max ?? 60) : value.length;

  const replace = (next: unknown[]) => onChange(next);
  const move = (from: number, to: number) => {
    const next = [...value];
    next.splice(to, 0, ...next.splice(from, 1));
    replace(next);
    if (open === from) setOpen(to);
    else if (open === to) setOpen(from);
  };
  const remove = (i: number) => {
    const isEmpty = value[i] === '';
    if (
      !isEmpty &&
      !window.confirm(`Remove “${itemTitle(value[i], i).slice(0, 80)}”?`)
    ) {
      return;
    }
    replace(value.filter((_, n) => n !== i));
    setOpen(null);
  };
  const add = (item: unknown, position: number) => {
    const next = [...value];
    next.splice(position, 0, item);
    replace(next);
    setOpen(position);
  };
  const duplicate = (i: number) => {
    const copy = structuredClone(value[i]);
    if (isObject(copy)) {
      // A copy gets its own identity when it is saved.
      delete copy.id;
      delete copy.slug;
    }
    add(copy, i + 1);
  };

  const controls = (i: number) =>
    rule.grow && (
      <div className="flex shrink-0 gap-1">
        <button
          type="button"
          disabled={i === 0}
          onClick={() => move(i, i - 1)}
          className={iconButton}
          aria-label="Move up"
          title="Move up"
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          disabled={i === value.length - 1}
          onClick={() => move(i, i + 1)}
          className={iconButton}
          aria-label="Move down"
          title="Move down"
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
        {!simple && (
          <button
            type="button"
            disabled={value.length >= max}
            onClick={() => duplicate(i)}
            className={iconButton}
            aria-label="Duplicate"
            title="Duplicate"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
        )}
        <button
          type="button"
          disabled={value.length <= min}
          onClick={() => remove(i)}
          className={`${iconButton} hover:text-rose-600`}
          aria-label="Remove"
          title={value.length <= min ? `At least ${min} needed` : 'Remove'}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    );

  return (
    <fieldset>
      <legend className="text-sm font-semibold text-slate-900">
        {name}
        {rule.grow && (
          <span className="ml-2 font-normal text-slate-500">
            {value.length}
          </span>
        )}
      </legend>
      {message}
      <div className="mt-2 space-y-2">
        {value.map((item, i) => {
          const itemAt = join(at, i);
          const itemBase = rule.grow ? example : base[i];
          const change = (next: unknown) =>
            replace(value.map((old, n) => (n === i ? next : old)));

          if (simple) {
            const itemRule = ruleAt(rules, itemPath);
            return (
              <div key={i} className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <TextField
                    id={`${itemAt}-text`}
                    value={String(item ?? '')}
                    onChange={change}
                    long={
                      itemRule.type === 'long' ||
                      String(itemBase ?? '').length > 60
                    }
                    type="text"
                    invalid={Boolean(problems[itemAt])}
                  />
                </div>
                {controls(i)}
              </div>
            );
          }

          if (Array.isArray(item)) {
            return (
              <div key={i} className="flex items-start gap-2">
                {item.map((part, n) => (
                  <input
                    key={n}
                    value={String(part ?? '')}
                    aria-label={`${name} ${i + 1}, part ${n + 1}`}
                    onChange={(event) =>
                      change(
                        item.map((old, m) =>
                          m === n ? event.target.value : old
                        )
                      )
                    }
                    className={fieldClass}
                  />
                ))}
                {controls(i)}
              </div>
            );
          }

          const isOpen = open === i;
          const hasProblem = Object.keys(problems).some(
            (key) => key === itemAt || key.startsWith(`${itemAt}.`)
          );
          return (
            <div
              key={i}
              className={`rounded-xl border bg-white ${
                hasProblem ? 'border-rose-400' : 'border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2 p-2 pl-3">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-w-0 flex-1 items-center gap-2 py-1 text-left text-sm font-semibold text-slate-900"
                >
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                      isOpen ? '' : '-rotate-90'
                    }`}
                  />
                  <span className="truncate">{itemTitle(item, i)}</span>
                </button>
                {controls(i)}
              </div>
              {problems[itemAt] && (
                <p
                  role="alert"
                  className="px-4 pb-2 text-xs font-semibold text-rose-600"
                >
                  {problems[itemAt]}
                </p>
              )}
              {isOpen && isObject(item) && isObject(itemBase) && (
                <div className="space-y-4 border-t border-slate-200 bg-slate-50/60 p-4">
                  {Object.keys(itemBase).map((key) => (
                    <FieldEditor
                      key={key}
                      base={itemBase[key]}
                      value={
                        item[key] ??
                        blank(itemBase[key], rules, childPath(itemPath, key))
                      }
                      onChange={(next) => change({ ...item, [key]: next })}
                      path={childPath(itemPath, key)}
                      at={join(itemAt, key)}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {rule.grow && value.length < max && (
        <button
          type="button"
          onClick={() => add(blank(example, rules, itemPath), value.length)}
          className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-sm font-semibold text-[#0066ff] hover:bg-blue-50"
        >
          <Plus className="h-4 w-4" />
          Add {singular(name)}
        </button>
      )}
    </fieldset>
  );
}
