import { createDocument, isPubliclyReadable } from '@/lib/firestoreRest';

const SOURCES = ['Home page form', 'Start a Project form'];
const MAX_BODY = 20_000;
const COLLECTION = 'enquiries';

/** A light brake on repeated posts from one visitor (per server instance). */
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 10;
const recent = new Map<string, number[]>();

function tooMany(visitor: string): boolean {
  const now = Date.now();
  const times = (recent.get(visitor) ?? []).filter((t) => now - t < WINDOW_MS);
  times.push(now);
  if (recent.size > 5000) recent.clear();
  recent.set(visitor, times);
  return times.length > MAX_PER_WINDOW;
}

/** Until the Firestore rules are published, anyone could read what is stored: then store nothing. */
let checked = { at: 0, isPrivate: false };
async function isPrivate(): Promise<boolean> {
  if (Date.now() - checked.at > WINDOW_MS || !checked.isPrivate) {
    checked = {
      at: Date.now(),
      isPrivate: !(await isPubliclyReadable(COLLECTION)),
    };
  }
  return checked.isPrivate;
}

const refuse = (status: number) => Response.json({ ok: false }, { status });

/** Keeps a copy of each enquiry for the inbox in /admin. The forms also email it. */
export async function POST(request: Request) {
  const visitor = request.headers.get('x-forwarded-for')?.split(',')[0] ?? '';
  if (tooMany(visitor)) return refuse(429);

  const text = await request.text();
  if (text.length > MAX_BODY) return refuse(413);
  let id: unknown, source: unknown, fields: unknown;
  try {
    ({ id, source, fields } = JSON.parse(text));
  } catch {
    return refuse(400);
  }
  if (
    typeof id !== 'string' ||
    !/^[A-Za-z0-9-]{8,64}$/.test(id) ||
    typeof source !== 'string' ||
    !SOURCES.includes(source) ||
    typeof fields !== 'object' ||
    fields === null
  ) {
    return refuse(400);
  }
  const details: Record<string, string> = {};
  for (const [name, value] of Object.entries(fields)) {
    if (!/^[A-Za-z]{1,30}$/.test(name) || typeof value !== 'string') continue;
    if (value.trim()) details[name] = value.trim().slice(0, 5000);
  }
  const { name = '', email = '' } = details;
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return refuse(400);

  try {
    const saved =
      (await isPrivate()) &&
      (await createDocument(
        COLLECTION,
        id,
        {
          source,
          name: name.slice(0, 200),
          email: email.slice(0, 254),
          details: JSON.stringify(details),
        },
        new Date()
      ));
    return saved ? Response.json({ ok: true }) : refuse(503);
  } catch {
    return refuse(503);
  }
}
