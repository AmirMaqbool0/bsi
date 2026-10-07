import type { CSSProperties } from 'react';
import type { Industry } from '@/content/solutions';
import { BrandMark } from '@/components/ui/BrandMark';

function Chart({
  type,
  seed,
}: {
  type: Industry['ui']['chart'];
  seed: number;
}) {
  if (type === 'ring') {
    return (
      <svg
        className="ind-chart ind-chart--ring"
        viewBox="0 0 42 42"
        aria-hidden="true"
      >
        <circle r="15.9" cx="21" cy="21" pathLength={100} className="track" />
        <circle
          r="15.9"
          cx="21"
          cy="21"
          pathLength={100}
          className="v"
          style={{ '--v': 40 + ((seed * 13) % 45) } as CSSProperties}
        />
        <circle
          r="10"
          cx="21"
          cy="21"
          pathLength={100}
          className="v2"
          style={{ '--v': 30 + ((seed * 7) % 50) } as CSSProperties}
        />
      </svg>
    );
  }
  if (type === 'bars') {
    return (
      <div className="ind-chart ind-chart--bars" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            style={
              {
                '--h': `${25 + ((i * (seed + 3) * 19) % 70)}%`,
                '--i': i,
              } as CSSProperties
            }
          />
        ))}
      </div>
    );
  }
  const pts = Array.from(
    { length: 9 },
    (_, i) => `${i * 37.5},${66 - i * 6 - ((i * (seed + 5) * 7) % 14)}`
  ).join(' ');
  return (
    <svg
      className="ind-chart ind-chart--line"
      viewBox="0 0 300 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline points={`0,80 ${pts} 300,80`} className="area" />
      <polyline points={pts} className="stroke" pathLength={1} />
    </svg>
  );
}

/** Data-driven industry interface — every industry gets its own app, metrics and live rows. */
export function IndustryStage({
  industry,
  seed,
}: {
  industry: Industry;
  seed: number;
}) {
  const { ui } = industry;
  return (
    <div className="ind-stage" key={industry.id} aria-hidden="true">
      <div className="ind-stage__side">
        <BrandMark size={26} />
        {Array.from({ length: 5 }, (_, i) => (
          <i key={i} className={i === 1 ? 'on' : ''} />
        ))}
      </div>
      <div className="ind-stage__main">
        <div className="ind-stage__top">
          <b>{ui.app}</b>
          <span className="sv-pill">
            <span className="dot" /> Live
          </span>
        </div>
        <div className="ind-stage__metrics">
          {ui.metrics.map((m, i) => (
            <div
              key={m.label}
              className="ind-stage__metric"
              style={{ '--i': i } as CSSProperties}
            >
              <small>{m.label}</small>
              <b>{m.value}</b>
            </div>
          ))}
        </div>
        <div className="ind-stage__chart">
          <Chart type={ui.chart} seed={seed} />
        </div>
        <ul className="ind-stage__rows">
          {ui.rows.map((r, i) => (
            <li key={r.title} style={{ '--i': i } as CSSProperties}>
              <span className="ind-stage__row-title">{r.title}</span>
              <span className="ind-stage__row-meta">{r.meta}</span>
              <span className="ind-stage__row-status">{r.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
