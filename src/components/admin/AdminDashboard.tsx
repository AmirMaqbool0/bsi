'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import {
  CircleHelp,
  ExternalLink,
  FileText,
  History as HistoryIcon,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LayoutList,
  LoaderCircle,
  LogOut,
  Menu,
  Newspaper,
  Phone,
  Search,
  Sparkles,
  X,
  type LucideIcon,
} from 'lucide-react';
import { isBlogAdmin } from '@/lib/blogAdmin';
import {
  allEditors,
  collectionEditors,
  pageEditors,
} from '@/lib/content/editors';
import { auth, explainError } from '@/lib/firebaseClient';
import {
  listEnquiries,
  loadStored,
  type Enquiry,
  type Stored,
} from '@/lib/siteAdmin';
import { BlogManager } from './BlogManager';
import { ContentEditor } from './content/ContentEditor';
import { Enquiries } from './Enquiries';
import { Help } from './Help';
import { History } from './History';
import { MediaLibrary } from './MediaLibrary';
import { Overview } from './Overview';
import { SignIn } from './SignIn';
import { Notice, PageHead, primaryButton, secondaryButton } from './ui';

interface MenuItem {
  id: string;
  title: string;
  icon: LucideIcon;
}
const MENU: { title?: string; items: MenuItem[] }[] = [
  {
    items: [
      { id: 'overview', title: 'Overview', icon: LayoutDashboard },
      { id: 'enquiries', title: 'Enquiries', icon: Inbox },
      { id: 'articles', title: 'Articles', icon: Newspaper },
    ],
  },
  {
    title: 'Pages',
    items: pageEditors.map(({ id, title }) => ({ id, title, icon: FileText })),
  },
  {
    title: 'Content',
    items: [
      ...collectionEditors.map(({ id, title }) => ({
        id,
        title,
        icon: LayoutList,
      })),
      { id: 'pictures', title: 'Pictures', icon: ImageIcon },
    ],
  },
  {
    title: 'Settings',
    items: [
      { id: 'contact', title: 'Contact details', icon: Phone },
      { id: 'seo', title: 'SEO', icon: Search },
      { id: 'ai-assistants', title: 'AI assistants', icon: Sparkles },
      { id: 'history', title: 'History', icon: HistoryIcon },
      { id: 'help', title: 'Help', icon: CircleHelp },
    ],
  },
];
const IDS = new Set(MENU.flatMap(({ items }) => items.map(({ id }) => id)));
const viewFromAddress = () => {
  const id = window.location.hash.slice(1);
  return IDS.has(id) ? id : 'overview';
};

const Spinner = ({ label }: { label: string }) => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <LoaderCircle
      className="h-8 w-8 animate-spin text-[#0066ff]"
      aria-label={label}
    />
  </div>
);

/** Lets only signed-in admins through. The Firestore rules enforce the same on the server. */
export function AdminDashboard() {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState('');

  useEffect(
    () =>
      onAuthStateChanged(auth, async (nextUser) => {
        setReady(false);
        setUser(nextUser);
        setIsAdmin(false);
        setError('');
        if (nextUser) {
          try {
            setIsAdmin(await isBlogAdmin(nextUser.uid));
          } catch (cause) {
            setError(explainError(cause, 'Could not check your access.'));
          }
        }
        setReady(true);
      }),
    []
  );

  if (!ready) {
    return (
      <div className="admin-root min-h-screen">
        <Spinner label="Checking your access" />
      </div>
    );
  }
  if (!user) return <SignIn />;
  if (!isAdmin) {
    return (
      <section className="admin-root flex min-h-screen flex-col items-center justify-center px-5 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Admin access required
        </h1>
        <p className="mt-3 max-w-xl text-slate-600">
          You are signed in, but this account (UID <code>{user.uid}</code>) is
          not in the <code>admins</code> list in Firestore.
        </p>
        {error && (
          <p role="alert" className="mt-4 text-sm text-rose-700">
            {error}
          </p>
        )}
        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className={primaryButton}
          >
            Try again
          </button>
          <button
            type="button"
            onClick={() => void signOut(auth)}
            className={secondaryButton}
          >
            Sign out
          </button>
        </div>
      </section>
    );
  }
  return <Workspace email={user.email ?? ''} />;
}

