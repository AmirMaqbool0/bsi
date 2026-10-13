import {
  Check,
  MousePointer2,
  Search,
  Sparkles,
  UserRound,
} from 'lucide-react';
import type { BlogPost } from '@/content/blog';

/**
 * Editorial thumbnails for blog posts — small illustrated scenes built in HTML/CSS so they
 * stay sharp at any size and match the site palette. Everything is sized in container units,
 * so the same scene works for the featured card and the grid cards. Decorative only.
 */
export function BlogThumb({ thumb }: { thumb: BlogPost['thumb'] }) {
  return (
    <span className={`bthumb bthumb--${thumb}`} aria-hidden="true">
      <span className="bthumb__glow" />
      <span className="bthumb__grid" />
      {thumb === 'agents' && <Agents />}
      {thumb === 'stack' && <Stack />}
      {thumb === 'seo' && <Seo />}
      {thumb === 'design' && <Design />}
    </span>
  );
}

function Agents() {
  return (
    <span className="bt-agents">
      <span className="bt-panel bt-agents__chat">
        <span className="bt-head">
          <Sparkles /> AI agent
        </span>
        <span className="bt-bub bt-bub--in">Can I book for Thursday?</span>
        <span className="bt-bub bt-bub--out">
          11:30 is free — shall I book it?
        </span>
        <span className="bt-bub bt-bub--in bt-bub--sm">Yes please</span>
      </span>
      <span className="bt-panel bt-agents__check">
        <span className="bt-k">Good use case?</span>
        {['Repeats often', 'Clear rules', 'Connects to tools'].map((t) => (
          <span key={t} className="bt-row">
            <i>
              <Check />
            </i>
            {t}
          </span>
        ))}
        <span className="bt-row bt-row--hand">
          <i>
            <UserRound />
          </i>
          Hands off when unsure
        </span>
      </span>
    </span>
  );
}

function Stack() {
  const code = [
    ['k', 'w40', 'f', 'w25'],
    ['p', 'w20', 's', 'w45'],
    ['p', 'w30', 'f', 'w20', 's', 'w15'],
    ['k', 'w25', 'p', 'w35'],
    ['p', 'w15', 's', 'w40'],
    ['k', 'w30'],
  ];
  return (
    <span className="bt-stack">
      <span className="bt-panel bt-stack__editor">
        <span className="bt-dots">
          <i />
          <i />
          <i />
          <em>app/page.tsx</em>
        </span>
        {code.map((line, i) => (
          <span key={i} className="bt-code" style={{ ['--n' as string]: i }}>
            <b>{i + 1}</b>
            {/* each line is [colour, width, colour, width, …] */}
            {line
              .filter((_, j) => j % 2 === 0)
              .map((c, j) => (
                <i key={j} className={`c-${c} ${line[j * 2 + 1]}`} />
              ))}
          </span>
        ))}
      </span>
      <span className="bt-stack__layers">
        {['Frontend', 'Content', 'API', 'Hosting'].map((l, i) => (
          <span key={l} className="bt-layer" style={{ ['--i' as string]: i }}>
            {l}
          </span>
        ))}
      </span>
    </span>
  );
}

function Seo() {
  return (
    <span className="bt-seo">
      <span className="bt-panel bt-seo__serp">
        <span className="bt-search">
          <Search /> web design agency
        </span>
        <span className="bt-result is-top">
          <small>yourbrand.com › services</small>
          <b>Web Design &amp; Development</b>
          <span className="bt-line" />
        </span>
        <span className="bt-result">
          <small className="bt-sk" />
          <b className="bt-sk bt-sk--t" />
          <span className="bt-line" />
        </span>
      </span>
      <span className="bt-panel bt-seo__tree">
        <span className="bt-k">Site structure</span>
        <span className="bt-seo__map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M50 10 V32 M50 32 H16 V52 M50 32 V52 M50 32 H84 V52 M16 52 V72 H6 V90 M16 72 H28 V90" />
          </svg>
          {[
            [50, 10],
            [16, 52],
            [50, 52],
            [84, 52],
            [6, 90],
            [28, 90],
          ].map(([x, y], i) => (
            <i
              key={i}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={i === 0 ? 'is-root' : ''}
            />
          ))}
        </span>
      </span>
    </span>
  );
}

function Design() {
  return (
    <span className="bt-design">
      <span className="bt-panel bt-design__ui">
        <span className="bt-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="bt-design__hero">
          <span>
            <b>Clear by design.</b>
            <span className="bt-line" />
            <span className="bt-line bt-line--s" />
            <em>Get started</em>
          </span>
          <span className="bt-design__media" />
        </span>
        <span className="bt-design__cards">
          <i />
          <i />
          <i />
        </span>
        <MousePointer2 className="bt-cursor" />
      </span>
      <span className="bt-panel bt-design__sys">
        <b className="bt-aa">Aa</b>
        <span className="bt-swatches">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="bt-btn">Button</span>
      </span>
    </span>
  );
}
