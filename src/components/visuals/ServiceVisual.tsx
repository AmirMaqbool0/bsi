import { useId, type CSSProperties, type ReactNode } from 'react';
import type { ServiceVisualKey } from '@/content/services';
import { BrandMark } from '@/components/ui/BrandMark';
import {
  Search,
  Sparkles,
  Calendar,
  Mail,
  MessageCircle,
  Database,
  BarChart3,
  TrendingUp,
  MousePointer2,
  Star,
  Check,
} from 'lucide-react';

/** Fragment helper: `d` is the stagger slot used by CSS to sequence the build-in. */
const F = ({
  d = 0,
  className = '',
  children,
  style,
}: {
  d?: number;
  className?: string;
  children?: ReactNode;
  style?: CSSProperties;
}) => (
  <div
    className={`frag ${className}`}
    style={{ ...style, '--d': d } as CSSProperties}
  >
    {children}
  </div>
);

const Bars = ({ n = 7, seed = 3 }: { n?: number; seed?: number }) => (
  <div className="mini-bars">
    {Array.from({ length: n }, (_, i) => (
      <span
        key={i}
        style={
          {
            '--h': `${30 + ((i * seed * 17) % 65)}%`,
            '--i': i,
          } as CSSProperties
        }
      />
    ))}
  </div>
);

const Line = ({
  path = 'M0 70 C 40 60, 60 72, 90 50 S 150 40, 180 30 S 240 12, 300 6',
}: {
  path?: string;
}) => {
  // unique per instance: several charts render on one page and ids must not repeat
  const fill = `ml-fill-${useId().replace(/:/g, '')}`;
  return (
    <svg
      className="mini-line"
      viewBox="0 0 300 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#00D1FF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#00D1FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`${path} L300 80 L0 80 Z`}
        fill={`url(#${fill})`}
        className="mini-line__area"
      />
      <path
        d={path}
        fill="none"
        stroke="#00D1FF"
        strokeWidth="2"
        className="mini-line__stroke"
      />
    </svg>
  );
};

/* ---------------------------------------------------------------- scenes */

function WebScene() {
  return (
    <>
      <div className="sv-in">
        <F d={0} className="web__chrome">
          <i />
          <i />
          <i />
          <span className="web__url">bsinnovation.com/launch</span>
        </F>
        <div className="web__body">
          <F d={1} className="web__nav">
            <span />
            <span />
            <span />
            <span />
          </F>
          <F d={2} className="web__hero">
            <span className="sk sk--xl" />
            <span className="sk sk--lg" />
            <span className="sk sk--md" />
            <span className="web__btn" />
          </F>
          <F d={3} className="web__media" />
          <div className="web__grid">
            <F d={4} className="web__card" />
            <F d={5} className="web__card" />
            <F d={6} className="web__card" />
          </div>
        </div>
      </div>
      <F d={6} className="sv-out web__code">
        <code>
          <b>export default</b> function <em>Launch</em>() {'{'}
          <br />
          &nbsp;&nbsp;return &lt;<em>Experience</em> fast /&gt;
          <br />
          {'}'}
        </code>
      </F>
      <F d={7} className="sv-out web__device">
        <span className="sk sk--sm" />
        <span className="web__device-media" />
        <span className="sk sk--xs" />
        <span className="sk sk--xs" />
      </F>
      <F d={8} className="sv-out sv-chip web__score">
        <b>100</b> Performance
      </F>
    </>
  );
}

function MobileScene() {
  return (
    <>
      <div className="sv-in mob">
        <F d={0} className="mob__notch" />
        <div className="mob__screens">
          <div className="mob__screen">
            <F d={1} className="mob__head">
              <span className="sk sk--sm" />
              <span className="mob__avatar" />
            </F>
            <F d={2} className="mob__balance">
              <small>Today</small>
              <b>Your plan</b>
              <Bars n={9} seed={5} />
            </F>
            <F d={3} className="mob__row" />
            <F d={4} className="mob__row" />
            <F d={5} className="mob__row" />
            <F d={6} className="mob__progress">
              <small>Weekly goal</small>
              <span>
                <i />
              </span>
            </F>
            <F d={7} className="mob__row" />
          </div>
          <div className="mob__screen mob__screen--b">
            <span className="mob__media" />
            <span className="sk sk--md" />
            <span className="sk sk--sm" />
            <span className="mob__cta" />
          </div>
        </div>
        <F d={6} className="mob__tabbar">
          <i />
          <i />
          <i />
          <i />
        </F>
      </div>
      <F d={4} className="sv-out mob__ghost mob__ghost--l" />
      <F d={5} className="sv-out mob__ghost mob__ghost--r" />
      <F d={7} className="sv-out sv-chip mob__chip">
        <span className="dot" /> iOS · Android
      </F>
    </>
  );
}

