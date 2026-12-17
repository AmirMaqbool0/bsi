/**
 * Firestore over REST, for the public site: no SDK, and only what the rules let everyone do
 * (or, with a token, what they let that signed-in user do).
 */
import { firebaseConfig } from './firebaseConfig';

const { projectId, apiKey } = firebaseConfig;
export const FIRESTORE_ROOT = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;

type Value = Record<string, unknown>;
export type Fields = Record<string, Value>;

function fromValue(value: Value): unknown {
  if ('stringValue' in value) return value.stringValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return value.doubleValue;
  if ('timestampValue' in value) return value.timestampValue;
  if ('arrayValue' in value) {
    const { values = [] } = value.arrayValue as { values?: Value[] };
    return values.map(fromValue);
  }
  if ('mapValue' in value) {
    return fromFields((value.mapValue as { fields?: Fields }).fields);
  }
  return null;
}

export const fromFields = (fields: Fields = {}): Record<string, unknown> =>
  Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, fromValue(value)])
  );

/** Always fresh: the callers do the caching. */
export const requestInit = (): RequestInit => ({
  signal: AbortSignal.timeout(10_000),
  cache: 'no-store',
});

interface RestDocument {
  name: string;
  fields?: Fields;
}
const idOf = ({ name }: RestDocument) => name.split('/').pop() ?? '';

/** All documents of a collection. None when the rules don't allow reading it (403). */
export async function listDocuments(collection: string) {
  const found: { id: string; data: Record<string, unknown> }[] = [];
  let pageToken = '';
  do {
    const query = new URLSearchParams({ key: apiKey, pageSize: '300' });
    if (pageToken) query.set('pageToken', pageToken);
    const response = await fetch(
      `${FIRESTORE_ROOT}/${collection}?${query}`,
      requestInit()
    );
    if (response.status === 403) return [];
    if (!response.ok) throw new Error(`Firestore list: ${response.status}`);
    const page = (await response.json()) as {
      documents?: RestDocument[];
      nextPageToken?: string;
    };
    for (const item of page.documents ?? []) {
      found.push({ id: idOf(item), data: fromFields(item.fields) });
    }
    pageToken = page.nextPageToken ?? '';
  } while (pageToken);
  return found;
}

/** One document, or null if it doesn't exist or isn't public. */
export async function readDocument(path: string) {
  const response = await fetch(
    `${FIRESTORE_ROOT}/${path}?key=${apiKey}`,
    requestInit()
  );
  if (response.status === 403 || response.status === 404) return null;
  if (!response.ok) throw new Error(`Firestore read: ${response.status}`);
  return fromFields(((await response.json()) as RestDocument).fields);
}

/** Whether anyone, without signing in, can read a collection. */
export async function isPubliclyReadable(collection: string) {
  const response = await fetch(
    `${FIRESTORE_ROOT}/${collection}?key=${apiKey}&pageSize=1`,
    requestInit()
  );
  return response.ok;
}

/** Creates a document of text fields. `id` makes a repeated call harmless. */
export async function createDocument(
  collection: string,
  id: string,
  fields: Record<string, string>,
  createdAt: Date
) {
  const response = await fetch(
    `${FIRESTORE_ROOT}/${collection}?key=${apiKey}&documentId=${id}`,
    {
      ...requestInit(),
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          ...Object.fromEntries(
            Object.entries(fields).map(([key, stringValue]) => [
              key,
              { stringValue },
            ])
          ),
          createdAt: { timestampValue: createdAt.toISOString() },
        },
      }),
    }
  );
  // 409: the same enquiry was already saved.
  return response.ok || response.status === 409;
}
