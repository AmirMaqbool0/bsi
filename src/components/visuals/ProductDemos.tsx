'use client';

import type { CSSProperties, ReactNode } from 'react';
import {
  BookOpen,
  Building2,
  CalendarCheck,
  Check,
  ChefHat,
  FileSearch,
  GraduationCap,
  Headphones,
  Home as HomeIcon,
  LifeBuoy,
  Lock,
  MessageCircle,
  Phone,
  PhoneIncoming,
  ShoppingBag,
  Sparkles,
  Truck,
  UserRound,
  Users,
} from 'lucide-react';
import type { Industry, SceneKind } from '@/content/products';

/**
 * Product demonstrations for /products. Every interface is an ILLUSTRATIVE simulation built
 * in HTML/CSS — no live AI, telephony or WhatsApp connection. `step` is driven by the parent
 * (scroll position, or the final step under reduced motion); elements switch on with `on()`.
 */
const on = (cond: boolean) => (cond ? 'is-on' : '');

export const DemoTag = ({
  children = 'Illustrative demo — simulated, not a live integration',
}: {
  children?: ReactNode;
}) => (
  <p className="pdx-tag">
    <span aria-hidden="true" />
    {children}
  </p>
);

/* ------------------------------------------------------------------ hero */
export function ProductsHeroVisual() {
  return (
    <div className="pdx-hero" aria-hidden="true">
      <svg
        className="pdx-hero__wires"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path d="M30 30 C 45 30, 50 50, 62 50" pathLength={1} />
        <path d="M30 72 C 45 72, 50 50, 62 50" pathLength={1} />
        <path
          className="flow"
          d="M30 30 C 45 30, 50 50, 62 50"
          pathLength={1}
        />
        <path
          className="flow flow--b"
          d="M30 72 C 45 72, 50 50, 62 50"
          pathLength={1}
        />
      </svg>

      <div
        className="pdx-hero__card pdx-hero__voice"
        style={{ ['--d' as string]: 0 }}
      >
        <p className="pdx-hero__k">
          <Phone size={12} /> Voice
        </p>
        <div className="pdx-wave">
          {Array.from({ length: 18 }, (_, i) => (
            <i key={i} style={{ ['--i' as string]: i }} />
          ))}
        </div>
        <p className="pdx-hero__line">“I’d like to book for Thursday.”</p>
        <span className="pdx-hero__flow">Voice → Action</span>
      </div>

      <div
        className="pdx-hero__card pdx-hero__chat"
        style={{ ['--d' as string]: 1 }}
      >
        <p className="pdx-hero__k">
          <MessageCircle size={12} /> WhatsApp
        </p>
        <span className="pdx-bub pdx-bub--in">
          2 chicken burgers, delivery please
        </span>
        <span className="pdx-bub pdx-bub--out">
          Got it — order summary ready ✓
        </span>
        <span className="pdx-hero__flow">Message → Order</span>
      </div>

      <div
        className="pdx-hero__card pdx-hero__support"
        style={{ ['--d' as string]: 2 }}
      >
        <p className="pdx-hero__k">
          <Headphones size={12} /> Support
        </p>
        <span className="pdx-bub pdx-bub--in">
          How do I check my order status?
        </span>
        <span className="pdx-hero__chip">
          <Check size={11} /> Answered from approved help content
        </span>
        <span className="pdx-hero__flow">Question → Resolution</span>
      </div>

      <div className="pdx-hero__core" style={{ ['--d' as string]: 3 }}>
        <Sparkles size={18} />
        <b>One connected AI layer</b>
        <span>Voice · Messaging · Support · Your systems</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 01 receptionist */
export function ReceptionistDemo({ step }: { step: number }) {
  return (
    <div className="pdx pdx-rx">
      <div className="pdx-rx__call">
        <div
          className={`pdx-rx__caller ${step >= 1 ? 'is-live' : 'is-ringing'}`}
        >
          <span className="pdx-rx__avatar">
            <PhoneIncoming size={18} />
          </span>
          <div>
            <b>{step >= 1 ? 'Call answered by AI' : 'Incoming call'}</b>
            <small>
              {step >= 1 ? 'Connected · 00:42' : 'Mobile · +44 •••• 0192'}
            </small>
          </div>
          <span className="pdx-rx__state">
            {step >= 1 ? 'Live' : 'Ringing'}
          </span>
        </div>
        <div className={`pdx-wave pdx-wave--lg ${on(step >= 1)}`}>
          {Array.from({ length: 34 }, (_, i) => (
            <i key={i} style={{ ['--i' as string]: i }} />
          ))}
        </div>
        <div className="pdx-rx__transcript">
          <p className={`pdx-bub pdx-bub--in ${on(step >= 1)}`}>
            Hi, I’d like to book an appointment for Thursday.
          </p>
          <p className={`pdx-bub pdx-bub--out ${on(step >= 2)}`}>
            Of course. Let me check the available times.
          </p>
          <p className={`pdx-chip ${on(step >= 2)}`}>
            <Sparkles size={12} /> Intent: book appointment · Thursday
          </p>
          <p className={`pdx-bub pdx-bub--out ${on(step >= 4)}`}>
            Thursday at 11:30 is available. Shall I book it for you?
          </p>
          <p className={`pdx-bub pdx-bub--in ${on(step >= 5)}`}>Yes, please.</p>
        </div>
      </div>

      <div className="pdx-rx__side">
        <div className={`pdx-card ${on(step >= 3)}`}>
          <p className="pdx-card__k">
            <CalendarCheck size={13} /> Thursday availability
          </p>
          <div className="pdx-slots">
            <span className="is-taken">09:00</span>
            <span className={step >= 4 ? 'is-pick' : ''}>11:30</span>
            <span>15:00</span>
            <span className="is-taken">16:30</span>
          </div>
        </div>
        <div className={`pdx-card ${on(step >= 4)}`}>
          <p className="pdx-card__k">Appointment</p>
          <dl className="pdx-dl">
            <div>
              <dt>When</dt>
              <dd>Thu · 11:30</dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>Consultation</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className="ok">{step >= 5 ? 'Booked' : 'Prepared'}</dd>
            </div>
          </dl>
        </div>
        <div className={`pdx-card pdx-card--ok ${on(step >= 5)}`}>
          <p className="pdx-card__k">
            <MessageCircle size={13} /> Confirmation sent
          </p>
          <p className="pdx-card__txt">
            WhatsApp message queued to caller (where configured)
          </p>
        </div>
        <div className={`pdx-card ${on(step >= 6)}`}>
          <p className="pdx-card__k">
            <FileSearch size={13} /> Call summary
          </p>
          <p className="pdx-card__txt">
            Caller requested a Thursday appointment. 11:30 offered and accepted.
            No follow-up needed.
          </p>
        </div>
      </div>
      <DemoTag />
    </div>
  );
}

/* ------------------------------------------------------------------ 02 whatsapp order agent */
export function OrderAgentDemo({ step }: { step: number }) {
  return (
    <div className="pdx pdx-wa">
      <div className="pdx-wa__phone">
        <div className="pdx-wa__head">
          <span className="pdx-wa__logo">
            <ChefHat size={15} />
          </span>
          <div>
            <b>Harbour Kitchen</b>
            <small>Order assistant · business account</small>
          </div>
        </div>
        <div className="pdx-wa__chat">
          <p className={`pdx-bub pdx-bub--in ${on(step >= 0)}`}>
            Hi, can I see your menu?
          </p>
          <p className={`pdx-bub pdx-bub--out ${on(step >= 1)}`}>
            Of course! Here are today’s available items.
          </p>
          <div className={`pdx-wa__menu ${on(step >= 1)}`}>
            {[
              ['Chicken Burger', '$9.50'],
              ['Garden Bowl', '$8.00'],
              ['Fresh Lemonade', '$3.00'],
            ].map(([n, p]) => (
              <span key={n}>
                <b>{n}</b>
                <em>{p}</em>
              </span>
            ))}
          </div>
          <p className={`pdx-bub pdx-bub--in ${on(step >= 2)}`}>
            I’d like two chicken burgers and one drink.
          </p>
          <p className={`pdx-bub pdx-bub--out ${on(step >= 2)}`}>
            Sure. Would you prefer pickup or delivery?
          </p>
          <p className={`pdx-bub pdx-bub--in ${on(step >= 3)}`}>Delivery.</p>
          <p className={`pdx-bub pdx-bub--out ${on(step >= 3)}`}>
            Please share your delivery address.
          </p>
          <div className={`pdx-wa__summary ${on(step >= 4)}`}>
            <b>Order summary</b>
            <span>2 × Chicken Burger</span>
            <span>1 × Fresh Lemonade</span>
            <small>Delivery details pending confirmation</small>
          </div>
        </div>
      </div>

      <div className="pdx-wa__board">
        <p className="pdx-card__k">
          <ShoppingBag size={13} /> Order board
        </p>
        <div className="pdx-wa__cols">
          {['New', 'Preparing', 'Ready'].map((c, i) => (
            <div key={c} className="pdx-wa__col">
              <small>{c}</small>
              {i === 0 && (
                <div className={`pdx-wa__ticket ${on(step >= 5)}`}>
                  <b>WhatsApp order</b>
                  <span>2 × Chicken Burger</span>
                  <span>1 × Fresh Lemonade</span>
                  <em>Delivery · address pending</em>
                </div>
              )}
              {i === 1 && <div className="pdx-wa__ghost" />}
            </div>
          ))}
        </div>
        <p className={`pdx-chip pdx-chip--ok ${on(step >= 5)}`}>
          <Check size={12} /> Sent to staff for confirmation
        </p>
      </div>
      <DemoTag />
    </div>
  );
}

/* ------------------------------------------------------------------ 03 customer support */
const supportFlow = [
  'Question',
  'Classify',
  'Check sources',
  'Respond',
  'Resolve or hand off',
];

export function SupportDemo({ step }: { step: number }) {
  const active = Math.min(step, supportFlow.length - 1);
  return (
    <div className="pdx pdx-sp">
      <div className="pdx-sp__console">
        <div className="pdx-sp__conv">
          <p className="pdx-card__k">
            <LifeBuoy size={13} /> Conversation
          </p>
          <p className={`pdx-bub pdx-bub--in ${on(step >= 0)}`}>
            How can I check the status of my order?
          </p>
          <p className={`pdx-bub pdx-bub--out ${on(step >= 1)}`}>
            I can help with that. Please provide your order reference.
          </p>
          <p className={`pdx-bub pdx-bub--in ${on(step >= 2)}`}>It’s 10482.</p>
          <p className={`pdx-bub pdx-bub--out ${on(step >= 4)}`}>
            Thanks — I’ve passed this to our support team with your reference.
            They’ll update you shortly.
          </p>
        </div>
        <div className="pdx-sp__panel">
          <div className={`pdx-card ${on(step >= 1)}`}>
            <p className="pdx-card__k">Request</p>
            <dl className="pdx-dl">
              <div>
                <dt>Category</dt>
                <dd>Order status</dd>
              </div>
              <div>
                <dt>Priority</dt>
                <dd>Normal</dd>
              </div>
            </dl>
          </div>
          <div className={`pdx-card ${on(step >= 2)}`}>
            <p className="pdx-card__k">
              <BookOpen size={13} /> Approved sources
            </p>
            <ul className="pdx-src">
              <li className="ok">
                <Check size={12} /> Shipping &amp; orders FAQ
              </li>
              <li className={step >= 3 ? 'warn' : ''}>
                <Lock size={12} /> Order system — integration required
              </li>
            </ul>
          </div>
          <div className={`pdx-card pdx-card--warn ${on(step >= 3)}`}>
            <p className="pdx-card__k">Live lookup unavailable</p>
            <p className="pdx-card__txt">
              No order-system connection in this demo, so the agent hands off
              instead of guessing.
            </p>
          </div>
          <div className={`pdx-card pdx-card--ok ${on(step >= 4)}`}>
            <p className="pdx-card__k">
              <Users size={13} /> Routed to a person
            </p>
            <p className="pdx-card__txt">
              Support queue · summary + reference attached
            </p>
          </div>
        </div>
      </div>
      <ol className="pdx-sp__flow" aria-label="Support workflow">
        {supportFlow.map((s, i) => (
          <li
            key={s}
            className={`${i <= active ? 'is-done' : ''} ${i === active ? 'is-current' : ''}`}
          >
            <span>{String(i + 1).padStart(2, '0')}</span>
            {s}
          </li>
        ))}
      </ol>
      <DemoTag />
    </div>
  );
}

/* ------------------------------------------------------------------ industry scene */
const sceneIcon: Record<SceneKind, typeof Phone> = {
  appointment: CalendarCheck,
  order: ChefHat,
  property: HomeIcon,
  shop: ShoppingBag,
  course: GraduationCap,
  shipment: Truck,
  lead: UserRound,
  knowledge: BookOpen,
  ticket: LifeBuoy,
  schedule: Building2,
};

export function IndustryScene({ industry }: { industry: Industry }) {
  const Icon = sceneIcon[industry.scene];
  return (
    <div className="pdx-ind" key={industry.id}>
      <div className="pdx-ind__bar">
        <span className="pdx-ind__icon">
          <Icon size={16} />
        </span>
        <b>{industry.name}</b>
        <small>Example workflow</small>
      </div>
      <div className="pdx-ind__body">
        <div className="pdx-ind__chat">
          <p
            className="pdx-bub pdx-bub--in is-on"
            style={{ ['--d' as string]: 0 } as CSSProperties}
          >
            {industry.message.customer}
          </p>
          <p
            className="pdx-bub pdx-bub--out is-on"
            style={{ ['--d' as string]: 1 } as CSSProperties}
          >
            {industry.message.agent}
          </p>
        </div>
        <div
          className="pdx-card is-on pdx-ind__card"
          style={{ ['--d' as string]: 2 } as CSSProperties}
        >
          <p className="pdx-card__k">{industry.card.title}</p>
          <dl className="pdx-dl">
            {industry.card.rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <ol
        className="pdx-ind__flow"
        aria-label={`${industry.name} example workflow`}
      >
        {industry.workflow.map((w, i) => (
          <li key={w} style={{ ['--d' as string]: 3 + i } as CSSProperties}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {w}
          </li>
        ))}
      </ol>
      <DemoTag>
        Illustrative example — possible workflow, not a live system
      </DemoTag>
    </div>
  );
}

/* ------------------------------------------------------------------ integrations hub */
export function IntegrationHub({
  categories,
  flow,
}: {
  categories: string[];
  flow: string[];
}) {
  return (
    <div className="pdx-hub">
      <div className="pdx-hub__ring" aria-hidden="true">
        <div className="pdx-hub__core">
          <Sparkles size={20} />
          <b>AI agent</b>
        </div>
        {categories.map((c, i) => (
          <span
            key={c}
            className="pdx-hub__node"
            style={{
              ['--a' as string]: `${(360 / categories.length) * i}deg`,
              ['--i' as string]: i,
            }}
          >
            <em>{c}</em>
          </span>
        ))}
      </div>
      <ul className="pdx-hub__list" aria-label="Common integration categories">
        {categories.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <ol className="pdx-hub__flow" aria-label="Example connected workflow">
        {flow.map((f, i) => (
          <li key={f} style={{ ['--i' as string]: i }}>
            {f}
          </li>
        ))}
      </ol>
      <DemoTag>
        Illustrative workflow — integrations depend on your systems
      </DemoTag>
    </div>
  );
}
