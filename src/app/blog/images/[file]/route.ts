import { getArticleImage } from '@/lib/blogData.server';

/**
 * Serves images stored inside blog posts as ordinary files. File names carry a content hash,
 * so browsers can keep them for good; the CDN rechecks daily in case a post was deleted.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const image = await getArticleImage((await params).file);
  if (!image) return new Response('Not found', { status: 404 });
  return new Response(new Uint8Array(image.bytes), {
    headers: {
      'Content-Type': image.type,
      'Cache-Control': 'public, max-age=31536000, s-maxage=86400, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
