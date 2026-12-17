'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import {
  ExternalLink,
  Eye,
  EyeOff,
  LoaderCircle,
  LogOut,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { formatDate, posts as builtInPosts } from '@/content/blog';
import {
  auth,
  deleteManagedPost,
  isBlogAdmin,
  listAllPosts,
  listCategories,
  refreshWebsite,
} from '@/lib/blogAdmin';
import {
  DEFAULT_CATEGORIES,
  postPath,
  type ManagedPost,
} from '@/lib/managedPosts';
import { BlogEditor } from './BlogEditor';
import { CategoryManager } from './CategoryManager';

const fieldClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#0066ff] focus:ring-2 focus:ring-[#0066ff]/10';
const secondaryButton =
  'inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50';
const iconButton =
  'rounded-lg border border-slate-300 p-2 text-slate-600 hover:text-[#0066ff] disabled:opacity-50';

const errorCode = (cause: unknown) =>
  cause && typeof cause === 'object' && 'code' in cause
    ? String((cause as { code: unknown }).code)
    : '';

const messageOf = (cause: unknown, fallback: string) =>
  cause instanceof Error ? cause.message : fallback;

/** Blog admin: Firebase sign-in, the article list, and the editor. */
export function BlogAdminDashboard() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [posts, setPosts] = useState<ManagedPost[]>([]);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [isEditing, setIsEditing] = useState(false);
  const [editingPost, setEditingPost] = useState<ManagedPost | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadPosts = useCallback(async () => {
    try {
      setPosts(await listAllPosts());
      setCategories(await listCategories());
    } catch (cause) {
      setError(
        messageOf(cause, 'Could not load articles. Check the Firestore rules.')
      );
    }
  }, []);

  useEffect(
    () =>
      onAuthStateChanged(auth, async (nextUser) => {
        setAuthReady(false);
        setUser(nextUser);
        setIsAdmin(false);
        setError('');
        if (nextUser) {
          try {
            setIsAdmin(await isBlogAdmin(nextUser.uid));
          } catch (cause) {
            setError(messageOf(cause, 'Could not verify admin access.'));
          }
        }
        setAuthReady(true);
      }),
    []
  );

  useEffect(() => {
    if (isAdmin) void loadPosts();
  }, [isAdmin, loadPosts]);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword('');
    } catch (cause) {
      const code = errorCode(cause);
      if (
        code === 'auth/invalid-credential' ||
        code === 'auth/user-not-found' ||
        code === 'auth/wrong-password'
      ) {
        setError(
          'Invalid email or password. Please check your details or use the password reset below.'
        );
      } else if (code === 'auth/too-many-requests') {
        setError(
          'Access is temporarily locked after several failed attempts. Reset your password or try again later.'
        );
      } else if (code === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else if (code === 'auth/network-request-failed') {
        setError('Network error. Please check your internet connection.');
      } else if (
        code === 'auth/operation-not-allowed' ||
        code === 'auth/configuration-not-found'
      ) {
        setError(
          'Email/Password sign-in is not enabled for this Firebase project yet. Enable it in Firebase Console > Authentication.'
        );
      } else {
        setError(messageOf(cause, 'Sign-in failed.'));
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleForgotPassword() {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Enter your admin email address first, then request the reset.');
      return;
    }
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await sendPasswordResetEmail(auth, trimmedEmail);
      setNotice(
        `If ${trimmedEmail} has an account, a password reset link is on its way. Check your inbox.`
      );
    } catch (cause) {
      setError(messageOf(cause, 'Could not send the reset email.'));
    } finally {
      setBusy(false);
    }
  }

  function openEditor(post: ManagedPost | null) {
    setEditingPost(post);
    setIsEditing(true);
    setError('');
    setNotice('');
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
      setError(messageOf(cause, 'Could not delete the article.'));
    } finally {
      setBusy(false);
    }
  }

  if (!authReady) {
    return (
      <div className="admin-root flex min-h-screen items-center justify-center">
        <LoaderCircle
          className="h-8 w-8 animate-spin text-[#0066ff]"
          aria-label="Checking admin access"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="admin-root flex min-h-screen items-center justify-center px-5">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
          <span className="font-mono text-xs font-bold tracking-widest text-[#0066ff] uppercase">
            BSi Innovation / Content Studio
          </span>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            Admin sign in
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Sign in with the Firebase account authorized to manage BSi Innovation
            articles.
          </p>
          <form onSubmit={handleSignIn} className="mt-7 space-y-4">
            <label className="block text-sm font-semibold text-slate-900">
              Email
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={`mt-1.5 ${fieldClass}`}
              />
            </label>
            <label className="block text-sm font-semibold text-slate-900">
              Password
              <div className="relative mt-1.5">
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className={`${fieldClass} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </label>
            {notice && (
              <p
                role="status"
                className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"
              >
                {notice}
              </p>
            )}
            {error && (
              <p
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
              >
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-lg bg-[#0066ff] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0052cc] disabled:opacity-60"
            >
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
            <div className="pt-1 text-center">
              <button
                type="button"
                onClick={handleForgotPassword}
                disabled={busy}
                className="text-xs font-semibold text-[#0066ff] hover:underline disabled:opacity-50"
              >
                Forgot your password? Send reset email
              </button>
            </div>
          </form>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="admin-root flex min-h-screen flex-col items-center justify-center px-5 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Admin access required
        </h1>
        <p className="mt-3 max-w-xl text-slate-600">
          This account is signed in, but its UID (<code>{user.uid}</code>) has no{' '}
          <code>admins/UID</code> record in Firestore.
        </p>
        {error && (
          <p role="alert" className="mt-4 text-sm text-rose-700">
            {error}
          </p>
        )}
        <button
          onClick={() => signOut(auth)}
          className={`mt-6 ${secondaryButton}`}
        >
          Sign out
        </button>
      </section>
    );
  }

  return (
    <section className="admin-root min-h-screen px-5 pt-8 pb-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold tracking-widest text-[#0066ff] uppercase">
              BSi Innovation / Content Studio
            </span>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Blog admin
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Create, edit and publish articles to the website.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {/* A full page load restores the site's scroll and cursor behaviour. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/blog" className={secondaryButton}>
              <ExternalLink className="h-4 w-4" />
              View blog
            </a>
            <button onClick={() => signOut(auth)} className={secondaryButton}>
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="mb-5 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
          >
            {error}
          </p>
        )}
        {notice && (
          <p
            role="status"
            className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
          >
            {notice}
          </p>
        )}

        {isEditing ? (
          <BlogEditor
            initialPost={editingPost}
            categories={categories}
            onSaved={(message) => {
              setIsEditing(false);
              setEditingPost(null);
              setNotice(message);
              void loadPosts();
            }}
            onCancel={() => {
              setIsEditing(false);
              setEditingPost(null);
            }}
          />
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
                        {post.publishedAt &&
                          ` · ${formatDate(post.publishedAt)}`}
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
                The website also shows {builtInPosts.length} built-in articles that
                live in the site code, so they aren&rsquo;t listed or editable here.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
