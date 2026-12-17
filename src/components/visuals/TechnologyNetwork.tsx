'use client';

import type { CSSProperties } from 'react';
import { useContent } from '@/components/common/ContentProvider';
import { technologies as technologiesDefault } from '@/content/solutions';
import { techIcons } from '@/content/techIcons';
import { BrandMark } from '@/components/ui/BrandMark';

/** Orbital constellation: three slow counter-rotating rings of technologies around the BSi core. */
export function TechnologyNetwork() {
  const technologies = useContent(
    'solutions.technologies',
    technologiesDefault
  );
  const rings = [
    { r: 30, items: technologies.slice(0, 3), speed: 70 },
    { r: 46, items: technologies.slice(3, 7), speed: 95 },
    { r: 62, items: technologies.slice(7, 14), speed: 130 },
  ];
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
                      <TechBadge name={t.name} mono={t.mono} />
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

/** Real brand icon in a dark badge; falls back to the two-letter monogram if no icon exists. */
function TechBadge({ name, mono }: { name: string; mono: string }) {
  const icon = techIcons[name];
  if (!icon) return <span className="tech-net__mono">{mono}</span>;
  return (
    <span className="tech-net__mono tech-net__mono--icon">
      <svg viewBox="0 0 24 24" role="img" aria-label={icon.title}>
        <path d={icon.path} fill={icon.color} />
      </svg>
    </span>
  );
}
