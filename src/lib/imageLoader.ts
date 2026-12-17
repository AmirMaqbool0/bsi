/**
 * Image loader. Images under /images/optimized/<name> are pre-generated WebP variants
 * (<name>-960.webp, <name>-1920.webp); everything else, including the media library, is
 * served as it is.
 * To add a new optimised image, export both widths into public/images/optimized/.
 */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (src.startsWith('/images/optimized/')) {
    return `${src}-${width <= 960 ? 960 : 1920}.webp`;
  }
  return `${src}${src.includes('?') ? '&' : '?'}w=${width}`;
}
