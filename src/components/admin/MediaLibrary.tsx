'use client';
/* eslint-disable @next/next/no-img-element -- thumbnails of files the site's image loader doesn't resize. */

import { useCallback, useEffect, useState } from 'react';
import { Copy, LoaderCircle, Trash2, Upload } from 'lucide-react';
import { explainError } from '@/lib/firebaseClient';
import {
  deleteMedia,
  IMAGE_TYPES,
  listMedia,
  uploadMedia,
  type MediaItem,
} from '@/lib/mediaAdmin';
import { loadStored } from '@/lib/siteAdmin';
import { listAllPosts } from '@/lib/blogAdmin';
import {
  card,
  Dialog,
  fieldClass,
  Notice,
  PageHead,
  primaryButton,
} from './ui';

/** Pictures that come with the website's code. */
const BUILT_IN = [
  '/images/optimized/ai-orchestration',
  '/images/optimized/signal-architecture',
  '/images/services/ai-solutions.jpg',
  '/images/services/web-dev.jpg',
  '/images/services/mobile-apps.jpg',
  '/images/services/design-brand.jpg',
  '/images/services/seo-edge.jpg',
  '/images/services/marketing.jpg',
  '/og.jpg',
];

/** Optimised pictures are stored without an extension, in two sizes. */
export const pictureSrc = (url: string) =>
  url.startsWith('/images/optimized/') ? `${url}-960.webp` : url;