/** The menu and whichever part of the dashboard is open. */
function Workspace({ email }: { email: string }) {
  const [view, setView] = useState('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [stored, setStored] = useState<Stored | null>(null);
  const [loadError, setLoadError] = useState('');
  const [enquiries, setEnquiries] = useState<Enquiry[] | null>(null);
  const [enquiryError, setEnquiryError] = useState('');
  const dirty = useRef(false);
  const viewRef = useRef('overview');

  const onDirty = useCallback((value: boolean) => {
    dirty.current = value;
  }, []);
  const canLeave = useCallback(
    () =>
      !dirty.current ||
      window.confirm('You have unsaved changes. Leave without saving them?'),
    []
  );

  const load = useCallback(async () => {
    setLoadError('');
    try {
      setStored(await loadStored());
    } catch (cause) {
      setLoadError(explainError(cause, 'Could not load the website content.'));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  // New enquiries may have arrived since the last look.
  useEffect(() => {
    if (view !== 'overview' && view !== 'enquiries') return;
    listEnquiries()
      .then((items) => {
        setEnquiries(items);
        setEnquiryError('');
      })
      .catch((cause) => {
        setEnquiries((old) => old ?? []);
        setEnquiryError(explainError(cause, 'Could not load the enquiries.'));
      });
  }, [view]);

  useEffect(() => {
    const show = () => {
      const next = viewFromAddress();
      if (next === viewRef.current) return;
      if (!canLeave()) {
        window.history.replaceState(null, '', `#${viewRef.current}`);
        return;
      }
      dirty.current = false;
      viewRef.current = next;
      setView(next);
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    show();
    const warn = (event: BeforeUnloadEvent) => {
      if (dirty.current) event.preventDefault();
    };
    window.addEventListener('hashchange', show);
    window.addEventListener('beforeunload', warn);
    return () => {
      window.removeEventListener('hashchange', show);
      window.removeEventListener('beforeunload', warn);
    };
  }, [canLeave]);

  const editor = allEditors.find((page) => page.id === view);
  const needsContent = Boolean(editor) || view === 'history';
  const unread = enquiries?.filter((item) => item.status === 'new').length ?? 0;

  let body: ReactNode;
  if (needsContent && !stored) {
    body = loadError ? (
      <>
        <Notice tone="error">{loadError}</Notice>
        <button
          type="button"
          onClick={() => void load()}
          className={primaryButton}
        >
          Try again
        </button>
      </>
    ) : (
      <Spinner label="Loading" />
    );
  } else if (editor && stored) {
    body = (
      <>
        <PageHead title={editor.title} intro={editor.intro} />
        <ContentEditor
          key={editor.id}
          page={editor}
          stored={stored}
          onStored={setStored}
          onDirty={onDirty}
        />
      </>
    );
  } else if (view === 'history' && stored) {
    body = <History stored={stored} onStored={setStored} />;
  } else if (view === 'articles') {
    body = <BlogManager onDirty={onDirty} />;
  } else if (view === 'enquiries') {
    body = (
      <Enquiries
        items={enquiries}
        error={enquiryError}
        onChange={setEnquiries}
      />
    );
  } else if (view === 'pictures') {
    body = <MediaLibrary />;
  } else if (view === 'help') {
    body = <Help />;
  } else {
    body = <Overview enquiries={enquiries} />;
  }

  return (
    <div className="admin-root min-h-screen lg:pl-64">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <span className="font-bold text-slate-900">BSi dashboard</span>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="admin-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="rounded-lg border border-slate-300 p-2"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>
      <nav
        id="admin-menu"
        aria-label="Dashboard"
        className={`fixed inset-y-0 left-0 z-20 w-64 flex-col overflow-y-auto border-r border-slate-200 bg-white pt-16 pb-4 lg:flex lg:pt-6 ${
          menuOpen ? 'flex' : 'hidden'
        }`}
      >
        <p className="hidden px-6 pb-4 text-lg font-bold text-slate-900 lg:block">
          BSi dashboard
        </p>
        <div className="flex-1 space-y-5 px-3">
          {MENU.map((group, i) => (
            <div key={group.title ?? i}>
              {group.title && (
                <p className="mb-1 px-3 text-xs font-semibold text-slate-500">
                  {group.title}
                </p>
              )}
              <ul>
                {group.items.map(({ id, title, icon: Icon }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={view === id ? 'page' : undefined}
                      onClick={() => {
                        if (view === id) setMenuOpen(false);
                      }}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium ${
                        view === id
                          ? 'bg-blue-50 text-[#0066ff]'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="flex-1">{title}</span>
                      {id === 'enquiries' && unread > 0 && (
                        <span className="rounded-full bg-[#0066ff] px-2 text-xs font-semibold text-white">
                          {unread}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 border-t border-slate-200 px-3 pt-4">
          <p className="truncate px-3 pb-2 text-xs text-slate-500">{email}</p>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            <ExternalLink className="h-4 w-4" />
            View website
          </a>
          <button
            type="button"
            onClick={() => {
              if (canLeave()) {
                dirty.current = false;
                void signOut(auth);
              }
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </nav>
      <div className="px-4 pt-6 pb-24 sm:px-8 lg:pt-8">{body}</div>
    </div>
  );
}
