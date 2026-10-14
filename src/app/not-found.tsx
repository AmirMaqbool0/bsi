import type { Metadata } from 'next';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
  // a 404 must not inherit the root layout's canonical (which points at the home page)
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <div className="page page--center">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow__index">404</span>
          <span>Signal lost</span>
        </p>
        <h1 className="page__title">
          This page <span className="text-silver">isn&rsquo;t built yet.</span>
        </h1>
        <p className="page__lede">
          The link may be outdated. Let&rsquo;s get you back on track.
        </p>
        <div className="page__cta">
          <MagneticButton href="/">Back to home</MagneticButton>
        </div>
      </div>
    </div>
  );
}
