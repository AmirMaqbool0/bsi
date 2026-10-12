'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Bell,
  CalendarCheck,
  Check,
  Database,
  Home as HomeIcon,
  MessageSquare,
  RotateCcw,
  Search,
  Sparkles,
  User,
  Users,
  ShoppingBag,
  BarChart3,
  Layers,
} from 'lucide-react';
import type { ServiceVisualKey } from '@/content/services';
import { BrandMark } from '@/components/ui/BrandMark';

/**
 * Service demonstrations for /services. Each is a coherent, clearly-labelled sample
 * interface built in HTML/CSS/SVG. Fragments ([data-f], ordered by --d) assemble when the
 * parent chapter adds `.is-in`; some demos also run a small state sequence while active.
 */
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
  <div data-f className={className} style={{ ...style, ['--d' as string]: d }}>
    {children}
  </div>
);

const Label = ({
  children = 'Illustrative demo',
}: {
  children?: ReactNode;
}) => <span className="sdx__label">{children}</span>;

/* ------------------------------------------------------------- 01 Web */
function WebDemo() {
  return (
    <div className="sdx sdx--web">
      <F d={0} className="sdx-web__browser">
        <div className="sdx-web__chrome">
          <i />
          <i />
          <i />
          <span>yourbrand.com</span>
        </div>
        <div className="sdx-web__page">
          {/* wireframe layer */}
          <div className="sdx-web__wire">
            <span className="w w--nav" />
            <span className="w w--h1" />
            <span className="w w--h2" />
            <span className="w w--btn" />
            <span className="w w--media" />
            <span className="w w--card" />
            <span className="w w--card" />
            <span className="w w--card" />
          </div>
          {/* interface layer */}
          <div className="sdx-web__ui">
            <div className="sdx-web__nav">
              <b>YourBrand</b>
              <span>Product</span>
              <span>Pricing</span>
              <span>About</span>
              <em>Contact</em>
            </div>
            <div className="sdx-web__hero">
              <div>
                <small>New · Spring release</small>
                <p className="sdx-web__h">Built to perform.</p>
                <p className="sdx-web__p">
                  A fast, accessible website your team can update in minutes.
                </p>
                <span className="sdx-web__cta">Get started</span>
              </div>
              <span className="sdx-web__media" />
            </div>
            <div className="sdx-web__cards">
              <span>
                <b>Fast</b>Optimised delivery
              </span>
              <span>
                <b>Managed</b>Edit with a CMS
              </span>
              <span>
                <b>Connected</b>CRM &amp; analytics
              </span>
            </div>
          </div>
        </div>
      </F>
      <F d={5} className="sdx-web__phone">
        <span className="sdx-web__phone-bar" />
        <b>Built to perform.</b>
        <span className="sdx-web__phone-media" />
        <span className="sdx-web__phone-btn" />
      </F>
      <F d={6} className="sdx-chip sdx-web__api">
        <Database size={12} /> API connected
      </F>
      <F d={7} className="sdx-chip sdx-web__cms">
        <Layers size={12} /> CMS ready
      </F>
      <F d={8} className="sdx-chip sdx-web__seo">
        <Check size={12} /> SEO foundations
      </F>
      <Label />
    </div>
  );
}

/* ------------------------------------------------------------- 02 Mobile */
const mobileScreens = ['Home', 'Booking', 'Profile'] as const;

