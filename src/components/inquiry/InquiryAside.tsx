'use client';

import { inquiryIntro, inquirySteps } from '@/content/inquiry';

/**
 * Left column: the invitation, the current step's guidance, and a quiet visual — a line of
 * nodes that connects as the visitor progresses (an idea becoming a system).
 */
export function InquiryAside({ step, done }: { step: number; done: boolean }) {
  const current = inquirySteps[step];
  const lit = done ? inquirySteps.length - 1 : step;
  return (
    <aside className="iq-aside">
      <p className="iq-aside__eyebrow eyebrow">
        <span className="eyebrow__dot" aria-hidden="true" />
        <span>{inquiryIntro.eyebrow}</span>
      </p>
      <h1 className="iq-aside__title">
        {inquiryIntro.title[0]}
        <br />
        <span className="text-silver">{inquiryIntro.title[1]}</span>
      </h1>
      <p className="iq-aside__copy">{inquiryIntro.copy}</p>

      <div
        className={`iq-signal ${done ? 'is-done' : ''}`}
        style={{ ['--lit' as string]: lit / (inquirySteps.length - 1) }}
        aria-hidden="true"
      >
        <span className="iq-signal__track" />
        <span className="iq-signal__fill" />
        {inquirySteps.map((s, i) => (
          <span
            key={s.key}
            className={`iq-signal__node ${i < lit ? 'is-done' : ''} ${
              i === step && !done ? 'is-current' : ''
            }`}
            style={{ ['--i' as string]: i }}
          />
        ))}
      </div>

      {!done && (
        <div className="iq-aside__guide" key={current.key}>
          <p className="iq-aside__k">
            Step {String(step + 1).padStart(2, '0')} — {current.label}
          </p>
          <p>{current.guide}</p>
        </div>
      )}
      <p className="iq-aside__statement">{inquiryIntro.statement}</p>
    </aside>
  );
}
