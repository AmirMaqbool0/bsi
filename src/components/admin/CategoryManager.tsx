'use client';

import { useState, type FormEvent } from 'react';
import { ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import { refreshWebsite, saveCategories } from '@/lib/blogAdmin';
import {
  categoryMeta,
  categoryPath,
  slugify,
  type BlogCategory,
  type ManagedPost,
} from '@/lib/managedPosts';
import { SeoMeter } from './SeoMeter';

const field =
  'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-normal text-slate-900 outline-none focus:border-[#0066ff]';
const label = 'block text-sm font-semibold text-slate-900';
const iconButton =
  'rounded-lg border border-slate-300 p-2 text-slate-600 hover:text-[#0066ff] disabled:opacity-50';
const primary =
  'inline-flex items-center gap-2 rounded-lg bg-[#0066ff] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0052cc] disabled:opacity-60';
const secondary =
  'rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50';

const EMPTY: BlogCategory = {
  name: '',
  slug: '',
  metaTitle: '',
  metaDescription: '',
};

/** Add, edit and remove blog categories, with the meta title and description of each page. */
export function CategoryManager({
  categories,
  posts,
  onChanged,
}: {
  categories: BlogCategory[];
  posts: ManagedPost[];
  onChanged: (message: string) => Promise<void>;
}) {
  /** Name of the category being edited, '' for a new one, null when the form is closed. */
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState(EMPTY);
  const [removing, setRemoving] = useState<string | null>(null);
  const [moveTo, setMoveTo] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const defaults = categoryMeta({ ...EMPTY, name: draft.name.trim() || 'Category' });

  function open(category: BlogCategory | null) {
    setEditing(category?.name ?? '');
    setDraft(category ?? EMPTY);
    setRemoving(null);
    setError('');
  }

  async function save(
    next: BlogCategory[],
    moves: Record<string, string>,
    message: string
  ) {
    setBusy(true);
    setError('');
    try {
      await saveCategories(next, moves);
      const live = await refreshWebsite();
      setEditing(null);
      setRemoving(null);
      await onChanged(
        live ? message : `${message} The website will show it within 5 minutes.`
      );
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : 'Could not save the categories.'
      );
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const category: BlogCategory = {
      name: draft.name.trim(),
      slug: slugify(draft.slug || draft.name),
      metaTitle: draft.metaTitle.trim(),
      metaDescription: draft.metaDescription.trim(),
    };
    if (!category.name || !category.slug) {
      setError('Enter a category name that contains letters or numbers.');
      return;
    }
    const taken = categories.some(
      (c) =>
        c.name !== editing &&
        (c.slug === category.slug ||
          c.name.toLowerCase() === category.name.toLowerCase())
    );
    if (taken) {
      setError('Another category already uses this name or URL.');
      return;
    }
    if (editing) {
      void save(
        categories.map((c) => (c.name === editing ? category : c)),
        editing === category.name ? {} : { [editing]: category.name },
        'Category saved.'
      );
    } else {
      void save([...categories, category], {}, 'Category added.');
    }
  }

  const form = (
    <form
      onSubmit={handleSubmit}
      className="my-4 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Name
          <input
            required
            autoFocus
            maxLength={60}
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            className={field}
          />
        </label>
        <label className={label}>
          URL slug
          <input
            value={draft.slug}
            placeholder={slugify(draft.name) || 'made from the name'}
            onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
            className={field}
          />
        </label>
      </div>
      <label className={label}>
        Meta title
        <input
          value={draft.metaTitle}
          placeholder={defaults.title}
          onChange={(e) => setDraft({ ...draft, metaTitle: e.target.value })}
          className={field}
        />
        <SeoMeter kind="title" value={draft.metaTitle.trim()} />
      </label>
      <label className={label}>
        Meta description
        <textarea
          rows={3}
          value={draft.metaDescription}
          placeholder={defaults.description}
          onChange={(e) =>
            setDraft({ ...draft, metaDescription: e.target.value })
          }
          className={field}
        />
        <SeoMeter kind="description" value={draft.metaDescription.trim()} />
      </label>
      <div className="flex gap-2">
        <button type="submit" disabled={busy} className={primary}>
          {busy ? 'Saving…' : 'Save category'}
        </button>
        <button
          type="button"
          onClick={() => setEditing(null)}
          className={secondary}
        >
          Cancel
        </button>
      </div>
    </form>
  );

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Categories</h2>
          <p className="text-sm text-slate-500">
            Each category has its own page with a meta title and description.
          </p>
        </div>
        <button type="button" onClick={() => open(null)} className={primary}>
          <Plus className="h-4 w-4" />
          New category
        </button>
      </div>
      {error && (
        <p
          role="alert"
          className="mb-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
        >
          {error}
        </p>
      )}
      {editing === '' && form}
      <div className="divide-y divide-slate-200">
        {categories.map((category) => {
          const count = posts.filter((p) => p.category === category.name).length;
          const others = categories.filter((c) => c !== category);
          return (
            <div key={category.slug} className="py-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900">
                    {category.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs break-all text-slate-500">
                    {categoryPath(category.slug)} · {count} article
                    {count === 1 ? '' : 's'}
                    {!category.metaDescription && ' · default meta description'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={categoryPath(category.slug)}
                    target="_blank"
                    rel="noreferrer"
                    className={iconButton}
                    aria-label={`View ${category.name}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => open(category)}
                    className={iconButton}
                    aria-label={`Edit ${category.name}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={busy || others.length === 0}
                    onClick={() => {
                      setRemoving(category.name);
                      setMoveTo(others[0].name);
                      setEditing(null);
                    }}
                    className={`${iconButton} hover:text-rose-600`}
                    aria-label={`Remove ${category.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {editing === category.name && form}
              {removing === category.name && (
                <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-slate-800">
                  {count > 0 ? (
                    <label className="flex flex-wrap items-center gap-2">
                      Move {count === 1 ? 'its article' : `its ${count} articles`}{' '}
                      to
                      <select
                        value={moveTo}
                        onChange={(e) => setMoveTo(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2"
                      >
                        {others.map((c) => (
                          <option key={c.slug}>{c.name}</option>
                        ))}
                      </select>
                    </label>
                  ) : (
                    <span>Remove this category? No article uses it.</span>
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      void save(
                        others,
                        count ? { [category.name]: moveTo } : {},
                        'Category removed.'
                      )
                    }
                    className="rounded-lg bg-rose-600 px-4 py-2 font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
                  >
                    {busy ? 'Removing…' : 'Remove category'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRemoving(null)}
                    className={secondary}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
