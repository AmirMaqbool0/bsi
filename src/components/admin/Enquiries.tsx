'use client';

import { useState } from 'react';
import {
  Check,
  Download,
  LoaderCircle,
  Mail,
  Trash2,
  Undo2,
} from 'lucide-react';
import { explainError } from '@/lib/firebaseClient';
import { deleteEnquiry, setEnquiryStatus, type Enquiry } from '@/lib/siteAdmin';
import { fieldLabel } from './content/labels';
import {
  card,
  fieldClass,
  formatWhen,
  Notice,
  PageHead,
  secondaryButton,
} from './ui';

/** Spreadsheets run cells that start with these as formulas, so they are defused. */
const csvCell = (text: string) =>
  `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;

function downloadCsv(items: Enquiry[]) {
  const names = [
    ...new Set(items.flatMap((item) => Object.keys(item.details))),
  ];
  const rows = [
    ['Received', 'Form', 'Status', ...names.map(fieldLabel)],
    ...items.map((item) => [
      item.at?.toISOString() ?? '',
      item.source,
      item.status,
      ...names.map((name) => item.details[name] ?? ''),
    ]),
  ];
  const text = `﻿${rows.map((row) => row.map(csvCell).join(',')).join('\r\n')}`;
  const url = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'bsi-enquiries.csv';
  link.click();
  URL.revokeObjectURL(url);
}

/** Copies of what visitors sent through the website's forms. */
export function Enquiries({
  items,
  error: loadError,
  onChange,
}: {
  items: Enquiry[] | null;
  error: string;
  onChange: (items: Enquiry[]) => void;
}) {
  const [filter, setFilter] = useState<'all' | Enquiry['status']>('all');
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  async function run(item: Enquiry, action: () => Promise<void>) {
    setBusy(item.id);
    setError('');
    try {
      await action();
    } catch (cause) {
      setError(explainError(cause, 'That did not work. Try again.'));
    } finally {
      setBusy('');
    }
  }

  const toggle = (item: Enquiry) =>
    run(item, async () => {
      const status = item.status === 'new' ? 'done' : 'new';
      await setEnquiryStatus(item.id, status);
      onChange(
        (items ?? []).map((old) =>
          old.id === item.id ? { ...old, status } : old
        )
      );
    });
  const remove = (item: Enquiry) => {
    if (
      window.confirm(
        `Delete the enquiry from ${item.name}? This cannot be undone.`
      )
    ) {
      void run(item, async () => {
        await deleteEnquiry(item.id);
        onChange((items ?? []).filter((old) => old.id !== item.id));
      });
    }
  };

  const words = search.trim().toLowerCase();
  const shown = (items ?? []).filter(
    (item) =>
      (filter === 'all' || item.status === filter) &&
      (!words ||
        [item.name, item.email, ...Object.values(item.details)]
          .join(' ')
          .toLowerCase()
          .includes(words))
  );

  return (
    <>
      <PageHead
        title="Enquiries"
        intro="A copy of every message sent through the website’s forms. They are also emailed to you."
      >
        <button
          type="button"
          disabled={!shown.length}
          onClick={() => downloadCsv(shown)}
          className={secondaryButton}
        >
          <Download className="h-4 w-4" />
          Download for Excel
        </button>
      </PageHead>
      {(error || loadError) && (
        <Notice tone="error">{error || loadError}</Notice>
      )}
      <div className="mb-4 flex flex-wrap gap-2">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search"
          aria-label="Search enquiries"
          className={`${fieldClass} max-w-xs`}
        />
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value as typeof filter)}
          aria-label="Show"
          className={`${fieldClass} max-w-40`}
        >
          <option value="all">All</option>
          <option value="new">New</option>
          <option value="done">Handled</option>
        </select>
      </div>
      {items === null ? (
        <LoaderCircle className="mx-auto my-16 h-7 w-7 animate-spin text-[#0066ff]" />
      ) : shown.length === 0 ? (
        <p className={`${card} p-10 text-center text-sm text-slate-500`}>
          {items.length
            ? 'Nothing matches.'
            : 'No enquiries yet. New ones appear here.'}
        </p>
      ) : (
        <ul className="space-y-3">
          {shown.map((item) => (
            <li key={item.id} className={`${card} p-5`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="flex flex-wrap items-center gap-2 font-semibold text-slate-900">
                    {item.name}
                    {item.status === 'new' && (
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#0066ff]">
                        new
                      </span>
                    )}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {formatWhen(item.at)} · {item.source}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`mailto:${encodeURIComponent(item.email)}`}
                    className={secondaryButton}
                  >
                    <Mail className="h-4 w-4" />
                    Reply
                  </a>
                  <button
                    type="button"
                    disabled={busy === item.id}
                    onClick={() => void toggle(item)}
                    className={secondaryButton}
                  >
                    {item.status === 'new' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Undo2 className="h-4 w-4" />
                    )}
                    {item.status === 'new' ? 'Mark as handled' : 'Mark as new'}
                  </button>
                  <button
                    type="button"
                    disabled={busy === item.id}
                    onClick={() => remove(item)}
                    className={`${secondaryButton} hover:text-rose-600`}
                    aria-label={`Delete the enquiry from ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                {Object.entries(item.details)
                  .filter(([name]) => name !== 'name')
                  .map(([name, value]) => (
                    <div
                      key={name}
                      className={value.length > 80 ? 'sm:col-span-2' : ''}
                    >
                      <dt className="text-xs font-semibold text-slate-500">
                        {fieldLabel(name)}
                      </dt>
                      <dd className="break-words whitespace-pre-wrap text-slate-900">
                        {value}
                      </dd>
                    </div>
                  ))}
              </dl>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
