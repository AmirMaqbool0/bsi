'use client';

import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useMagnetic } from '@/hooks/useMotionHooks';

type Variant = 'solid' | 'ghost' | 'light';

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
  strength?: number;
}

/** Primary CTA. The pill drifts toward the cursor; label and arrow move independently. */
export function MagneticButton({
  href,
  children,
  variant = 'solid',
  className = '',
  icon = true,
  strength = 0.25,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  useMagnetic(ref, strength);
  const isExternal = href.startsWith('mailto:') || href.startsWith('http');
  const inner = (
    <>
      <span className="btn__fill" aria-hidden="true" />
      <span className="btn__label" data-magnetic-inner>
        <span
          className="btn__text"
          data-text={typeof children === 'string' ? children : undefined}
        >
          {children}
        </span>
        {icon && (
          <span className="btn__icon" aria-hidden="true">
            <ArrowUpRight size={16} strokeWidth={2} />
            <ArrowUpRight size={16} strokeWidth={2} />
          </span>
        )}
      </span>
    </>
  );
  const cls = `btn btn--${variant} ${className}`;
  if (isExternal) {
    return (
      <a ref={ref} href={href} className={cls} data-cursor="link">
        {inner}
      </a>
    );
  }
  return (
    <Link ref={ref} href={href} className={cls} data-cursor="link">
      {inner}
    </Link>
  );
}