function useMedia() {
  const [items, setItems] = useState<MediaItem[] | null>(null);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(0);

  const load = useCallback(async () => {
    try {
      setItems(await listMedia());
    } catch (cause) {
      setItems([]);
      setError(explainError(cause, 'Could not load the pictures.'));
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  /** Uploads one after another; returns the ones that worked. */
  async function upload(files: File[]): Promise<MediaItem[]> {
    setError('');
    const done: MediaItem[] = [];
    const failed: string[] = [];
    for (const [i, file] of files.entries()) {
      setUploading(files.length - i);
      try {
        const item = await uploadMedia(file);
        done.push(item);
        setItems((old) => [item, ...(old ?? [])]);
      } catch (cause) {
        failed.push(`${file.name}: ${explainError(cause, 'upload failed')}`);
      }
    }
    setUploading(0);
    if (failed.length) setError(failed.join(' '));
    return done;
  }

  return { items, setItems, error, setError, uploading, upload };
}

function UploadButton({
  uploading,
  onFiles,
  multiple = true,
}: {
  uploading: number;
  onFiles: (files: File[]) => void;
  multiple?: boolean;
}) {
  return (
    <label className={`${primaryButton} cursor-pointer`}>
      {uploading ? (
        <LoaderCircle className="h-4 w-4 animate-spin" />
      ) : (
        <Upload className="h-4 w-4" />
      )}
      {uploading
        ? `Uploading${uploading > 1 ? ` (${uploading} left)` : ''}…`
        : multiple
          ? 'Upload pictures'
          : 'Upload a picture'}
      <input
        type="file"
        accept={IMAGE_TYPES.join(',')}
        multiple={multiple}
        disabled={uploading > 0}
        className="sr-only"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = '';
          if (files.length) onFiles(files);
        }}
      />
    </label>
  );
}

/** Lets a field take a picture from the library, a new upload or a web address. */
export function MediaPicker({
  onPick,
  onClose,
}: {
  onPick: (url: string) => void;
  onClose: () => void;
}) {
  const { items, error, uploading, upload } = useMedia();
  const [address, setAddress] = useState('');
  const tile = (url: string, name: string) => (
    <button
      key={url}
      type="button"
      onClick={() => onPick(url)}
      title={name}
      className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-left outline-offset-2 hover:border-[#0066ff]"
    >
      <img
        src={pictureSrc(url)}
        alt={name}
        loading="lazy"
        className="h-28 w-full object-cover"
      />
      <span className="block truncate bg-white px-2 py-1.5 text-xs text-slate-600">
        {name}
      </span>
    </button>
  );
  return (
    <Dialog title="Choose a picture" onClose={onClose}>
      {error && <Notice tone="error">{error}</Notice>}
      <div className="mb-5 flex flex-wrap items-end gap-3">
        <UploadButton
          uploading={uploading}
          multiple={false}
          onFiles={async (files) => {
            const [item] = await upload(files);
            if (item) onPick(item.url);
          }}
        />
        <div className="flex min-w-64 flex-1 gap-2">
          <input
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="or paste an address: https://…"
            aria-label="Picture address"
            className={fieldClass}
          />
          <button
            type="button"
            disabled={!/^https:\/\/\S+$/.test(address.trim())}
            onClick={() => onPick(address.trim())}
            className={primaryButton}
          >
            Use
          </button>
        </div>
      </div>
      {items === null ? (
        <LoaderCircle className="mx-auto my-10 h-6 w-6 animate-spin text-[#0066ff]" />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {items.map((item) => tile(item.url, item.name))}
          {BUILT_IN.map((url) => tile(url, url.split('/').pop() ?? url))}
        </div>
      )}
    </Dialog>
  );
}

/** All uploaded pictures: upload, copy the address, delete. */
export function MediaLibrary() {
  const { items, setItems, error, setError, uploading, upload } = useMedia();
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState('');

  async function handleDelete(item: MediaItem) {
    setBusy(item.id);
    setError('');
    setNotice('');
    try {
      const [stored, posts] = await Promise.all([loadStored(), listAllPosts()]);
      const used =
        Object.values(stored).some((json) => json.includes(item.url)) ||
        posts.some((post) =>
          `${post.image} ${post.contentHtml}`.includes(item.url)
        );
      const question = used
        ? `“${item.name}” is in use on the website and would disappear from it. Delete it anyway? This cannot be undone.`
        : `Delete “${item.name}”? This cannot be undone.`;
      if (window.confirm(question)) {
        await deleteMedia(item.id);
        setItems((old) => (old ?? []).filter((other) => other.id !== item.id));
        setNotice('Picture deleted.');
      }
    } catch (cause) {
      setError(explainError(cause, 'Could not delete the picture.'));
    } finally {
      setBusy('');
    }
  }

  return (
    <>
      <PageHead
        title="Pictures"
        intro="Upload pictures here or directly where you need them. They are made smaller automatically, so the website stays fast."
      >
        <UploadButton
          uploading={uploading}
          onFiles={(files) => void upload(files)}
        />
      </PageHead>
      {error && <Notice tone="error">{error}</Notice>}
      {notice && <Notice tone="success">{notice}</Notice>}
      <div className={`${card} p-5`}>
        {items === null ? (
          <LoaderCircle className="mx-auto my-10 h-6 w-6 animate-spin text-[#0066ff]" />
        ) : items.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">
            No pictures uploaded yet.
          </p>
        ) : (
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <li
                key={item.id}
                className="overflow-hidden rounded-xl border border-slate-200"
              >
                <a href={item.url} target="_blank" rel="noreferrer">
                  <img
                    src={item.url}
                    alt={item.name}
                    loading="lazy"
                    className="h-36 w-full bg-slate-100 object-contain"
                  />
                </a>
                <div className="flex items-center justify-between gap-2 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {item.width} × {item.height} ·{' '}
                      {Math.max(1, Math.round(item.bytes / 1024))} KB
                    </p>
                  </div>
                  <div className="flex gap-1 text-slate-500">
                    <button
                      type="button"
                      onClick={async () => {
                        await navigator.clipboard
                          .writeText(item.url)
                          .then(() => setNotice(`Copied ${item.url}`))
                          .catch(() => setError('Could not copy the address.'));
                      }}
                      className="rounded p-1.5 hover:text-[#0066ff]"
                      aria-label={`Copy the address of ${item.name}`}
                      title="Copy address"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={busy === item.id}
                      onClick={() => void handleDelete(item)}
                      className="rounded p-1.5 hover:text-rose-600 disabled:opacity-40"
                      aria-label={`Delete ${item.name}`}
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
