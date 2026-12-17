'use client';

import { scrollChromeCopy } from '@/content/copy/shared';
import { useContent } from '@/components/common/ContentProvider';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { recordPath } from '@/lib/navHistory';
import { ArrowUpRight } from 'lucide-react';

/**
 * Global scroll chrome: a hairline progress indicator (all devices) and an
 * unobtrusive sticky CTA on mobile that appears after the hero and hides near the contact flow.
 */
export function ScrollChrome() {
  const copy = useContent('copy.shared.scrollChrome', scrollChromeCopy);
  const bar = useRef<HTMLDivElement>(null);
  const [showCta, setShowCta] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    recordPath(pathname);
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      const contact = document.getElementById('contact');
      const nearContact = contact
        ? contact.getBoundingClientRect().top < window.innerHeight * 1.1
        : false;
      const onInquiry = window.location.pathname.startsWith('/start-project');
      setShowCta(
        window.scrollY > window.innerHeight * 0.9 && !nearContact && !onInquiry
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div ref={bar} />
      </div>
      <Link
        href="/start-project"
        className={`sticky-cta ${showCta ? 'is-visible' : ''}`}
        tabIndex={showCta ? 0 : -1}
        aria-hidden={!showCta}
      >
        {copy.button} <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </>
  );
}
