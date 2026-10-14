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

    // Wires are measured from the real panel boxes (layout + parallax offset), so every
    // line starts on the website panel's edge and ends on its target panel's edge.
    const svg = el.querySelector<SVGSVGElement>('.sv2-sys__wires');
    const hub = el.querySelector<HTMLElement>('.sv2-sys__web');
    const wires = Array.from(el.querySelectorAll<SVGGElement>('[data-to]'));
    const box = (n: HTMLElement) => {
      const x = Number(gsap.getProperty(n, 'x')) || 0;
      const y = Number(gsap.getProperty(n, 'y')) || 0;
      return {
        cx: n.offsetLeft + x + n.offsetWidth / 2,
        cy: n.offsetTop + y + n.offsetHeight / 2,
        hw: n.offsetWidth / 2,
        hh: n.offsetHeight / 2,
      };
    };
    // point where the ray from a box's centre towards (tx, ty) leaves the box
    const edge = (b: ReturnType<typeof box>, tx: number, ty: number) => {
      const dx = tx - b.cx;
      const dy = ty - b.cy;
      const t = Math.min(
        b.hw / (Math.abs(dx) || 1e-6),
        b.hh / (Math.abs(dy) || 1e-6)
      );
      return [b.cx + dx * t, b.cy + dy * t];
    };
    const draw = () => {
      if (!svg || !hub) return;
      svg.setAttribute('viewBox', `0 0 ${el.offsetWidth} ${el.offsetHeight}`);
      const h = box(hub);
      wires.forEach((g) => {
        const target = el.querySelector<HTMLElement>(
          `.sv2-sys__${g.dataset.to}`
        );
        if (!target) return;
        const t = box(target);
        const [x1, y1] = edge(h, t.cx, t.cy);
        const [x2, y2] = edge(t, h.cx, h.cy);
        const mx = (x1 + x2) / 2;
        const d = `M${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
        g.querySelectorAll('path').forEach((p) => p.setAttribute('d', d));
      });
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);

    const fine = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    ).matches;
    if (!fine)
      return () => {
        window.clearTimeout(id);
        ro.disconnect();
      };
    gsap.ticker.add(draw);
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
      ro.disconnect();
      gsap.ticker.remove(draw);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <div ref={root} className="sv2-sys" aria-hidden="true">
      {/* connections */}
      <svg className="sv2-sys__wires" viewBox="0 0 100 100">
        {['ai', 'stats', 'phone', 'brand'].map((to, i) => (
          <g key={to} data-to={to}>
            <path className="sv2-sys__wire" />
            <path
              className="sv2-sys__flow"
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
