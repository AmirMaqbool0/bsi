import { readDocument } from '@/lib/firestoreRest';

const TYPES: Record<string, string> = {
  webp: 'image/webp',
  jpg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  avif: 'image/avif',
};

/** Pictures from the media library in /admin. A file never changes once uploaded. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const [, id, extension] =
    /^([a-z0-9-]{1,100})\.([a-z]+)$/.exec((await params).file) ?? [];
  const type = TYPES[extension];
  const stored =
    id && type ? await readDocument(`site_media_data/${id}`) : null;
  if (typeof stored?.data !== 'string') {
    return new Response('Not found', { status: 404 });
  }
  return new Response(Buffer.from(stored.data, 'base64'), {
    headers: {
      'Content-Type': type,
      'Cache-Control': 'public, max-age=31536000, s-maxage=86400, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
