'use client';

import type { ReactNode } from 'react';
import { useReveal } from '@/hooks/useMotionHooks';

/** Client wrapper so server-rendered pages can use `[data-reveal]` scroll reveals. */
export function RevealSection({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section';
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
