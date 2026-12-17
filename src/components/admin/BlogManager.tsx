'use client';

import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, LoaderCircle, Pencil, Plus, Trash2 } from 'lucide-react';
import { formatDate, posts as builtInPosts } from '@/content/blog';
import {
  deleteManagedPost,
  listAllPosts,
  listCategories,
  refreshWebsite,
} from '@/lib/blogAdmin';
import { explainError } from '@/lib/firebaseClient';
import {
  DEFAULT_CATEGORIES,
  postPath,
  type ManagedPost,
} from '@/lib/managedPosts';
import { BlogEditor } from './BlogEditor';
import { CategoryManager } from './CategoryManager';
import { iconButton, Notice, PageHead, secondaryButton } from './ui';

/** Articles and blog categories. */
export function BlogManager({
  onDirty,
}: {
  onDirty: (dirty: boolean) => void;
}) {
  const [posts, setPosts] = useState<ManagedPost[] | null>(null);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [isEditing, setIsEditing] = useState(false);
  const [editingPost, setEditingPost] = useState<ManagedPost | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadPosts = useCallback(async () => {
    try {
      const [nextPosts, nextCategories] = await Promise.all([
        listAllPosts(),
        listCategories(),
      ]);
      setPosts(nextPosts);
      setCategories(nextCategories);
    } catch (cause) {
      setPosts((old) => old ?? []);
      setError(explainError(cause, 'Could not load the articles.'));
    }
  }, []);
  useEffect(() => {
    void loadPosts();
  }, [loadPosts]);
  useEffect(() => () => onDirty(false), [onDirty]);

  function openEditor(post: ManagedPost | null) {
    setEditingPost(post);
    setIsEditing(true);
    setError('');
    setNotice('');
  }

  function closeEditor() {
    setIsEditing(false);
    setEditingPost(null);
    onDirty(false);
  }

  async function handleDelete(post: ManagedPost) {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) {
      return;
    }
    setBusy(true);
    setError('');
    try {
      await deleteManagedPost(post.slug);
      const live = await refreshWebsite();
      await loadPosts();
      setNotice(
        live
          ? 'Article deleted and removed from the website, sitemap and llms.txt.'
          : 'Article deleted. The website will drop it within 5 minutes.'
      );
    } catch (cause) {
      setError(explainError(cause, 'Could not delete the article.'));
    } finally {
      setBusy(false);
    }
  }

  if (isEditing) {
    return (
      // Typing anywhere in the editor counts as an unsaved change.
      <div onInput={() => onDirty(true)}>
        <BlogEditor
          initialPost={editingPost}
          categories={categories}
          onSaved={(message) => {
            closeEditor();
            setNotice(message);
            void loadPosts();
          }}
          onCancel={closeEditor}
        />
      </div>
    );
  }
  return (
    <>
      <PageHead
        title="Articles"
        intro="Create, edit and publish blog articles, and manage their categories."
      >
        <a
          href="/blog"
          target="_blank"
          rel="noreferrer"
          className={secondaryButton}
        >
          <ExternalLink className="h-4 w-4" />
          View blog
        </a>
      </PageHead>
      {error && <Notice tone="error">{error}</Notice>}
      {notice && <Notice tone="success">{notice}</Notice>}
      {posts === null ? (
        <LoaderCircle className="mx-auto my-16 h-7 w-7 animate-spin text-[#0066ff]" />
      ) : (
        <>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Articles</h2>
                <p className="text-sm text-slate-500">
                  {posts.length} saved article{posts.length === 1 ? '' : 's'}
                </p>
              </div>
              <button
                onClick={() => openEditor(null)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0066ff] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0052cc]"
              >
                <Plus className="h-4 w-4" />
                New article
              </button>
            </div>
            <div className="divide-y divide-slate-200">
              {posts.length === 0 && (
                <p className="py-10 text-center text-sm text-slate-500">
                  No articles yet. Create your first post.
                </p>
              )}
              {posts.map((post) => (
                <div
                  key={post.slug}
                  className="flex flex-wrap items-center justify-between gap-4 py-4"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">
                        {post.title}
                      </h3>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          post.status === 'published'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {post.status}
                      </span>
                      {post.featured && (
                        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#0066ff]">
                          featured
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-mono text-xs break-all text-slate-500">
                      {postPath(post.slug)} · {post.category}
                      {post.publishedAt && ` · ${formatDate(post.publishedAt)}`}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {post.status === 'published' && (
                      <a
                        href={postPath(post.slug)}
                        target="_blank"
                        rel="noreferrer"
                        className={iconButton}
                        aria-label={`View ${post.title}`}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      onClick={() => openEditor(post)}
                      className={iconButton}
                      aria-label={`Edit ${post.title}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      disabled={busy}
                      onClick={() => void handleDelete(post)}
                      className={`${iconButton} hover:text-rose-600`}
                      aria-label={`Delete ${post.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <CategoryManager
            categories={categories}
            posts={posts}
            onChanged={async (message) => {
              await loadPosts();
              setNotice(message);
            }}
          />
          {builtInPosts.length > 0 && (
            <p className="mt-4 text-xs text-slate-500">
              The website also shows {builtInPosts.length} built-in articles
              that live in the site code, so they aren&rsquo;t listed or
              editable here.
            </p>
          )}
        </>
      )}
    </>
  );
}