function MobileDemo({ active }: { active: boolean }) {
  const [screen, setScreen] = useState(0);
  useEffect(() => {
    if (
      !active ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const id = window.setInterval(
      () => setScreen((s) => (s + 1) % mobileScreens.length),
      2800
    );
    return () => window.clearInterval(id);
  }, [active]);

  return (
    <div className="sdx sdx--mobile">
      <F d={1} className="sdx-mob__ghost sdx-mob__ghost--l" />
      <F d={2} className="sdx-mob__ghost sdx-mob__ghost--r" />
      <F d={0} className="sdx-mob__phone">
        <span className="sdx-mob__notch" />
        <div className="sdx-mob__screens" style={{ ['--s' as string]: screen }}>
          <div className="sdx-mob__screen">
            <p className="sdx-mob__hi">
              Good morning <span className="sdx-mob__avatar" />
            </p>
            <div className="sdx-mob__hero">
              <small>Upcoming</small>
              <b>Thu · 3:00 PM</b>
              <span>Consultation</span>
            </div>
            <p className="sdx-mob__sec">Quick actions</p>
            <div className="sdx-mob__actions">
              <span>Book</span>
              <span>Orders</span>
              <span>Support</span>
            </div>
            <span className="sdx-mob__item">Order #2041 · Shipped</span>
            <span className="sdx-mob__item">Invoice · Paid</span>
          </div>
          <div className="sdx-mob__screen">
            <p className="sdx-mob__title">Book a time</p>
            <div className="sdx-mob__days">
              {['M', 'T', 'W', 'T', 'F'].map((d, i) => (
                <span key={i} className={i === 3 ? 'on' : ''}>
                  {d}
                  <b>{12 + i}</b>
                </span>
              ))}
            </div>
            <div className="sdx-mob__slots">
              {['10:00', '11:30', '15:00', '16:30'].map((t) => (
                <span key={t} className={t === '15:00' ? 'on' : ''}>
                  {t}
                </span>
              ))}
            </div>
            <span className="sdx-mob__confirm">Confirm booking</span>
          </div>
          <div className="sdx-mob__screen">
            <div className="sdx-mob__profile">
              <span className="sdx-mob__avatar sdx-mob__avatar--lg" />
              <b>Alex Morgan</b>
              <small>Member since 2024</small>
            </div>
            <span className="sdx-mob__item">
              <Bell size={11} /> Notifications · On
            </span>
            <span className="sdx-mob__item">
              <User size={11} /> Account details
            </span>
            <span className="sdx-mob__item">
              <ShoppingBag size={11} /> Order history
            </span>
          </div>
        </div>
        <div className="sdx-mob__tabs">
          {[HomeIcon, CalendarCheck, User].map((Icon, i) => (
            <span key={i} className={i === screen ? 'on' : ''}>
              <Icon size={14} />
            </span>
          ))}
        </div>
      </F>
      <F d={4} className="sdx-chip sdx-mob__toast">
        <CalendarCheck size={13} /> Booking confirmed
      </F>
      <F d={5} className="sdx-chip sdx-mob__os">
        iOS · Android
      </F>
      <Label />
    </div>
  );
}

/* ------------------------------------------------------------- 03 AI */
const aiSteps = [
  {
    node: 'Customer message',
    detail: '“Can I book a consultation Thursday afternoon?”',
  },
  { node: 'AI agent', detail: 'Receives the request on web chat' },
  {
    node: 'Understand request',
    detail: 'Intent: booking · Day: Thursday · Time: afternoon',
  },
  { node: 'Select action', detail: 'Check calendar availability' },
  {
    node: 'Calendar / CRM',
    detail: 'Slot found: Thu 3:00 PM · Contact matched',
  },
  { node: 'Confirmation', detail: 'Draft confirmation ready for the customer' },
];

function AIDemo({ active }: { active: boolean }) {
  const [step, setStep] = useState(-1);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(aiSteps.length - 1);
      return;
    }
    setStep(-1);
    const timers = aiSteps.map((_, i) =>
      window.setTimeout(() => setStep(i), 500 + i * 900)
    );
    return () => timers.forEach(window.clearTimeout);
  }, [active, run]);

  return (
    <div className="sdx sdx--ai">
      <div className="sdx-ai__chat" aria-hidden="true">
        <p className="sdx-ai__head">
          <span className="sdx-ai__orb" /> AI receptionist <em>Online</em>
        </p>
        <p
          className={`sdx-ai__bubble sdx-ai__bubble--in ${step >= 0 ? 'is-on' : ''}`}
        >
          Can I book a consultation Thursday afternoon?
        </p>
        <p className={`sdx-ai__typing ${step >= 1 && step < 5 ? 'is-on' : ''}`}>
          <i />
          <i />
          <i />
        </p>
        <p
          className={`sdx-ai__bubble sdx-ai__bubble--out ${step >= 5 ? 'is-on' : ''}`}
        >
          Thursday at 3:00 PM is available. Shall I confirm it for you?
        </p>
      </div>
      <ol className="sdx-ai__flow" aria-label="Illustrative AI workflow">
        {aiSteps.map((s, i) => (
          <li
            key={s.node}
            className={`${i <= step ? 'is-done' : ''} ${i === step ? 'is-current' : ''}`}
          >
            <span className="sdx-ai__node" aria-hidden="true">
              {i === 0 ? (
                <MessageSquare size={14} />
              ) : i === 1 ? (
                <Sparkles size={14} />
              ) : i === 4 ? (
                <CalendarCheck size={14} />
              ) : i === 5 ? (
                <Check size={14} />
              ) : (
                <span>{i + 1}</span>
              )}
            </span>
            <span className="sdx-ai__text">
              <b>{s.node}</b>
              <small>{s.detail}</small>
            </span>
          </li>
        ))}
      </ol>
      <button
        type="button"
        className="sdx-ai__replay"
        onClick={() => setRun((r) => r + 1)}
        data-cursor="link"
      >
        <RotateCcw size={13} /> Replay demo
      </button>
      <Label>Illustrative workflow — not a live integration</Label>
    </div>
  );
}

