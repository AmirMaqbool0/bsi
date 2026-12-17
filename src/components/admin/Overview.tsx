'use client';

import { useEffect, useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { listAllPosts } from '@/lib/blogAdmin';
import { placeOf } from '@/lib/content/editors';
import {
  isDatabaseOpen,
  listHistory,
  type Enquiry,
  type HistoryEntry,
} from '@/lib/siteAdmin';
import { card, formatWhen, Notice, PageHead } from './ui';

const TASKS = [
  { id: 'home', title: 'Edit the home page', text: 'Text, buttons, pictures' },
  { id: 'articles', title: 'Write an article', text: 'Blog posts, categories' },
  { id: 'projects', title: 'Add a project', text: 'Your selected work' },
  { id: 'reviews', title: 'Add a review', text: 'What clients say' },
  {
    id: 'contact',
    title: 'Contact details',
    text: 'Phone, email, social media',
  },
  { id: 'seo', title: 'Google titles', text: 'Title and description per page' },
];

/** Start page: warnings, what is new, and shortcuts. */
export function Overview({ enquiries }: { enquiries: Enquiry[] | null }) {
  const [isOpen, setIsOpen] = useState(false);
  const [articles, setArticles] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryEntry[] | null>(null);

  useEffect(() => {
    let active = true;
    void isDatabaseOpen().then((open) => active && setIsOpen(open));
    listAllPosts()
      .then((posts) => active && setArticles(posts.length))
      .catch(() => {});
    listHistory(5)
      .then((entries) => active && setHistory(entries))
      .catch(() => active && setHistory([]));
    return () => {
      active = false;
    };
  }, []);

  const figures = [
    {
      id: 'enquiries',
      label: 'New enquiries',
      value: enquiries?.filter((item) => item.status === 'new').length,
    },
    { id: 'articles', label: 'Saved articles', value: articles },
  ];

  return (
    <>
      <PageHead
        title="Overview"
        intro="Choose what you want to change from the menu."
      />
      {isOpen && (
        <Notice tone="warning">
          <p className="flex items-center gap-2 font-semibold">
            <TriangleAlert className="h-4 w-4 shrink-0" />
            The database is not protected yet
          </p>
          <p className="mt-1">
            Until its security rules are published, strangers can change the
            website, and enquiries are not stored here. In the Firebase Console,
            open Firestore Database → Rules, paste the file
            firebase/firestore.rules from the website’s code, and press Publish.
          </p>
        </Notice>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {figures.map((figure) => (
          <a
            key={figure.id}
            href={`#${figure.id}`}
            className={`${card} p-5 hover:border-[#0066ff]`}
          >
            <span className="text-sm text-slate-600">{figure.label}</span>
            <span className="mt-1 block text-3xl font-bold text-slate-900">
              {figure.value ?? '–'}
            </span>
          </a>
        ))}
      </div>
      <h2 className="mt-8 mb-3 font-semibold text-slate-900">Common tasks</h2>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {TASKS.map((task) => (
          <a
            key={task.id}
            href={`#${task.id}`}
            className={`${card} p-4 hover:border-[#0066ff]`}
          >
            <span className="block font-semibold text-slate-900">
              {task.title}
            </span>
            <span className="text-sm text-slate-500">{task.text}</span>
          </a>
        ))}
      </div>
      <h2 className="mt-8 mb-3 font-semibold text-slate-900">Latest changes</h2>
      <div className={`${card} divide-y divide-slate-200 px-5`}>
        {!history?.length && (
          <p className="py-5 text-sm text-slate-500">
            {history ? 'Nothing has been changed yet.' : 'Loading…'}
          </p>
        )}
        {history?.map((entry) => (
          <p
            key={entry.id}
            className="flex flex-wrap justify-between gap-2 py-3 text-sm"
          >
            <span className="font-semibold text-slate-900">
              {placeOf(entry.key)}
            </span>
            <span className="text-slate-500">
              {formatWhen(entry.at)} · {entry.by}
            </span>
          </p>
        ))}
      </div>
    </>
  );
}
