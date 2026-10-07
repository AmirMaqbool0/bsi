import localFont from 'next/font/local';

// Self-hosted variable fonts (bundled from @fontsource-variable at build time — no runtime CDN).
export const fontSans = localFont({
  src: '../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
  variable: '--font-sans',
  weight: '200 800',
  display: 'swap',
  preload: true,
});

export const fontMono = localFont({
  src: '../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  variable: '--font-mono',
  weight: '100 800',
  display: 'swap',
  preload: false,
});

// Legacy aliases kept so older, unused components still type-check.
export const fontDisplay = fontSans;
export const fontBody = fontSans;