/* ------------------------------------------------------------- 04 Marketing */
function MarketingDemo() {
  return (
    <div className="sdx sdx--mkt">
      <F d={0} className="sdx-mkt__col">
        <p className="sdx-mkt__k">Audience</p>
        {['Founders · 25–44', 'Local services', 'Returning visitors'].map(
          (a) => (
            <span key={a} className="sdx-mkt__seg">
              <Users size={11} /> {a}
            </span>
          )
        )}
      </F>
      <F d={2} className="sdx-mkt__col">
        <p className="sdx-mkt__k">Campaign</p>
        <div className="sdx-mkt__creative">
          <span className="sdx-mkt__creative-media" />
          <b>Launch faster.</b>
          <small>Sponsored · Learn more</small>
        </div>
      </F>
      <F d={4} className="sdx-mkt__col">
        <p className="sdx-mkt__k">Landing page</p>
        <div className="sdx-mkt__lp">
          <span className="lp-h" />
          <span className="lp-l" />
          <span className="lp-l lp-l--s" />
          <span className="lp-b">Book a call</span>
        </div>
      </F>
      <F d={6} className="sdx-mkt__col">
        <p className="sdx-mkt__k">Funnel</p>
        <div className="sdx-mkt__funnel">
          {[
            ['Reach', 100],
            ['Visits', 72],
            ['Leads', 44],
            ['Customers', 22],
          ].map(([l, w]) => (
            <span key={l} style={{ ['--w' as string]: `${w}%` }}>
              {l}
            </span>
          ))}
        </div>
      </F>
      <svg
        className="sdx-mkt__links"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M47 15 H 53" pathLength={1} />
        <path d="M76 31 C 76 33, 24 31, 24 33" pathLength={1} />
        <path d="M47 48 H 53" pathLength={1} />
      </svg>
      <F d={8} className="sdx-mkt__trend">
        <p className="sdx-mkt__k">
          <BarChart3 size={12} /> Performance trend
        </p>
        <svg viewBox="0 0 300 70" preserveAspectRatio="none">
          <path
            className="area"
            d="M0 62 C 40 58, 60 50, 100 46 S 160 34, 200 24 S 260 12, 300 8 L300 70 L0 70 Z"
          />
          <path
            className="line"
            d="M0 62 C 40 58, 60 50, 100 46 S 160 34, 200 24 S 260 12, 300 8"
            pathLength={1}
          />
        </svg>
      </F>
      <Label>Illustrative data</Label>
    </div>
  );
}

