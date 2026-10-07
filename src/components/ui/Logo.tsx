import Link from 'next/link';
import { BrandMark } from './BrandMark';

/** Navbar logo: the official BSi monogram + a quiet INNOVATION label. */
export function Logo({
  className = '',
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className={`logo ${className}`}
      aria-label="BSi Innovation — home"
      data-cursor="link"
    >
      <span className="logo__mark" data-logo-mark>
        <BrandMark size={56} />
      </span>
      {!compact && (
        <span className="logo__type" aria-hidden="true">
          Innovation
        </span>
      )}
    </Link>
  );
}
