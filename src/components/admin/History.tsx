'use client';

import { useCallback, useEffect, useState } from 'react';
import { LoaderCircle, RotateCcw } from 'lucide-react';
import { refreshWebsite } from '@/lib/blogAdmin';
import { placeOf } from '@/lib/content/editors';
import { isObject, same } from '@/lib/content/rules';
import { explainError } from '@/lib/firebaseClient';
import {
  currentValue,
  listHistory,
  saveContent,
  type HistoryEntry,
  type Stored,
} from '@/lib/siteAdmin';
import { fieldLabel, itemTitle } from './content/labels';
import { card, formatWhen, Notice, PageHead, secondaryButton } from './ui';

interface Change {
  name: string;
  from: string;
  to: string;
}

const asText = (value: unknown) =>
  value === undefined || value === ''
    ? '(empty)'
    : isObject(value) || Array.isArray(value)
      ? itemTitle(value, 0)
      : String(value);

/** The single texts that differ between two versions of a section. */
function changesBetween(before: unknown, after: unknown, name = ''): Change[] {
  if (same(before, after)) return [];
  if (Array.isArray(before) && Array.isArray(after)) {
    return Array.from({
      length: Math.max(before.length, after.length),
    }).flatMap((_, i) =>
      changesBetween(before[i], after[i], `${name ? `${name} ` : ''}${i + 1}`)
    );
  }
  if (isObject(before) && isObject(after)) {
    return [
      ...new Set([...Object.keys(before), ...Object.keys(after)]),
    ].flatMap((key) =>
      changesBetween(
        before[key],
        after[key],
        `${name ? `${name} · ` : ''}${fieldLabel(key)}`
      )
    );
  }
  return [{ name, from: asText(before), to: asText(after) }];
}

const SHOWN = 6;

/** Every saved change, with a way back. */
export function History({
  stored,
  onStored,
}: {
  stored: Stored;
  onStored: (stored: Stored) => void;
}) {
  const [entries, setEntries] = useState<HistoryEntry[] | null>(null);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    try {
      setEntries(await listHistory());
    } catch (cause) {
      setEntries((old) => old ?? []);
      setError(explainError(cause, 'Could not load the history.'));
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  async function restore(entry: HistoryEntry) {
    const place = placeOf(entry.key);
    if (
      !window.confirm(
        `Put “${place}” back to how it was before this change (${formatWhen(entry.at)})? Later changes to this section are replaced too. You can undo this again.`
      )
    ) {
      return;
    }
    setBusy(entry.id);
    setError('');
    setNotice('');
    try {
      onStored(
        await saveContent(
          { [entry.key]: entry.before },
          stored,
          `Put back the version from before ${formatWhen(entry.at)}`
        )
      );
      const live = await refreshWebsite();
      setNotice(
        live
          ? `“${place}” was put back and is live.`
          : `“${place}” was put back. It will appear within 5 minutes.`
      );
      await load();
    } catch (cause) {
      setError(explainError(cause, 'Could not put it back.'));
    } finally {
      setBusy('');
    }
  }

  return (
    <>
      <PageHead
        title="History"
        intro="The last 100 changes to the website’s content. Any of them can be undone. Articles and pictures are not included."
      />
      {error && <Notice tone="error">{error}</Notice>}
      {notice && <Notice tone="success">{notice}</Notice>}
      {entries === null ? (
        <LoaderCircle className="mx-auto my-16 h-7 w-7 animate-spin text-[#0066ff]" />
      ) : entries.length === 0 ? (
        <p className={`${card} p-10 text-center text-sm text-slate-500`}>
          Nothing has been changed yet.
        </p>
      ) : (
        <ul className="space-y-3">
          {entries.map((entry) => {
            const version = (json: string | null) =>
              currentValue(
                entry.key,
                json === null ? {} : { [entry.key]: json }
              );
            const changes = changesBetween(
              version(entry.before),
              version(entry.after)
            );
            const isCurrent = (stored[entry.key] ?? null) === entry.before;
            return (
              <li key={entry.id} className={`${card} p-5`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold text-slate-900">
                      {placeOf(entry.key)}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {formatWhen(entry.at)} · {entry.by}
                      {entry.note && ` · ${entry.note}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={Boolean(busy) || isCurrent}
                    onClick={() => void restore(entry)}
                    className={secondaryButton}
                  >
                    {busy === entry.id ? (
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                    ) : (
                      <RotateCcw className="h-4 w-4" />
                    )}
                    {isCurrent ? 'Undone' : 'Undo this change'}
                  </button>
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {changes.slice(0, SHOWN).map((change, i) => (
                    <li key={i} className="break-words text-slate-900">
                      {change.name && (
                        <span className="block text-xs font-semibold text-slate-500">
                          {change.name}
                        </span>
                      )}
                      <del className="text-slate-400">
                        {change.from.slice(0, 200)}
                      </del>{' '}
                      → {change.to.slice(0, 200)}
                    </li>
                  ))}
                  {changes.length > SHOWN && (
                    <li className="text-xs text-slate-500">
                      and {changes.length - SHOWN} more
                    </li>
                  )}
                </ul>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
