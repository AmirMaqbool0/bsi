import type { PrincipleGlyph, ProcessGlyph } from '@/content/about';

/**
 * Abstract line-and-node compositions for the About page principles and process.
 * Pure SVG — strokes draw in and nodes light up when an ancestor has `.is-active`.
 */
const Node = ({
  x,
  y,
  r = 5,
  d = 0,
}: {
  x: number;
  y: number;
  r?: number;
  d?: number;
}) => (
  <g className="glyph__node" style={{ ['--d' as string]: d }}>
    <circle cx={x} cy={y} r={r * 2.6} className="glyph__halo" />
    <circle cx={x} cy={y} r={r} className="glyph__dot" />
  </g>
);

const P = ({
  d,
  delay = 0,
  accent = false,
}: {
  d: string;
  delay?: number;
  accent?: boolean;
}) => (
  <path
    d={d}
    pathLength={1}
    className={`glyph__line ${accent ? 'glyph__line--accent' : ''}`}
    style={{ ['--d' as string]: delay }}
  />
);

const principleArt: Record<PrincipleGlyph, React.ReactNode> = {
  // Target: concentric focus on one point
  problem: (
    <>
      <circle cx="200" cy="200" r="150" className="glyph__ring" />
      <circle cx="200" cy="200" r="100" className="glyph__ring" />
      <circle
        cx="200"
        cy="200"
        r="50"
        className="glyph__ring glyph__ring--accent"
      />
      <P d="M40 200 H150" delay={1} />
      <P d="M250 200 H360" delay={1} />
      <P d="M200 40 V150" delay={2} />
      <P d="M200 250 V360" delay={2} />
      <Node x={200} y={200} r={8} d={3} />
    </>
  ),
  // Purpose: grid with one highlighted path
  purpose: (
    <>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect
            key={`${r}${c}`}
            x={70 + c * 70}
            y={70 + r * 70}
            width="50"
            height="50"
            rx="8"
            className="glyph__cell"
          />
        ))
      )}
      <P d="M95 95 L165 165 L235 165 L305 305" delay={1} accent />
      <Node x={95} y={95} d={1} />
      <Node x={305} y={305} r={7} d={4} />
    </>
  ),
  // Scale: stacked growing blocks
  scale: (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={70 + i * 56}
          y={300 - i * 50}
          width="40"
          height={30 + i * 50}
          rx="6"
          className="glyph__bar"
          style={{ ['--d' as string]: i }}
        />
      ))}
      <P d="M60 300 Q200 280 340 70" delay={2} accent />
      <Node x={340} y={70} r={7} d={5} />
    </>
  ),
  // AI: network converging to a core
  ai: (
    <>
      {[
        [70, 90],
        [70, 200],
        [70, 310],
        [330, 90],
        [330, 200],
        [330, 310],
      ].map(([x, y], i) => (
        <g key={i}>
          <P
            d={`M${x} ${y} Q200 ${y} 200 200`}
            delay={i * 0.5}
            accent={i % 2 === 0}
          />
          <Node x={x} y={y} r={4} d={i * 0.5} />
        </g>
      ))}
      <circle cx="200" cy="200" r="34" className="glyph__core" />
      <Node x={200} y={200} r={9} d={4} />
    </>
  ),
  // Simplify: tangle resolving into a straight line
  simplify: (
    <>
      <P d="M50 140 C90 40 130 260 170 120 S230 60 250 200" delay={0} />
      <P d="M50 260 C110 330 140 120 180 260 S240 330 250 200" delay={0.5} />
      <P d="M250 200 H350" delay={2} accent />
      <Node x={250} y={200} r={6} d={2} />
      <Node x={350} y={200} r={8} d={3} />
    </>
  ),
  // People: human-centred orbit
  people: (
    <>
      <circle cx="200" cy="200" r="130" className="glyph__ring" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        const x = 200 + Math.cos(a) * 130;
        const y = 200 + Math.sin(a) * 130;
        return (
          <g key={i}>
            <P
              d={`M200 200 L${x.toFixed(1)} ${y.toFixed(1)}`}
              delay={i * 0.4}
            />
            <Node x={x} y={y} r={6} d={i * 0.4 + 1} />
          </g>
        );
      })}
      <circle cx="200" cy="185" r="18" className="glyph__core" />
      <path
        d="M168 238 Q200 205 232 238"
        className="glyph__ring glyph__ring--accent"
      />
    </>
  ),
};

