import type { ReactNode } from 'react';
import type { ContentScope } from '@/lib/content/registry';
import { getScope } from '@/lib/content/siteContent.server';
import { ContentProvider } from './ContentProvider';

/** Gives a page the content edited in /admin that it uses. */
export async function PageContent({
  scope,
  children,
}: {
  scope: ContentScope;
  children: ReactNode;
}) {
  return (
    <ContentProvider values={await getScope(scope)}>{children}</ContentProvider>
  );
}
