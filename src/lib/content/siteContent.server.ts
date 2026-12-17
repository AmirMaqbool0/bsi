/**
 * Content edited in /admin, read on the server and cached.
 *
 * Saving in /admin expires SITE_TAG (see app/api/revalidate-blog), so edits appear at once;
 * SITE_REVALIDATE is the fallback if that call doesn't get through.
 */
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { listDocuments } from '@/lib/firestoreRest';
import {
  isContentKey,
  keysFor,
  resolveContent,
  type ContentKey,
  type ContentScope,
  type ContentValue,
} from './registry';

export const SITE_TAG = 'site';
/** Seconds. Pages repeat this as a literal because route config must be statically readable. */
const SITE_REVALIDATE = 300;

/** What was saved in /admin, as stored: JSON text by section key. */
const readStored = unstable_cache(
  async (): Promise<Record<string, string>> => {
    const documents = await listDocuments('site_content');
    return Object.fromEntries(
      documents.flatMap(({ id, data }) =>
        typeof data.value === 'string' ? [[id, data.value]] : []
      )
    );
  },
  ['site-content'],
  { tags: [SITE_TAG], revalidate: SITE_REVALIDATE }
);

/**
 * Edited sections, checked against the current code on every render (not in the cache), so
 * content saved for an older version of the site can't break a newer one.
 */
const getEdited = cache(
  async (): Promise<Partial<Record<ContentKey, unknown>>> => {
    let stored: Record<string, string>;
    try {
      stored = await readStored();
    } catch (error) {
      // At runtime, failing makes Next keep the last good page instead of caching the defaults.
      if (process.env.NEXT_PHASE !== 'phase-production-build') throw error;
      console.warn('[content] Building with the default content:', error);
      return {};
    }
    const edited: Partial<Record<ContentKey, unknown>> = {};
    for (const [key, json] of Object.entries(stored)) {
      if (!isContentKey(key)) continue;
      try {
        edited[key] = resolveContent(key, JSON.parse(json));
      } catch {
        // Unreadable: the default is shown.
      }
    }
    return edited;
  }
);

export async function getContent<K extends ContentKey>(
  key: K
): Promise<ContentValue<K>> {
  const edited = await getEdited();
  return (edited[key] as ContentValue<K>) ?? resolveContent(key, undefined);
}

/** The edited sections a page needs in the browser. */
export async function getScope(
  scope: ContentScope
): Promise<Record<string, unknown>> {
  const edited = await getEdited();
  return Object.fromEntries(
    keysFor(scope).flatMap((key) => (key in edited ? [[key, edited[key]]] : []))
  );
}