const processArt: Record<ProcessGlyph, React.ReactNode> = {
  signals: (
    <>
      {[60, 100, 140].map((r, i) => (
        <circle
          key={r}
          cx="200"
          cy="200"
          r={r}
          className="glyph__wave"
          style={{ ['--d' as string]: i }}
        />
      ))}
      <Node x={200} y={200} r={8} />
      <Node x={300} y={120} r={4} d={2} />
      <Node x={95} y={270} r={4} d={3} />
      <Node x={290} y={300} r={4} d={4} />
    </>
  ),
  architecture: (
    <>
      <rect
        x="150"
        y="60"
        width="100"
        height="56"
        rx="10"
        className="glyph__cell glyph__cell--on"
      />
      {[60, 170, 280].map((x, i) => (
        <rect
          key={x}
          x={x}
          y="190"
          width="70"
          height="44"
          rx="8"
          className="glyph__cell"
          style={{ ['--d' as string]: i }}
        />
      ))}
      {[60, 170, 280].map((x, i) => (
        <rect
          key={`b${x}`}
          x={x}
          y="290"
          width="70"
          height="44"
          rx="8"
          className="glyph__cell"
          style={{ ['--d' as string]: i + 3 }}
        />
      ))}
      <P
        d="M200 116 V150 H95 V190 M200 150 H205 V190 M200 150 H315 V190"
        delay={1}
        accent
      />
      <P d="M95 234 V290 M205 234 V290 M315 234 V290" delay={2} />
    </>
  ),
  ui: (
    <>
      <rect
        x="70"
        y="60"
        width="260"
        height="280"
        rx="18"
        className="glyph__frame"
      />
      <rect
        x="95"
        y="90"
        width="210"
        height="70"
        rx="10"
        className="glyph__fill"
      />
      <rect
        x="95"
        y="180"
        width="130"
        height="12"
        rx="6"
        className="glyph__cell glyph__cell--on"
      />
      <rect
        x="95"
        y="205"
        width="170"
        height="10"
        rx="5"
        className="glyph__cell"
      />
      <rect
        x="95"
        y="226"
        width="150"
        height="10"
        rx="5"
        className="glyph__cell"
      />
      <rect
        x="95"
        y="275"
        width="100"
        height="36"
        rx="18"
        className="glyph__cell glyph__cell--on"
      />
    </>
  ),
  code: (
    <>
      <rect
        x="60"
        y="70"
        width="280"
        height="260"
        rx="16"
        className="glyph__frame"
      />
      {[
        [90, 110, 120],
        [110, 140, 160],
        [110, 170, 100],
        [130, 200, 150],
        [110, 230, 120],
        [90, 260, 80],
      ].map(([x, y, w], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={w}
          height="10"
          rx="5"
          className={`glyph__cell ${i % 2 ? '' : 'glyph__cell--on'}`}
          style={{ ['--d' as string]: i }}
        />
      ))}
      <rect x="250" y="290" width="12" height="20" className="glyph__caret" />
    </>
  ),
  nodes: (
    <>
      {[
        [200, 200, 70, 110],
        [200, 200, 330, 110],
        [200, 200, 70, 290],
        [200, 200, 330, 290],
        [70, 110, 330, 110],
        [70, 290, 330, 290],
      ].map(([a, b, c, d], i) => (
        <P key={i} d={`M${a} ${b} L${c} ${d}`} delay={i * 0.5} accent={i < 4} />
      ))}
      {[
        [70, 110],
        [330, 110],
        [70, 290],
        [330, 290],
      ].map(([x, y], i) => (
        <Node key={i} x={x} y={y} r={6} d={i} />
      ))}
      <circle cx="200" cy="200" r="30" className="glyph__core" />
      <Node x={200} y={200} r={9} d={3} />
    </>
  ),
  deploy: (
    <>
      <rect
        x="80"
        y="250"
        width="240"
        height="70"
        rx="14"
        className="glyph__frame"
      />
      <P d="M200 250 V90" delay={0} accent />
      <path
        d="M180 120 L200 80 L220 120"
        className="glyph__ring glyph__ring--accent"
      />
      {[110, 160, 210, 260].map((x, i) => (
        <circle
          key={x}
          cx={x + 20}
          cy="285"
          r="6"
          className="glyph__led"
          style={{ ['--d' as string]: i }}
        />
      ))}
    </>
  ),
  growth: (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={70 + i * 46}
          y={310 - (40 + i * 38)}
          width="30"
          height={40 + i * 38}
          rx="5"
          className="glyph__bar"
          style={{ ['--d' as string]: i }}
        />
      ))}
      <P d="M70 290 C150 270 220 200 340 80" delay={2} accent />
      <Node x={340} y={80} r={8} d={5} />
    </>
  ),
};

export function PrincipleArt({ glyph }: { glyph: PrincipleGlyph }) {
  return (
    <svg className="glyph" viewBox="0 0 400 400" aria-hidden="true">
      {principleArt[glyph]}
    </svg>
  );
}

export function ProcessArt({ glyph }: { glyph: ProcessGlyph }) {
  return (
    <svg className="glyph" viewBox="0 0 400 400" aria-hidden="true">
      {processArt[glyph]}
    </svg>
  );
}

/** Any glyph from either set (used for the core-idea stages and story chapters). */
export function GlyphArt({ glyph }: { glyph: PrincipleGlyph | ProcessGlyph }) {
  const art =
    (processArt as Record<string, React.ReactNode>)[glyph] ??
    (principleArt as Record<string, React.ReactNode>)[glyph];
  return (
    <svg className="glyph" viewBox="0 0 400 400" aria-hidden="true">
      {art}
    </svg>
  );
}