function AIScene() {
  return (
    <>
      <div className="sv-in agent">
        <F d={0} className="agent__head">
          <span className="agent__orb" />
          <div>
            <b>BSi Agent</b>
            <small>Online · responds instantly</small>
          </div>
        </F>
        <div className="agent__thread">
          <F d={1} className="bubble bubble--ai">
            Hi! I can answer questions, qualify your request and book a time.
          </F>
          <F d={1} className="bubble bubble--user">
            Can I book a consultation for Thursday?
          </F>
          <F d={2} className="agent__reason">
            <Sparkles size={12} /> <span>Checking calendar</span>
            <span>Holding 3:00 PM</span>
          </F>
          <F d={3} className="bubble bubble--ai">
            Thursday 3:00 PM is free — I’ve reserved it for you. ✓
          </F>
          <F d={4} className="agent__typing">
            <i />
            <i />
            <i />
          </F>
        </div>
      </div>
      <div className="sv-out agent__flow">
        {[
          { icon: <Calendar size={14} />, label: 'Calendar' },
          { icon: <Database size={14} />, label: 'CRM' },
          { icon: <Mail size={14} />, label: 'Email' },
          { icon: <MessageCircle size={14} />, label: 'WhatsApp' },
        ].map((n, i) => (
          <F d={5 + i} className="agent__node" key={n.label}>
            {n.icon}
            {n.label}
          </F>
        ))}
        <svg
          className="agent__wires"
          viewBox="0 0 60 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[25, 75, 125, 175].map((y) => (
            <path key={y} d={`M0 100 C 30 100, 30 ${y}, 60 ${y}`} />
          ))}
        </svg>
      </div>
    </>
  );
}

function MarketingScene() {
  return (
    <>
      <div className="sv-in mkt">
        <F d={0} className="mkt__top">
          <b>Campaign performance</b>
          <span className="sv-pill">Last 30 days</span>
        </F>
        <div className="mkt__kpis">
          <F d={1} className="kpi">
            <small>Reach</small>
            <b>Growing</b>
            <TrendingUp size={14} />
          </F>
          <F d={2} className="kpi">
            <small>Leads</small>
            <b>Qualified</b>
            <TrendingUp size={14} />
          </F>
          <F d={3} className="kpi">
            <small>Cost / lead</small>
            <b>Optimised</b>
            <TrendingUp size={14} />
          </F>
        </div>
        <F d={4} className="mkt__chart">
          <Line />
        </F>
      </div>
      <F d={5} className="sv-out mkt__post">
        <span className="mkt__post-media" />
        <span className="sk sk--sm" />
        <span className="sk sk--xs" />
      </F>
      <F d={6} className="sv-out mkt__funnel">
        <span style={{ width: '100%' }}>Awareness</span>
        <span style={{ width: '78%' }}>Interest</span>
        <span style={{ width: '56%' }}>Intent</span>
        <span style={{ width: '38%' }}>Customers</span>
      </F>
    </>
  );
}

function SeoScene() {
  return (
    <>
      <div className="sv-in seo">
        <F d={0} className="seo__bar">
          <Search size={14} />
          <span className="seo__query">web design agency near me</span>
        </F>
        <div className="seo__results">
          <F d={1} className="seo__result seo__result--you">
            <small>bsinnovation.com › services</small>
            <b>Your business — ranked where buyers look</b>
            <span className="sk sk--md" />
            <span className="seo__rank">#1</span>
          </F>
          <F d={2} className="seo__result">
            <small>competitor-a.com</small>
            <b className="sk sk--lg" />
            <span className="sk sk--md" />
          </F>
          <F d={3} className="seo__result">
            <small>competitor-b.com</small>
            <b className="sk sk--lg" />
            <span className="sk sk--sm" />
          </F>
          <F d={4} className="seo__result">
            <small>directory-listing.com</small>
            <b className="sk sk--md" />
            <span className="sk sk--sm" />
          </F>
        </div>
      </div>
      <F d={4} className="sv-out seo__keywords">
        {['local seo', 'web apps', 'ai agents', 'ecommerce', 'branding'].map(
          (k, i) => (
            <span key={k} style={{ '--i': i } as CSSProperties}>
              {k}
            </span>
          )
        )}
      </F>
      <F d={5} className="sv-out sv-chip seo__vitals">
        <Check size={13} /> Core Web Vitals · passed
      </F>
    </>
  );
}

