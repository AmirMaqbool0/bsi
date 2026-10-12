'use client';

import { useEffect, useRef } from 'react';
import { Sparkles, TrendingUp, Check } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import { BrandMark } from '@/components/ui/BrandMark';

/**
 * Services hero visual — one connected system rather than floating objects:
 * a central website, linked by data lines to a mobile app, an AI agent, analytics and
 * the brand system. Panels assemble on load (CSS, via `.is-ready`) and drift with the
 * cursor at different depths (fine pointers only). Pure HTML/SVG — no WebGL needed.
 */
export function ServicesSystem() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const id = window.setTimeout(() => el.classList.add('is-ready'), 150);
    const fine = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    ).matches;
    if (!fine) return () => window.clearTimeout(id);
    const layers = Array.from(
      el.querySelectorAll<HTMLElement>('[data-depth]')
    ).map((n) => ({
      d: Number(n.dataset.depth),
      x: gsap.quickTo(n, 'x', { duration: 1.1, ease: 'power3.out' }),
      y: gsap.quickTo(n, 'y', { duration: 1.1, ease: 'power3.out' }),
    }));
    const move = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      layers.forEach((l) => {
        l.x(nx * 30 * l.d);
        l.y(ny * 22 * l.d);
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <div ref={root} className="sv2-sys" aria-hidden="true">
      {/* connections */}
      <svg
        className="sv2-sys__wires"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {[
          'M50 46 C 40 40, 30 34, 18 30',
          'M50 46 C 62 36, 74 26, 84 20',
          'M50 52 C 64 60, 76 68, 86 74',
          'M50 52 C 38 62, 28 72, 16 80',
        ].map((d, i) => (
          <g key={i}>
            <path d={d} className="sv2-sys__wire" pathLength={1} />
            <path
              d={d}
              className="sv2-sys__flow"
              pathLength={1}
              style={{ animationDelay: `${i * 0.6}s` }}
            />
          </g>
        ))}
      </svg>

      {/* centre: website */}
      <div
        className="sv2-sys__panel sv2-sys__web"
        data-depth="0.6"
        style={{ ['--d' as string]: 0 }}
      >
        <div className="sv2-sys__chrome">
          <i />
          <i />
          <i />
          <span>yourbrand.com</span>
        </div>
        <div className="sv2-sys__web-body">
          <div className="sv2-sys__web-nav">
            <b>YourBrand</b>
            <span />
            <span />
            <span />
          </div>
          <p className="sv2-sys__web-h">Built to grow.</p>
          <span className="sv2-sys__line sv2-sys__line--lg" />
          <span className="sv2-sys__line" />
          <span className="sv2-sys__btn">Get started</span>
          <div className="sv2-sys__web-grid">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      {/* AI agent */}
      <div
        className="sv2-sys__panel sv2-sys__ai"
        data-depth="1.2"
        style={{ ['--d' as string]: 1 }}
      >
        <p className="sv2-sys__tag">
          <Sparkles size={12} /> AI agent
        </p>
        <p className="sv2-sys__msg sv2-sys__msg--in">
          Can I book for Thursday?
        </p>
        <p className="sv2-sys__msg sv2-sys__msg--out">
          Thursday 3:00 PM is free ✓
        </p>
      </div>

      {/* analytics */}
      <div
        className="sv2-sys__panel sv2-sys__stats"
        data-depth="1.4"
        style={{ ['--d' as string]: 2 }}
      >
        <p className="sv2-sys__tag">
          <TrendingUp size={12} /> Growth
        </p>
        <svg viewBox="0 0 120 50" className="sv2-sys__chart">
          <path
            d="M0 44 C 20 40, 30 34, 46 30 S 76 18, 92 12 S 112 6, 120 4"
            pathLength={1}
          />
        </svg>
      </div>

      {/* mobile app */}
      <div
        className="sv2-sys__panel sv2-sys__phone"
        data-depth="1.8"
        style={{ ['--d' as string]: 3 }}
      >
        <span className="sv2-sys__notch" />
        <span className="sv2-sys__card">
          <small>Today</small>
          <b>2 bookings</b>
        </span>
        <span className="sv2-sys__row" />
        <span className="sv2-sys__row" />
        <span className="sv2-sys__ok">
          <Check size={11} /> Confirmed
        </span>
      </div>

      {/* brand */}
      <div
        className="sv2-sys__panel sv2-sys__brand"
        data-depth="1.1"
        style={{ ['--d' as string]: 4 }}
      >
        <BrandMark size={44} />
        <span className="sv2-sys__swatches">
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}
