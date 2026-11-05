'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { SmoothScroll } from './SmoothScroll';

/**
 * The public site's frame: smooth scrolling, navigation, footer, custom cursor and grain.
 * /admin opts out, because they get in the way of a text editor.
 */
export function SiteChrome({
  before,
  after,
  children,
}: {
  before: ReactNode;
  after: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return <main id="main-content">{children}</main>;
  }
  return (
    <>
      <SmoothScroll>
        {before}
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        {after}
      </SmoothScroll>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
