import type { Metadata } from 'next';
import { ManagedArticle } from '@/components/blog/ManagedArticle';

/**
 * Serves posts published in /admin since the last build. vercel.json (or public/.htaccess)
 * rewrites unknown /blog/<slug> URLs here; ManagedArticle reads the slug from the address bar
 * and sets the post's own title, canonical and social tags.
 */
export const metadata: Metadata = {
  title: { absolute: 'Article | BSi Innovation Blog' },
  alternates: { canonical: null },
};

export default function BlogViewPage() {
  return <ManagedArticle />;
}
