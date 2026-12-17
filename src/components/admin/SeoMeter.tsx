'use client';

/**
 * Search results cut titles and descriptions by width, not by character count, so these show
 * both. Widths use Google's desktop result fonts and limits (as Yoast and Rank Math do).
 */
const LIMITS = {
  title: { min: 50, max: 60, pixels: 580, font: '400 20px Arial, sans-serif' },
  description: {
    min: 140,
    max: 160,
    pixels: 920,
    font: '400 14px Arial, sans-serif',
  },
};
type Kind = keyof typeof LIMITS;

let context: CanvasRenderingContext2D | null | undefined;

function pixelWidth(text: string, kind: Kind): number {
  if (typeof document === 'undefined') return 0;
  context ??= document.createElement('canvas').getContext('2d');
  if (!context) return 0;
  context.font = LIMITS[kind].font;
  return Math.round(context.measureText(text).width);
}

/** The text as Google would show it: cut at a word, with an ellipsis, when it's too wide. */
export function asSearchResult(text: string, kind: Kind): string {
  if (pixelWidth(text, kind) <= LIMITS[kind].pixels) return text;
  const words = text.split(' ');
  while (
    words.length > 1 &&
    pixelWidth(`${words.join(' ')} ...`, kind) > LIMITS[kind].pixels
  ) {
    words.pop();
  }
  return `${words.join(' ')} ...`;
}

/** Character count and pixel width of a meta title or description, with a progress bar. */
export function SeoMeter({ kind, value }: { kind: Kind; value: string }) {
  const { min, max, pixels } = LIMITS[kind];
  const width = pixelWidth(value, kind);
  const [tone, bar, advice] = !value
    ? ['text-slate-400', 'bg-slate-300', 'Empty: a default is used']
    : width > pixels
      ? [
          'text-rose-600',
          'bg-rose-500',
          'Too wide: Google will cut the end off',
        ]
      : value.length < min
        ? ['text-amber-600', 'bg-amber-500', 'Short: there is room for more']
        : ['text-emerald-600', 'bg-emerald-500', 'Good length'];
  return (
    <div className="mt-2">
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full transition-all ${bar}`}
          style={{ width: `${Math.min(100, (width / pixels) * 100)}%` }}
        />
      </div>
      <div
        className={`mt-1 flex flex-wrap justify-between gap-x-4 text-[11px] font-bold ${tone}`}
      >
        <span>{advice}</span>
        <span>
          {value.length}/{max} characters · {width}/{pixels} px
        </span>
      </div>
    </div>
  );
}
