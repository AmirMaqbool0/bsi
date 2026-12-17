'use client';

import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { ContentKey, ContentValue } from '@/lib/content/registry';

/** Content edited in /admin, by key. Sections that were never edited aren't in it. */
export type ContentValues = Record<string, unknown>;

const Edited = createContext<ContentValues>({});
/** Unsaved edits, shown only inside the dashboard's preview. */
const Drafts = createContext<ContentValues>({});

/** The content of a section: what was edited in /admin, or else the default from the code. */
export function useContent<K extends ContentKey>(
  key: K,
  fallback: ContentValue<K>
): ContentValue<K> {
  const edited = useContext(Edited);
  const drafts = useContext(Drafts);
  return (drafts[key] ?? edited[key] ?? fallback) as ContentValue<K>;
}

/** One piece of wording, for parts of the site that render on the server. */
export function ContentText<
  K extends ContentKey,
  F extends keyof ContentValue<K> & string,
>({
  section,
  field,
  fallback,
}: {
  section: K;
  field: F;
  fallback: ContentValue<K>;
}) {
  return <>{useContent(section, fallback)[field]}</>;
}

/** Makes edited content available to everything inside it. Can be nested. */
export function ContentProvider({
  values,
  children,
}: {
  values: ContentValues;
  children: ReactNode;
}) {
  const outer = useContext(Edited);
  const merged = useMemo(() => ({ ...outer, ...values }), [outer, values]);
  return <Edited.Provider value={merged}>{children}</Edited.Provider>;
}

export const PREVIEW_PARAM = 'admin-preview';

/**
 * Lets the dashboard show edits before they are saved. Works only in a frame opened by this
 * same website with the preview parameter; for visitors it renders its children, nothing else.
 */
export function ContentPreview({ children }: { children: ReactNode }) {
  const [drafts, setDrafts] = useState<ContentValues>({});
  const [version, setVersion] = useState(0);
  const scroll = useRef(0);

  useEffect(() => {
    if (
      window.parent === window ||
      !new URLSearchParams(window.location.search).has(PREVIEW_PARAM)
    ) {
      return;
    }
    const onMessage = (event: MessageEvent) => {
      if (
        event.origin !== window.location.origin ||
        event.source !== window.parent
      ) {
        return;
      }
      if (event.data?.type === 'bsi-preview') {
        scroll.current = window.scrollY;
        setDrafts(event.data.values);
        // Remounting restarts the page's animations with the new text.
        setVersion((v) => v + 1);
      }
      if (event.data?.type === 'bsi-preview-scroll') {
        document
          .querySelector(event.data.selector)
          ?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    };
    window.addEventListener('message', onMessage);
    window.parent.postMessage(
      { type: 'bsi-preview-ready' },
      window.location.origin
    );
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    if (!version) return;
    const id = window.setTimeout(
      () => window.scrollTo({ top: scroll.current, behavior: 'instant' }),
      60
    );
    return () => window.clearTimeout(id);
  }, [version]);

  return (
    <Drafts.Provider value={drafts}>
      <Fragment key={version}>{children}</Fragment>
    </Drafts.Provider>
  );
}
