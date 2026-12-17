import type { Metadata } from 'next';
import { NotFoundMessage } from '@/components/common/NotFoundMessage';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
  // a 404 must not inherit the root layout's canonical (which points at the home page)
  alternates: { canonical: null },
};

export default function NotFound() {
  return <NotFoundMessage />;
}
