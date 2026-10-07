import { ecosystemNodes } from '@/content/solutions';

const C = 300;
const R = 215;

/** SVG ecosystem: eight capabilities wired into the business core. Animated by the parent section. */
export function EcosystemMap() {
  const nodes = ecosystemNodes.map((n, i) => {
    const a = (i / ecosystemNodes.length) * Math.PI * 2 - Math.PI / 2;
    return { ...n, x: C + Math.cos(a) * R, y: C + Math.sin(a) * R, a };
  });
  return (
    <svg
      className="eco-map"
      viewBox="0 0 600 600"
      role="img"
      aria-labelledby="eco-map-title"
    >
      <title id="eco-map-title">
        Website, app, AI, automation, analytics, marketing, SEO and brand all
        connected to your business
      </title>
      <defs>
        <radialGradient id="eco-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#0066FF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0066FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="eco-wire" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00D1FF" />
          <stop offset="1" stopColor="#4FFFD0" />
        </linearGradient>
      </defs>

      <circle cx={C} cy={C} r={R} className="eco-map__orbit" />
      <circle
        cx={C}
        cy={C}
        r={R * 0.62}
        className="eco-map__orbit eco-map__orbit--inner"
      />
      <circle
        cx={C}
        cy={C}
        r={150}
        fill="url(#eco-core)"
        className="eco-map__glow"
      />

      {/* ring arcs between neighbours — light up when the whole system activates */}
      <circle cx={C} cy={C} r={R} className="eco-map__ring" pathLength={1} />

      {nodes.map((n) => (
        <g key={n.id} className="eco-map__link" data-node={n.id}>
          <line
            x1={C}
            y1={C}
            x2={n.x}
            y2={n.y}
            className="eco-map__wire"
            pathLength={1}
          />
          <line
            x1={C}
            y1={C}
            x2={n.x}
            y2={n.y}
            className="eco-map__pulse"
            pathLength={1}
          />
        </g>
      ))}

      <g className="eco-map__core">
        <circle cx={C} cy={C} r={62} className="eco-map__core-ring" />
        <circle cx={C} cy={C} r={50} className="eco-map__core-fill" />
        <text
          x={C}
          y={C - 4}
          textAnchor="middle"
          className="eco-map__core-label"
        >
          BUSINESS
        </text>
        <text
          x={C}
          y={C + 16}
          textAnchor="middle"
          className="eco-map__core-sub"
        >
          your growth
        </text>
      </g>

      {nodes.map((n, i) => {
        const lx = C + Math.cos(n.a) * (R + 48);
        const ly = C + Math.sin(n.a) * (R + 48);
        return (
          <g key={n.id} className="eco-map__node" data-node={n.id}>
            <circle cx={n.x} cy={n.y} r={20} className="eco-map__node-halo" />
            <circle cx={n.x} cy={n.y} r={7} className="eco-map__node-dot" />
            <text
              x={lx}
              y={ly - 6}
              textAnchor="middle"
              className="eco-map__node-index"
            >
              {String(i + 1).padStart(2, '0')}
            </text>
            <text
              x={lx}
              y={ly + 12}
              textAnchor="middle"
              className="eco-map__node-label"
            >
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