/* ------------------------------------------------------------- 05 SEO */
function SEODemo() {
  return (
    <div className="sdx sdx--seo">
      <F d={0} className="sdx-seo__serp">
        <p className="sdx-seo__bar">
          <Search size={13} /> web design agency near me
        </p>
        <div className="sdx-seo__result is-you">
          <small>yourbrand.com › services</small>
          <b>Web design &amp; development — YourBrand</b>
          <span>Fast, accessible websites built around your business…</span>
        </div>
        <div className="sdx-seo__result">
          <small>example.com</small>
          <b className="sk" />
          <span className="sk sk--s" />
        </div>
      </F>
      <F d={2} className="sdx-seo__tree">
        <p className="sdx-seo__k">Site structure</p>
        <svg viewBox="0 0 240 150" aria-hidden="true">
          <path
            d="M120 24 V 50 M120 50 H 40 V 70 M120 50 V 70 M120 50 H 200 V 70 M40 94 V 112 H 18 V 124 M40 112 H 64 V 124 M200 94 V 124"
            pathLength={1}
          />
          {[
            [120, 16, 'Home'],
            [40, 82, 'Services'],
            [120, 82, 'Work'],
            [200, 82, 'Blog'],
            [18, 134, 'Web'],
            [64, 134, 'AI'],
            [200, 134, 'Guides'],
          ].map(([x, y, t], i) => (
            <g
              key={String(t)}
              className="sdx-seo__node"
              style={{ ['--d' as string]: 3 + i * 0.4 }}
            >
              <rect
                x={Number(x) - 22}
                y={Number(y) - 9}
                width="44"
                height="18"
                rx="9"
              />
              <text x={Number(x)} y={Number(y) + 3.5} textAnchor="middle">
                {t}
              </text>
            </g>
          ))}
        </svg>
      </F>
      <F d={4} className="sdx-seo__health">
        <p className="sdx-seo__k">Technical health</p>
        {[
          'Crawlable pages',
          'Structured data',
          'Core Web Vitals',
          'Internal links',
        ].map((h, i) => (
          <span key={h} style={{ ['--d' as string]: 5 + i }}>
            <Check size={11} /> {h}
          </span>
        ))}
      </F>
      <F d={6} className="sdx-seo__keys">
        {['web design', 'web apps', 'ai agents', 'local seo', 'ecommerce'].map(
          (k) => (
            <span key={k}>{k}</span>
          )
        )}
      </F>
      <Label>Illustrative — not real rankings</Label>
    </div>
  );
}

/* ------------------------------------------------------------- 06 Design */
function DesignDemo({ active }: { active: boolean }) {
  const [mode, setMode] = useState<'wire' | 'ui'>('wire');
  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(() => setMode('ui'), 1400);
    return () => window.clearTimeout(id);
  }, [active]);

  return (
    <div className={`sdx sdx--design is-${mode}`}>
      <div className="sdx-ds__board" aria-hidden="true">
        <div className="sdx-ds__side">
          <span className="b b--logo" />
          <span className="b" />
          <span className="b b--on" />
          <span className="b" />
        </div>
        <div className="sdx-ds__main">
          <div className="sdx-ds__top">
            <span className="b b--title">Projects</span>
            <span className="b b--btn">New project</span>
          </div>
          <div className="sdx-ds__kpis">
            {['Active', 'In review', 'Shipped'].map((k, i) => (
              <span key={k} className="b b--kpi">
                <small>{k}</small>
                <b>{[12, 4, 28][i]}</b>
              </span>
            ))}
          </div>
          <div className="sdx-ds__rows">
            {['Website redesign', 'Booking app', 'AI receptionist'].map(
              (r, i) => (
                <span key={r} className="b b--row">
                  {r}
                  <em className={`st st--${i}`}>
                    {['In progress', 'Review', 'Live'][i]}
                  </em>
                </span>
              )
            )}
          </div>
        </div>
      </div>
      <div className="sdx-ds__system" aria-hidden="true">
        <p className="sdx-ds__k">Design system</p>
        <div className="sdx-ds__type">
          <b>Aa</b>
          <span>
            Heading · 32
            <br />
            Body · 16
          </span>
        </div>
        <div className="sdx-ds__colors">
          <i />
          <i />
          <i />
          <i />
        </div>
        <span className="sdx-ds__comp">Button</span>
      </div>
      <div className="sdx-ds__toggle" role="group" aria-label="Demo view">
        <button
          type="button"
          aria-pressed={mode === 'wire'}
          onClick={() => setMode('wire')}
          data-cursor="link"
        >
          Wireframe
        </button>
        <button
          type="button"
          aria-pressed={mode === 'ui'}
          onClick={() => setMode('ui')}
          data-cursor="link"
        >
          Interface
        </button>
      </div>
      <Label />
    </div>
  );
}