function DesignScene() {
  return (
    <>
      <div className="sv-in ux">
        <div className="ux__grid" />
        <F d={0} className="ux__wire ux__wire--a" />
        <F d={1} className="ux__wire ux__wire--b" />
        <F d={2} className="ux__ui">
          <span className="ux__ui-head" />
          <span className="sk sk--lg" />
          <span className="sk sk--md" />
          <span className="ux__ui-btn">Get started</span>
        </F>
        <F d={3} className="ux__cursor">
          <MousePointer2 size={18} />
          <span>Design</span>
        </F>
      </div>
      <F d={4} className="sv-out ux__palette">
        <span className="ux__comp ux__comp--btn">Button</span>
        <span className="ux__comp ux__comp--input" />
        <span className="ux__comp ux__comp--toggle">
          <i />
        </span>
      </F>
      <F d={5} className="sv-out sv-chip ux__chip">
        Design system · 48 components
      </F>
    </>
  );
}

function BrandScene() {
  return (
    <>
      <div className="sv-in brand">
        <F d={0} className="brand__guides">
          <i />
          <i />
          <i />
        </F>
        <F d={1} className="brand__mark">
          <BrandMark size={160} />
        </F>
        <F d={2} className="brand__name">
          BSi <span>Innovation</span>
        </F>
      </div>
      <F d={3} className="sv-out brand__swatches">
        {['#061226', '#0066FF', '#00D1FF', '#10C981', '#E8EEF5'].map((c) => (
          <span key={c} style={{ background: c }}>
            <small>{c}</small>
          </span>
        ))}
      </F>
      <F d={4} className="sv-out brand__type">
        <b>Aa</b>
        <small>Manrope · 200–800</small>
      </F>
      <F d={5} className="sv-out brand__social">
        <span />
        <span />
        <span />
      </F>
    </>
  );
}

function SaasScene() {
  return (
    <>
      <div className="sv-in saas">
        <F d={0} className="saas__side">
          <BrandMark size={26} />
          <i />
          <i className="on" />
          <i />
          <i />
        </F>
        <div className="saas__main">
          <F d={1} className="saas__top">
            <b>Overview</b>
            <span className="sv-pill">
              <span className="dot" /> Live
            </span>
          </F>
          <div className="saas__kpis">
            <F d={2} className="kpi">
              <small>MRR</small>
              <b>Recurring</b>
            </F>
            <F d={3} className="kpi">
              <small>Active users</small>
              <b>Scaling</b>
            </F>
            <F d={4} className="kpi">
              <small>Orders</small>
              <b>Automated</b>
            </F>
          </div>
          <div className="saas__charts">
            <F d={5} className="saas__chart">
              <Bars n={12} seed={7} />
            </F>
            <F d={6} className="saas__donut">
              <svg viewBox="0 0 42 42">
                <circle r="15.9" cx="21" cy="21" pathLength={100} />
                <circle
                  r="15.9"
                  cx="21"
                  cy="21"
                  pathLength={100}
                  className="v"
                />
              </svg>
            </F>
          </div>
        </div>
      </div>
      <F d={7} className="sv-out sv-chip saas__chip">
        <BarChart3 size={13} /> Stripe billing connected
      </F>
      <F d={8} className="sv-out saas__cart">
        <Star size={12} /> New subscription · Team plan
      </F>
    </>
  );
}

const scenes: Record<ServiceVisualKey, () => ReactNode> = {
  web: WebScene,
  mobile: MobileScene,
  ai: AIScene,
  marketing: MarketingScene,
  seo: SeoScene,
  design: DesignScene,
  brand: BrandScene,
  saas: SaasScene,
};

/**
 * The service stage. One persistent frame morphs between device shapes (browser → phone →
 * agent → dashboard …) while each scene assembles itself from fragments — the transition itself
 * tells the story that every service is part of one connected system.
 */
export function ServiceVisual({
  active,
  only,
}: {
  active: ServiceVisualKey;
  only?: boolean;
}) {
  const keys = only ? [active] : (Object.keys(scenes) as ServiceVisualKey[]);
  return (
    <div className="sv" data-active={active} aria-hidden="true">
      <div className="sv__halo" />
      <div className="sv__frame">
        <span className="sv__corner sv__corner--tl" />
        <span className="sv__corner sv__corner--br" />
      </div>
      {keys.map((k) => {
        const Scene = scenes[k];
        return (
          <div
            key={k}
            className={`sv-scene sv-scene--${k} ${k === active ? 'is-active' : ''}`}
          >
            <Scene />
          </div>
        );
      })}
    </div>
  );
}
