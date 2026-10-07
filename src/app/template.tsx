import { ViewTransition } from 'react';

/**
 * Page transitions via React <ViewTransition> + the browser View Transitions API.
 * The outgoing page dims and recedes, the incoming page rises through a mask
 * (see "Page transitions" in styles/base.css). Unsupported browsers simply navigate.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
