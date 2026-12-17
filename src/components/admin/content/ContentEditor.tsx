'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  Eye,
  EyeOff,
  LoaderCircle,
  Monitor,
  RotateCcw,
  Smartphone,
} from 'lucide-react';
import { refreshWebsite } from '@/lib/blogAdmin';
import type { EditorPage } from '@/lib/content/editors';
import {
  defaults,
  resolveContent,
  rulesFor,
  type ContentKey,
} from '@/lib/content/registry';
import { isObject, same } from '@/lib/content/rules';
import { explainError } from '@/lib/firebaseClient';
import {
  currentValue,
  saveContent,
  toStored,
  type Stored,
} from '@/lib/siteAdmin';
import { PREVIEW_PARAM } from '@/components/common/ContentProvider';
import { iconButton, Notice, primaryButton, secondaryButton } from '../ui';
import { checkValue, type Problems } from './check';
import { EditorSettings, FieldEditor } from './FieldEditor';

type Values = Partial<Record<ContentKey, unknown>>;

export interface EditorProps {
  page: EditorPage;
  stored: Stored;
  onStored: (stored: Stored) => void;
  onDirty: (dirty: boolean) => void;
  /** Section to open first. */
  initialSection?: number;
}

/** Edits the sections of one page, with a live preview beside them. */
export function ContentEditor({
  page,
  stored,
  onStored,
  onDirty,
  initialSection = 0,
}: EditorProps) {
  const keys = useMemo(
    () => page.sections.flatMap((section) => section.keys),
    [page]
  );
  const saved = useMemo(
    () =>
      Object.fromEntries(
        keys.map((key) => [key, currentValue(key, stored)])
      ) as Values,
    [keys, stored]
  );
  const [draft, setDraft] = useState<Values>({});
  const [open, setOpen] = useState<number | null>(
    page.sections.length === 1 ? 0 : initialSection
  );
  const [showProblems, setShowProblems] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(false);
  const [version, setVersion] = useState(0);

  const valueOf = (key: ContentKey) => (key in draft ? draft[key] : saved[key]);
  const changed = keys.filter(
    (key) => key in draft && !same(draft[key], saved[key])
  );
  const problemsOf = (key: ContentKey): Problems =>
    checkValue(defaults[key], valueOf(key), rulesFor(key));
  const broken = changed.filter((key) => Object.keys(problemsOf(key)).length);
  const dirty = changed.length > 0;

  useEffect(() => {
    onDirty(dirty);
    return () => onDirty(false);
  }, [dirty, onDirty]);

  const projects = useMemo(() => {
    const list = currentValue('projects.projects', stored);
    return (Array.isArray(list) ? list : []).flatMap((item) =>
      isObject(item)
        ? [{ value: String(item.slug), label: String(item.title) }]
        : []
    );
  }, [stored]);

  const sectionOf = (key: ContentKey) =>
    page.sections.findIndex((section) => section.keys.includes(key));

  async function handleSave() {
    setNotice('');
    setError('');
    if (broken.length) {
      setShowProblems(true);
      setOpen(sectionOf(broken[0]));
      setError(
        `Please correct the fields marked in red in “${page.sections[sectionOf(broken[0])].title}”.`
      );
      return;
    }
    setBusy(true);
    try {
      const next = await saveContent(
        Object.fromEntries(
          changed.map((key) => [key, toStored(key, draft[key])])
        ),
        stored
      );
      onStored(next);
      setDraft({});
      setShowProblems(false);
      const live = await refreshWebsite();
      setVersion((v) => v + 1);
      setNotice(
        live
          ? 'Saved. The change is live on the website.'
          : 'Saved. It will appear on the website within 5 minutes.'
      );
    } catch (cause) {
      setError(explainError(cause, 'Could not save. Your text is still here.'));
    } finally {
      setBusy(false);
    }
  }

  const previewValues = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(draft).map(([key, value]) => [
          key,
          resolveContent(key as ContentKey, value),
        ])
      ),
    [draft]
  );
  const canPreview = !page.noPreview;

  return (
    <div className={preview ? 'grid items-start gap-6 xl:grid-cols-2' : ''}>
      <datalist id="admin-site-pages">
        {[
          '/',
          '/services',
          '/products',
          '/about',
          '/blog',
          '/start-project',
        ].map((path) => (
          <option key={path} value={path} />
        ))}
      </datalist>
      <div className="min-w-0">
        <div className="sticky top-14 z-10 -mx-1 mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/95 px-1 py-3 backdrop-blur lg:top-0">
          <p className="text-sm text-slate-600" role="status">
            {dirty ? (
              <span className="font-semibold text-amber-700">
                Unsaved changes
              </span>
            ) : (
              'Everything is saved.'
            )}
          </p>
          <div className="flex flex-wrap gap-2">
            {canPreview && (
              <button
                type="button"
                onClick={() => setPreview((on) => !on)}
                className={secondaryButton}
              >
                {preview ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
                {preview ? 'Hide preview' : 'Preview'}
              </button>
            )}
            <a
              href={(open !== null && page.sections[open]?.path) || page.path}
              target="_blank"
              rel="noreferrer"
              className={secondaryButton}
            >
              <ExternalLink className="h-4 w-4" />
              View page
            </a>
            {dirty && (
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  if (window.confirm('Discard your unsaved changes?')) {
                    setDraft({});
                    setShowProblems(false);
                    setError('');
                  }
                }}
                className={secondaryButton}
              >
                Discard
              </button>
            )}
            <button
              type="button"
              disabled={!dirty || busy}
              onClick={() => void handleSave()}
              className={primaryButton}
            >
              {busy && <LoaderCircle className="h-4 w-4 animate-spin" />}
              {busy ? 'Saving…' : 'Save and publish'}
            </button>
          </div>
        </div>

        {error && <Notice tone="error">{error}</Notice>}
        {notice && !dirty && <Notice tone="success">{notice}</Notice>}

        <div className="space-y-3">
          {page.sections.map((section, i) => {
            const isOpen = open === i;
            const edited = section.keys.some((key) => changed.includes(key));
            const isOriginal = section.keys.every((key) =>
              same(valueOf(key), defaults[key])
            );
            return (
              <section
                key={section.title}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <h2>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center gap-3 px-5 py-4 text-left"
                  >
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform ${
                        isOpen ? '' : '-rotate-90'
                      }`}
                    />
                    <span className="flex-1 font-semibold text-slate-900">
                      {section.title}
                    </span>
                    {edited && (
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                        unsaved
                      </span>
                    )}
                  </button>
                </h2>
                {isOpen && (
                  <div className="border-t border-slate-200 p-5">
                    {section.note && (
                      <p className="mb-4 rounded-lg bg-blue-50 px-3 py-2 text-xs text-slate-700">
                        {section.note}
                      </p>
                    )}
                    <div className="space-y-7">
                      {section.keys.map((key) => (
                        <EditorSettings.Provider
                          key={key}
                          value={{
                            rules: rulesFor(key),
                            problems: showProblems ? problemsOf(key) : {},
                            projects,
                          }}
                        >
                          <FieldEditor
                            base={defaults[key]}
                            value={valueOf(key)}
                            onChange={(value) =>
                              setDraft((old) => ({ ...old, [key]: value }))
                            }
                          />
                        </EditorSettings.Provider>
                      ))}
                    </div>
                    {!isOriginal && (
                      <button
                        type="button"
                        onClick={() => {
                          if (
                            window.confirm(
                              `Put back the original content of “${section.title}”? It is only published when you save.`
                            )
                          ) {
                            setDraft((old) => ({
                              ...old,
                              ...Object.fromEntries(
                                section.keys.map((key) => [key, defaults[key]])
                              ),
                            }));
                          }
                        }}
                        className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0066ff]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Put back the original content
                      </button>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>

      {preview && (
        <Preview
          key={`${page.id}-${version}`}
          path={page.path}
          values={previewValues}
          selector={open === null ? undefined : page.sections[open]?.at}
        />
      )}
    </div>
  );
}

const SIZES = { desktop: 1280, mobile: 390 };

/** The real page in a frame, showing unsaved edits (see ContentPreview). */
function Preview({
  path,
  values,
  selector,
}: {
  path: string;
  values: Record<string, unknown>;
  selector?: string;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [size, setSize] = useState<keyof typeof SIZES>('desktop');
  const [space, setSpace] = useState({ width: 640, height: 700 });

  const send = (message: object) =>
    frame.current?.contentWindow?.postMessage(message, window.location.origin);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (
        event.origin === window.location.origin &&
        event.source === frame.current?.contentWindow &&
        event.data?.type === 'bsi-preview-ready'
      ) {
        setReady(true);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setSpace({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      })
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  // Wait for a pause in typing: every update restarts the page's animations.
  const sent = useRef(false);
  useEffect(() => {
    if (!ready || (!sent.current && !Object.keys(values).length)) return;
    const id = window.setTimeout(() => {
      sent.current = true;
      send({ type: 'bsi-preview', values });
    }, 600);
    return () => window.clearTimeout(id);
  }, [ready, values]);

  useEffect(() => {
    if (!ready || !selector) return;
    const id = window.setTimeout(
      () => send({ type: 'bsi-preview-scroll', selector }),
      400
    );
    return () => window.clearTimeout(id);
  }, [ready, selector, size]);

  const width = SIZES[size];
  const scale = Math.min(1, space.width / width);
  return (
    <aside className="order-first h-[65vh] min-w-0 xl:sticky xl:top-3 xl:order-none xl:h-[calc(100vh-1.5rem)]">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-900">
          Preview{' '}
          <span className="font-normal text-slate-500">
            (includes unsaved changes)
          </span>
        </p>
        <div className="flex gap-1">
          {(
            [
              ['desktop', Monitor],
              ['mobile', Smartphone],
            ] as const
          ).map(([name, Icon]) => (
            <button
              key={name}
              type="button"
              aria-pressed={size === name}
              aria-label={`Show on ${name}`}
              onClick={() => setSize(name)}
              className={`${iconButton} ${size === name ? 'border-[#0066ff] text-[#0066ff]' : ''}`}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
      <div
        ref={box}
        className="relative h-[calc(100%-3rem)] overflow-hidden rounded-xl border border-slate-300 bg-[#020812]"
      >
        {!ready && (
          <LoaderCircle className="absolute top-1/2 left-1/2 h-6 w-6 -translate-1/2 animate-spin text-white" />
        )}
        <iframe
          ref={frame}
          src={`${path}?${PREVIEW_PARAM}=1`}
          title="Preview of the page"
          className="absolute top-0 left-1/2 origin-top border-0"
          style={{
            width,
            height: space.height / scale,
            transform: `translateX(-50%) scale(${scale})`,
          }}
        />
      </div>
    </aside>
  );
}
