'use client';

import { useContent } from '@/components/common/ContentProvider';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { notFoundCopy } from '@/content/copy/shared';

export function NotFoundMessage() {
  const copy = useContent('copy.shared.notFound', notFoundCopy);
  return (
    <div className="page page--center">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow__index">404</span>
          <span>{copy.smallLabel}</span>
        </p>
        <h1 className="page__title">
          {copy.heading}{' '}
          <span className="text-silver">{copy.headingAccent}</span>
        </h1>
        <p className="page__lede">{copy.text}</p>
        <div className="page__cta">
          <MagneticButton href="/">{copy.button}</MagneticButton>
        </div>
      </div>
    </div>
  );
}
