import { revalidateTag } from 'next/cache';
import { BLOG_TAG } from '@/lib/blogData.server';
import { SITE_TAG } from '@/lib/content/siteContent.server';
import { firebaseConfig } from '@/lib/firebaseConfig';

/** True when the Firebase ID token is valid and its user has an admins/<uid> record. */
async function isAdminToken(token: string): Promise<boolean> {
  let uid: unknown;
  try {
    uid = JSON.parse(
      Buffer.from(token.split('.')[1] ?? '', 'base64url').toString()
    ).user_id;
  } catch {
    return false;
  }
  if (typeof uid !== 'string' || !/^[A-Za-z0-9]+$/.test(uid)) return false;
  // Firestore checks the token's signature and expiry before answering.
  const response = await fetch(
    `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/admins/${uid}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    }
  );
  return response.ok;
}

/** Called by /admin after a change: refreshes every page, the sitemap and llms.txt at once. */
export async function POST(request: Request) {
  const token = /^Bearer (.+)$/.exec(
    request.headers.get('authorization') ?? ''
  )?.[1];
  const allowed = token ? await isAdminToken(token).catch(() => false) : false;
  if (!allowed) return Response.json({ ok: false }, { status: 401 });
  revalidateTag(BLOG_TAG, { expire: 0 });
  revalidateTag(SITE_TAG, { expire: 0 });
  return Response.json({ ok: true });
}
