'use client';
import { useEffect, useState } from 'react';
export function PageLoader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), 1050);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div className={`loader ${done ? 'is-done' : ''}`} aria-hidden="true">
      <div className="loader-inner">
        <div className="loader-logo">
          <span className="brand-mark">BSi</span> INNOVATION
        </div>
        <div className="loader-line">
          <span />
        </div>
      </div>
    </div>
  );
}
