'use client';

import { inquiryAsideCopy } from '@/content/copy/start';
import { useContent } from '@/components/common/ContentProvider';
import {
  inquiryIntro as inquiryIntroDefault,
  inquirySteps as inquiryStepsDefault,
} from '@/content/inquiry';
import { phoneHref, siteDetails, whatsappHref } from '@/config/site';

/**
 * Left column: the invitation, the current step's guidance, and a quiet visual — a line of
 * nodes that connects as the visitor progresses (an idea becoming a system).
 */
export function InquiryAside({ step, done }: { step: number; done: boolean }) {
  const inquirySteps = useContent('inquiry.inquirySteps', inquiryStepsDefault);
  const inquiryIntro = useContent('inquiry.inquiryIntro', inquiryIntroDefault);
  const copy = useContent('copy.start.inquiryAside', inquiryAsideCopy);
  const { contact } = useContent('site.details', siteDetails);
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
            {copy.text} {String(step + 1).padStart(2, '0')} — {current.label}
          </p>
          <p>{current.guide}</p>
        </div>
      )}
      <p className="iq-aside__statement">{inquiryIntro.statement}</p>
      {(contact.phone || contact.whatsapp) && (
        <p className="iq-aside__direct">
          {copy.text2}{' '}
          {contact.phone && (
            <a href={phoneHref(contact.phone)}>
              {copy.button} {contact.phone}
            </a>
          )}
          {contact.phone && contact.whatsapp && <> {copy.text3} </>}
          {contact.whatsapp && (
            <a
              href={whatsappHref(contact.whatsapp)}
              target="_blank"
              rel="noreferrer"
            >
              {copy.button2} {contact.whatsapp}
            </a>
          )}
        </p>
      )}
    </aside>
  );
}
