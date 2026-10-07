import type { CSSProperties } from 'react';

/** Official BSi Innovation artwork (white on transparent), served from /public/brand. */
const MARK_SRC = '/brand/bsi-mark-512.webp';
const MARK_RATIO = 1790 / 1115; // trimmed monogram, width / height
const LOGO_SRC = '/brand/bsi-logo-640.webp';
const LOGO_SRC_2X = '/brand/bsi-logo.webp';
const LOGO_RATIO = 2000 / 1749; // full lockup, width / height

type Tone = 'white' | 'silver';

interface MarkProps {
  /** Rendered width in px (height follows the artwork's aspect ratio). */
  size?: number;
  className?: string;
  /** Soft blue glow behind the artwork. */
  glow?: boolean;
  /** `silver` paints the artwork with the metallic gradient (via CSS mask). */
  tone?: Tone;
}

function Artwork({
  src,
  srcSet,
  hiSrc,
  ratio,
  size,
  className,
  glow,
  tone,
}: Required<Omit<MarkProps, 'className'>> & {
  src: string;
  srcSet?: string;
  hiSrc?: string;
  ratio: number;
  className: string;
}) {
  const width = size;
  const height = Math.round(size / ratio);
  const cls = `brand-art ${glow ? 'brand-art--glow' : ''} ${className}`;
  if (tone === 'silver') {
    return (
      <span
        className={`${cls} brand-art--silver`}
        style={
          {
            width,
            height,
            '--brand-src': `url(${hiSrc ?? src})`,
          } as CSSProperties
        }
        aria-hidden="true"
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static brand asset, pre-optimised
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? `${width}px` : undefined}
      width={width}
      height={height}
      alt=""
      aria-hidden="true"
      decoding="async"
      draggable={false}
      className={cls}
    />
  );
}

/** The BSi monogram on its own. */
export function BrandMark({
  size = 48,
  className = '',
  glow = false,
  tone = 'white',
}: MarkProps) {
  return (
    <Artwork
      src={MARK_SRC}
      ratio={MARK_RATIO}
      size={size}
      className={className}
      glow={glow}
      tone={tone}
    />
  );
}

/** Full lockup: monogram + INNOVATION + “Turning Ideas Into Innovation”. */
export function BrandLogo({
  size = 320,
  className = '',
  glow = false,
  tone = 'white',
}: MarkProps) {
  return (
    <Artwork
      src={LOGO_SRC}
      srcSet={`${LOGO_SRC} 640w, ${LOGO_SRC_2X} 1200w`}
      hiSrc={LOGO_SRC_2X}
      ratio={LOGO_RATIO}
      size={size}
      className={className}
      glow={glow}
      tone={tone}
    />
  );
}
