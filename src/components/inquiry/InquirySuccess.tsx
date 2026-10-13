'use client';

import { useEffect, useRef } from 'react';
import { siteConfig } from '@/config/site';
import { MagneticButton } from '@/components/ui/MagneticButton';

/** Shown only after the server confirms the inquiry was stored. */
export function InquirySuccess({ reference }: { reference: string | null }) {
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
        Your idea is <span className="text-silver">in motion.</span>
      </h2>
      <p className="iq-success__text">
        Thanks for reaching out to {siteConfig.name}. We&rsquo;ve received your
        project inquiry and will review the details.
      </p>
      {reference && (
        <p className="iq-success__ref">
          Your reference <b>{reference}</b>
        </p>
      )}
      <div className="iq-success__actions">
        <MagneticButton href="/">Back to Home</MagneticButton>
        <MagneticButton href="/services" variant="ghost">
          Explore Services
        </MagneticButton>
        <MagneticButton href="/products" variant="ghost">
          Explore AI Products
        </MagneticButton>
      </div>
    </div>
  );
}
