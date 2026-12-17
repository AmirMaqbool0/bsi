'use client';

import { inquirySuccessCopy } from '@/content/copy/start';
import { useContent } from '@/components/common/ContentProvider';
import { useEffect, useRef } from 'react';
import { siteConfig } from '@/config/site';
import { MagneticButton } from '@/components/ui/MagneticButton';

/** Shown only after the server confirms the inquiry was stored. */
export function InquirySuccess({ reference }: { reference: string | null }) {
  const copy = useContent('copy.start.inquirySuccess', inquirySuccessCopy);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  return (
    <div className="iq-success" role="status">
      <svg className="iq-success__mark" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="30" pathLength={1} />
        <path d="M20 33 L28.5 41 L44 24" pathLength={1} />
      </svg>
      <h2 ref={heading} tabIndex={-1} className="iq-success__title">
        {copy.heading} <span className="text-silver">{copy.headingAccent}</span>
      </h2>
      <p className="iq-success__text">
        {copy.text} {siteConfig.name}
        {copy.text2}
      </p>
      {reference && (
        <p className="iq-success__ref">
          {copy.text3} <b>{reference}</b>
        </p>
      )}
      <div className="iq-success__actions">
        <MagneticButton href="/">{copy.button}</MagneticButton>
        <MagneticButton href="/services" variant="ghost">
          {copy.button2}
        </MagneticButton>
        <MagneticButton href="/products" variant="ghost">
          {copy.button3}
        </MagneticButton>
      </div>
    </div>
  );
}
