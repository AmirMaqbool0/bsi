import type { CSSProperties } from 'react';
import { technologies } from '@/content/solutions';
import { BrandMark } from '@/components/ui/BrandMark';

const rings = [
  { r: 30, items: technologies.slice(0, 3), speed: 70 },
  { r: 46, items: technologies.slice(3, 7), speed: 95 },
  { r: 62, items: technologies.slice(7, 12), speed: 130 },
];

/** Orbital constellation: three slow counter-rotating rings of technologies around the BSi core. */
export function TechnologyNetwork() {
  return (
    <div className="tech-net" aria-hidden="true">
      <div className="tech-net__core">
        <BrandMark size={78} tone="silver" glow />
      </div>
      {rings.map((ring, ri) => (
        <div
          key={ri}
          className={`tech-net__ring ${ri % 2 ? 'is-reverse' : ''}`}
          style={
            {
              '--r': `${ring.r}%`,
              '--speed': `${ring.speed}s`,
            } as CSSProperties
          }
        >
          <div className="tech-net__orbit">
            {ring.items.map((t, i) => {
              const a = (i / ring.items.length) * 360 + ri * 25;
              return (
                <span
                  key={t.name}
                  className="tech-net__arm"
                  style={{ '--a': `${a}deg` } as CSSProperties}
                >
                  <span className="tech-net__pos">
                    <span className="tech-net__chip" data-tech>
                      <span className="tech-net__mono">{t.mono}</span>
                      <span className="tech-net__name">{t.name}</span>
                    </span>
                  </span>
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
