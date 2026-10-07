/**
 * Static-export image loader. Images under /images/optimized/<name> are pre-generated
 * WebP variants (<name>-960.webp, <name>-1920.webp); everything else is served as-is.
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