/* ------------------------------------------------------------- 07 Brand */
function BrandDemo() {
  return (
    <div className="sdx sdx--brand">
      <F d={0} className="sdx-br__board">
        <span className="sdx-br__grid" />
        <span className="sdx-br__circle" />
        <BrandMark size={150} tone="silver" className="sdx-br__mark" />
        <p className="sdx-br__name">
          BSi <span>Innovation</span>
        </p>
      </F>
      <F d={2} className="sdx-br__palette">
        {['#061226', '#0066FF', '#00D1FF', '#10C981', '#E8EEF5'].map((c) => (
          <span key={c} style={{ background: c }}>
            <small>{c}</small>
          </span>
        ))}
      </F>
      <F d={3} className="sdx-br__type">
        <b>Aa</b>
        <span>Manrope</span>
        <small>200 — 800</small>
      </F>
      <F d={5} className="sdx-br__card">
        <BrandMark size={34} />
        <span>
          <b>Your Name</b>
          <small>Founder</small>
        </span>
      </F>
      <F d={6} className="sdx-br__social">
        <span className="sdx-br__post">
          <b>Turning ideas into innovation.</b>
        </span>
        <span className="sdx-br__post sdx-br__post--b" />
      </F>
      <Label>Example: our own identity</Label>
    </div>
  );
}

/* ------------------------------------------------------------- 08 SaaS */
function SaaSDemo() {
  return (
    <div className="sdx sdx--saas">
      <F d={0} className="sdx-saas__app">
        <div className="sdx-saas__side">
          <b>Orbit</b>
          {['Overview', 'Orders', 'Customers', 'Catalogue', 'Billing'].map(
            (n, i) => (
              <span key={n} className={i === 0 ? 'on' : ''}>
                {n}
              </span>
            )
          )}
        </div>
        <div className="sdx-saas__main">
          <div className="sdx-saas__top">
            <b>Overview</b>
            <span className="sdx-saas__live">
              <i /> Live
            </span>
          </div>
          <div className="sdx-saas__kpis">
            {[
              ['Revenue', '$48.2k'],
              ['Orders', '1,284'],
              ['Subscribers', '920'],
            ].map(([k, v]) => (
              <span key={k}>
                <small>{k}</small>
                <b>{v}</b>
              </span>
            ))}
          </div>
          <div className="sdx-saas__chart">
            {Array.from({ length: 12 }, (_, i) => (
              <span
                key={i}
                style={{
                  ['--h' as string]: `${30 + ((i * 37) % 60)}%`,
                  ['--i' as string]: i,
                }}
              />
            ))}
          </div>
          <div className="sdx-saas__orders">
            {[
              ['#2041', 'Team plan', 'Paid'],
              ['#2040', 'Starter kit', 'Shipped'],
              ['#2039', 'Annual plan', 'Paid'],
            ].map(([id, p, s]) => (
              <span key={id}>
                <b>{id}</b>
                {p}
                <em>{s}</em>
              </span>
            ))}
          </div>
        </div>
      </F>
      <F d={5} className="sdx-saas__plan">
        <small>Subscription</small>
        <b>Team plan</b>
        <span>$49 / month · 12 seats</span>
      </F>
      <F d={6} className="sdx-saas__product">
        <span className="sdx-saas__product-img" />
        <span>
          <b>Starter kit</b>
          <small>In stock · $120</small>
        </span>
      </F>
      <Label>Illustrative product &amp; data</Label>
    </div>
  );
}

export function ServiceDemo({
  id,
  active,
}: {
  id: ServiceVisualKey;
  active: boolean;
}) {
  switch (id) {
    case 'web':
      return <WebDemo />;
    case 'mobile':
      return <MobileDemo active={active} />;
    case 'ai':
      return <AIDemo active={active} />;
    case 'marketing':
      return <MarketingDemo />;
    case 'seo':
      return <SEODemo />;
    case 'design':
      return <DesignDemo active={active} />;
    case 'brand':
      return <BrandDemo />;
    case 'saas':
      return <SaaSDemo />;
  }
}
