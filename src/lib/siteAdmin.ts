/** Reading and saving website content, its history and the enquiries. For /admin only. */
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  defaults,
  isContentKey,
  resolveContent,
  type ContentKey,
} from './content/registry';
import { difference } from './content/rules';
import { auth, db } from './firebaseClient';
import { isPubliclyReadable } from './firestoreRest';

const CONTENT = 'site_content';
const HISTORY = 'site_history';
const ENQUIRIES = 'enquiries';
/** A history entry holds the old and new version, and a document at most 1 MiB. */
const MAX_VALUE_BYTES = 450_000;

/** Stored JSON by section key; sections that were never edited are missing. */
export type Stored = Partial<Record<ContentKey, string>>;

export async function loadStored(): Promise<Stored> {
  const snapshot = await getDocs(collection(db, CONTENT));
  const stored: Stored = {};
  for (const item of snapshot.docs) {
    const { value } = item.data();
    if (isContentKey(item.id) && typeof value === 'string') {
      stored[item.id] = value;
    }
  }
  return stored;
}

/** What the website shows for a section. */
export function currentValue(key: ContentKey, stored: Stored): unknown {
  const json = stored[key];
  if (json === undefined) return defaults[key];
  try {
    return resolveContent(key, JSON.parse(json));
  } catch {
    return defaults[key];
  }
}

/** What has to be stored for a value; null when it equals the original. */
export function toStored(key: ContentKey, value: unknown): string | null {
  const change = difference(defaults[key], resolveContent(key, value));
  return change === undefined ? null : JSON.stringify(change);
}

/**
 * Saves sections together or not at all, with their previous version in the history. Refuses
 * when someone else saved one of them since `stored` was loaded, instead of overwriting it.
 */
export async function saveContent(
  changes: Partial<Record<ContentKey, string | null>>,
  stored: Stored,
  note = ''
): Promise<Stored> {
  const keys = Object.keys(changes) as ContentKey[];
  for (const key of keys) {
    if (new Blob([changes[key] ?? '']).size > MAX_VALUE_BYTES) {
      throw new Error('This section is too large to save. Remove some items.');
    }
  }
  const by = auth.currentUser?.email ?? 'admin';
  await runTransaction(db, async (transaction) => {
    const refs = keys.map((key) => doc(db, CONTENT, key));
    const current = await Promise.all(refs.map((ref) => transaction.get(ref)));
    current.forEach((item, i) => {
      const value: unknown = item.data()?.value;
      if ((value ?? undefined) !== stored[keys[i]]) {
        throw new Error(
          'Someone else changed this section while you were editing. Copy your text, reload the page, and make the change again.'
        );
      }
    });
    keys.forEach((key, i) => {
      const value = changes[key] ?? null;
      if (value === null) transaction.delete(refs[i]);
      else {
        transaction.set(refs[i], { value, updatedAt: serverTimestamp() });
      }
      transaction.set(doc(collection(db, HISTORY)), {
        key,
        before: stored[key] ?? null,
        after: value,
        by,
        note,
        at: serverTimestamp(),
      });
    });
  });
  const next = { ...stored };
  for (const key of keys) {
    const value = changes[key];
    if (value === null || value === undefined) delete next[key];
    else next[key] = value;
  }
  return next;
}

/* ---------- History ---------- */

export interface HistoryEntry {
  id: string;
  key: ContentKey;
  before: string | null;
  after: string | null;
  by: string;
  note: string;
  at: Date | null;
}

export async function listHistory(count = 100): Promise<HistoryEntry[]> {
  const snapshot = await getDocs(
    query(collection(db, HISTORY), orderBy('at', 'desc'), limit(count))
  );
  return snapshot.docs.flatMap((item) => {
    const data = item.data();
    if (typeof data.key !== 'string' || !isContentKey(data.key)) return [];
    const text = (value: unknown) => (typeof value === 'string' ? value : null);
    return [
      {
        id: item.id,
        key: data.key,
        before: text(data.before),
        after: text(data.after),
        by: String(data.by ?? ''),
        note: String(data.note ?? ''),
        at: data.at?.toDate?.() ?? null,
      },
    ];
  });
}

/* ---------- Enquiries ---------- */

export interface Enquiry {
  id: string;
  source: string;
  name: string;
  email: string;
  details: Record<string, string>;
  status: 'new' | 'done';
  at: Date | null;
}

export async function listEnquiries(): Promise<Enquiry[]> {
  const snapshot = await getDocs(
    query(collection(db, ENQUIRIES), orderBy('createdAt', 'desc'), limit(500))
  );
  return snapshot.docs.map((item) => {
    const data = item.data();
    let details: Record<string, string> = {};
    try {
      const parsed: unknown = JSON.parse(String(data.details));
      if (parsed && typeof parsed === 'object') {
        details = Object.fromEntries(
          Object.entries(parsed).map(([key, value]) => [key, String(value)])
        );
      }
    } catch {
      // Shown without its details.
    }
    return {
      id: item.id,
      source: String(data.source ?? ''),
      name: String(data.name ?? ''),
      email: String(data.email ?? ''),
      details,
      status: data.status === 'done' ? 'done' : 'new',
      at: data.createdAt?.toDate?.() ?? null,
    };
  });
}

export const setEnquiryStatus = (id: string, status: Enquiry['status']) =>
  updateDoc(doc(db, ENQUIRIES, id), { status });

export const deleteEnquiry = (id: string) => deleteDoc(doc(db, ENQUIRIES, id));

/* ---------- Safety ---------- */

/** True when visitors can read the admin list: the Firestore rules aren't published. */
export async function isDatabaseOpen(): Promise<boolean> {
  return isPubliclyReadable('admins').catch(() => false);
}
