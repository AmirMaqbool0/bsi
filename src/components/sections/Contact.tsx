'use client';

import { contactCopy } from '@/content/copy/home';
import { useContent } from '@/components/common/ContentProvider';
import { useId, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  enquiryDetails,
  phoneHref,
  siteDetails,
  whatsappHref,
} from '@/config/site';
import { contactForm } from '@/content/home';
import { saveEnquiry } from '@/lib/enquiries';
import { Eyebrow } from '@/components/ui/Typography';

type Data = {
  build: string[];
  goal: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  company: string;
};

function Choice({
  value,
  selected,
  onSelect,
  multi,
}: {
  value: string;
  selected: boolean;
  onSelect: () => void;
  multi?: boolean;
}) {
  const copy = useContent('copy.home.contact', contactCopy);
  return (
    <button
      type="button"
      className={`choice ${selected ? 'is-selected' : ''}`}
      aria-pressed={selected}
      onClick={onSelect}
      data-cursor="link"
    >
      <span className="choice__box" aria-hidden="true">
        {selected && <Check size={13} strokeWidth={2.6} />}
      </span>
      {value}
      {multi && <span className="sr-only"> {copy.button}</span>}
    </button>
  );
}

/** Multi-step project inquiry — product-onboarding style. */
export function Contact() {
  const { contact } = useContent('site.details', siteDetails);
  const { email: inbox } = useContent('site.enquiries', enquiryDetails);
  const form = useContent('home.contactForm', contactForm);
  const copy = useContent('copy.home.contact', contactCopy);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [data, setData] = useState<Data>({
    build: [],
    goal: '',
    budget: '',
    timeline: '',
    name: '',
    email: '',
    company: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle'
  );
  const [errorMessage, setErrorMessage] = useState('');
  const [touched, setTouched] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
  const canContinue = [
    data.build.length > 0,
    data.goal.trim().length > 2,
    !!data.budget,
    !!data.timeline,
    data.name.trim().length > 1 && emailValid,
  ][step];
  const done = step === form.steps.length;

  const go = (next: number) => {
    setDir(next > step ? 1 : -1);
    setStep(next);
    setTouched(false);
    requestAnimationFrame(() =>
      panelRef.current
        ?.querySelector<HTMLElement>('input, textarea, button.choice')
        ?.focus({ preventScroll: true })
    );
  };

  const next = () => {
    if (!canContinue) {
      setTouched(true);
      return;
    }
    go(step + 1);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const endpoint =
      process.env.NEXT_PUBLIC_FORM_ENDPOINT ||
      `https://formsubmit.co/ajax/${inbox}`;
    void saveEnquiry('Home page form', {
      name: data.name,
      email: data.email,
      company: data.company,
      building: data.build.join(', '),
      goal: data.goal,
      budget: data.budget,
      timeline: data.timeline,
    });
    try {
      setStatus('sending');
      setErrorMessage('');
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          company: data.company,
          building: data.build.join(', '),
          goal: data.goal,
          budget: data.budget,
          timeline: data.timeline,
          _subject: `New BSi Innovation project inquiry — ${data.name || 'New Lead'}`,
          _template: 'table',
          _replyto: data.email,
          _captcha: 'false',
        }),
      });
      const response = (await res.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;
      const ok =
        res.ok &&
        (response?.success === true ||
          response?.success === 'true' ||
          (typeof response?.message === 'string' &&
            (response.message.includes('Activation') ||
              response.message.includes('Activate') ||
              response.message.includes('success'))));
      if (ok) {
        try {
          const stored = JSON.parse(
            localStorage.getItem('bsi_inquiries') || '[]'
          );
          stored.push({
            name: data.name,
            email: data.email,
            company: data.company,
            building: data.build.join(', '),
            goal: data.goal,
            budget: data.budget,
            timeline: data.timeline,
            submittedAt: new Date().toISOString(),
          });
          localStorage.setItem('bsi_inquiries', JSON.stringify(stored));
        } catch {
          /* ignore storage failure */
        }
        setStatus('sent');
      } else {
        setStatus('error');
        if (response?.message) setErrorMessage(response.message);
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__inner container">
        <div className="contact__aside">
          <Eyebrow index="014">{copy.smallLabel}</Eyebrow>
          <h2 id="contact-title" className="h-display">
            {copy.heading}{' '}
            <span className="text-silver">{copy.headingAccent}</span>
          </h2>
          <p className="contact__lede">{copy.text}</p>
          <ol className="contact__steps" aria-label="Progress">
            {form.steps.map((s, i) => (
              <li
                key={s}
                className={
                  i === step ? 'is-current' : i < step ? 'is-done' : ''
                }
                aria-current={i === step ? 'step' : undefined}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
                {s}
              </li>
            ))}
          </ol>
          <p className="contact__direct">
            {copy.text2} <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          {(contact.phone || contact.whatsapp) && (
            <p className="contact__direct">
              {contact.phone && (
                <>
                  {copy.text3}{' '}
                  <a href={phoneHref(contact.phone)}>{contact.phone}</a>
                </>
              )}
              {contact.phone && contact.whatsapp && <> {copy.text4} </>}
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
        </div>

        <form className="inquiry" onSubmit={submit} noValidate>
          <div className="inquiry__bar" aria-hidden="true">
            <span
              style={{
                transform: `scaleX(${Math.min(step, form.steps.length) / form.steps.length})`,
              }}
            />
          </div>

          <div
            ref={panelRef}
            key={step}
            className={`inquiry__panel ${dir === 1 ? 'from-right' : 'from-left'}`}
          >
            {!done && (
              <p className="inquiry__count">
                {copy.text5} {String(step + 1).padStart(2, '0')}{' '}
                <span>/ {String(form.steps.length).padStart(2, '0')}</span>
              </p>
            )}

            {step === 0 && (
              <fieldset>
                <legend className="inquiry__q">{copy.columnLabel}</legend>
                <p className="inquiry__hint">{copy.text6}</p>
                <div className="choice-grid">
                  {form.build.map((b) => (
                    <Choice
                      key={b}
                      value={b}
                      multi
                      selected={data.build.includes(b)}
                      onSelect={() =>
                        setData((d) => ({
                          ...d,
                          build: d.build.includes(b)
                            ? d.build.filter((x) => x !== b)
                            : [...d.build, b],
                        }))
                      }
                    />
                  ))}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <div>
                <label htmlFor={`${uid}-goal`} className="inquiry__q">
                  {copy.fieldLabel}
                </label>
                <div className="chip-row">
                  {form.goals.map((g) => (
                    <button
                      key={g}
                      type="button"
                      className="chip"
                      onClick={() => setData((d) => ({ ...d, goal: g }))}
                      data-cursor="link"
                    >
                      {g}
                    </button>
                  ))}
                </div>
                <textarea
                  id={`${uid}-goal`}
                  className="field field--area"
                  rows={3}
                  placeholder={copy.placeholder}
                  value={data.goal}
                  onChange={(e) =>
                    setData((d) => ({ ...d, goal: e.target.value }))
                  }
                />
              </div>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="inquiry__q">{copy.columnLabel2}</legend>
                <div className="choice-grid">
                  {form.budgets.map((b) => (
                    <Choice
                      key={b}
                      value={b}
                      selected={data.budget === b}
                      onSelect={() => setData((d) => ({ ...d, budget: b }))}
                    />
                  ))}
                </div>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset>
                <legend className="inquiry__q">{copy.columnLabel3}</legend>
                <div className="choice-grid">
                  {form.timelines.map((t) => (
                    <Choice
                      key={t}
                      value={t}
                      selected={data.timeline === t}
                      onSelect={() => setData((d) => ({ ...d, timeline: t }))}
                    />
                  ))}
                </div>
              </fieldset>
            )}

            {step === 4 && (
              <fieldset>
                <legend className="inquiry__q">{copy.columnLabel4}</legend>
                <div className="field-grid">
                  <label className="float">
                    <input
                      className="field"
                      placeholder=" "
                      autoComplete="name"
                      required
                      value={data.name}
                      onChange={(e) =>
                        setData((d) => ({ ...d, name: e.target.value }))
                      }
                      aria-invalid={touched && data.name.trim().length < 2}
                    />
                    <span>{copy.fieldLabel2}</span>
                  </label>
                  <label className="float">
                    <input
                      className="field"
                      type="email"
                      placeholder=" "
                      autoComplete="email"
                      required
                      value={data.email}
                      onChange={(e) =>
                        setData((d) => ({ ...d, email: e.target.value }))
                      }
                      aria-invalid={touched && !emailValid}
                      aria-describedby={`${uid}-email-err`}
                    />
                    <span>{copy.fieldLabel3}</span>
                  </label>
                  <label className="float float--wide">
                    <input
                      className="field"
                      placeholder=" "
                      autoComplete="organization"
                      value={data.company}
                      onChange={(e) =>
                        setData((d) => ({ ...d, company: e.target.value }))
                      }
                    />
                    <span>{copy.fieldLabel4}</span>
                  </label>
                </div>
                <p
                  id={`${uid}-email-err`}
                  className="inquiry__error"
                  role="alert"
                >
                  {touched && !emailValid ? copy.text7 : ''}
                </p>
              </fieldset>
            )}

            {done && (
              <div className="inquiry__final">
                {status === 'sent' ? (
                  <>
                    <span className="inquiry__check" aria-hidden="true">
                      <Check size={28} />
                    </span>
                    <h3 className="inquiry__q">{copy.heading2}</h3>
                    <p className="inquiry__hint">
                      {copy.text8} {data.name.split(' ')[0]}
                      {copy.text9} {data.email}.
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="inquiry__q inquiry__q--big">
                      {copy.heading3}
                    </h3>
                    <dl className="inquiry__summary">
                      <div>
                        <dt>{copy.columnLabel5}</dt>
                        <dd>{data.build.join(', ')}</dd>
                      </div>
                      <div>
                        <dt>{copy.columnLabel6}</dt>
                        <dd>{data.goal}</dd>
                      </div>
                      <div>
                        <dt>{copy.columnLabel7}</dt>
                        <dd>{data.budget}</dd>
                      </div>
                      <div>
                        <dt>{copy.columnLabel3}</dt>
                        <dd>{data.timeline}</dd>
                      </div>
                      <div>
                        <dt>{copy.columnLabel8}</dt>
                        <dd>
                          {data.name} · {data.email}
                        </dd>
                      </div>
                    </dl>
                    {status === 'error' && (
                      <p className="inquiry__error" role="alert">
                        {errorMessage ||
                          `Something went wrong. Please email ${contact.email}.`}
                      </p>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          {status !== 'sent' && (
            <div className="inquiry__actions">
              <button
                type="button"
                className="inquiry__back"
                onClick={() => go(step - 1)}
                disabled={step === 0}
                data-cursor="link"
              >
                <ArrowLeft size={16} /> {copy.button3}
              </button>
              {!done ? (
                <button
                  key="next"
                  type="button"
                  className="inquiry__next"
                  onClick={next}
                  aria-disabled={!canContinue}
                  data-cursor="link"
                >
                  {copy.button4} <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  key="submit"
                  type="submit"
                  className="inquiry__next"
                  disabled={status === 'sending'}
                  data-cursor="link"
                >
                  {status === 'sending' ? copy.button5 : copy.button6}{' '}
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
