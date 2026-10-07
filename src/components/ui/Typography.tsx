'use client';

import type { ElementType, ReactNode } from 'react';
import { useSplitText } from '@/hooks/useMotionHooks';

export function Eyebrow({
  children,
  index,
  className = '',
}: {
  children: ReactNode;
  index?: string;
  className?: string;
}) {
  return (
    <p className={`eyebrow ${className}`}>
      {index && <span className="eyebrow__index">{index}</span>}
      <span>{children}</span>
    </p>
  );
}

interface RevealTextProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  mode?: 'chars' | 'words' | 'lines';
  id?: string;
  delay?: number;
}

/** Heading with masked word / character reveal on scroll. */
export function RevealText({
  as: Tag = 'h2',
  children,
  className = '',
  mode = 'words',
  id,
  delay = 0,
}: RevealTextProps) {
  const ref = useSplitText<HTMLElement>(mode, { delay });
  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  index?: string;
  title: ReactNode;
  id: string;
  intro?: ReactNode;
  align?: 'split' | 'stack';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  id,
  intro,
  align = 'split',
  className = '',
}: SectionHeadingProps) {
  return (
    <header
      className={`section-heading section-heading--${align} ${className}`}
    >
      <div>
        {eyebrow && <Eyebrow index={index}>{eyebrow}</Eyebrow>}
        <RevealText id={id} className="h-display">
          {title}
        </RevealText>
      </div>
      {intro && (
        <p className="section-heading__intro" data-reveal>
          {intro}
        </p>
      )}
    </header>
  );
}
