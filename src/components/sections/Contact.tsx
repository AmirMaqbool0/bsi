'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { phoneHref, siteConfig, whatsappHref } from '@/config/site';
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

const BUILD = [
  'Website',
  'App',
  'AI Agent',
  'Marketing',
  'SEO',
  'Brand',
  'Other',
];
const GOALS = [
  'Launch something new',
  'Grow revenue',
  'Automate operations',
  'Modernise our brand',
];
const BUDGETS = [
  'Under $5k',
  '$5k – $15k',
  '$15k – $50k',
  '$50k +',
  'Not sure yet',
];
const TIMELINES = [
  'As soon as possible',
  '1 – 3 months',
  '3 – 6 months',
  'Flexible',
];

const STEPS = [
  'What are you building?',
  'What’s your goal?',
  'Budget range',
  'Timeline',
  'Contact details',
];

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
      {multi && <span className="sr-only"> (multiple choice)</span>}
    </button>
  );
}

/** Multi-step project inquiry — product-onboarding style. */
export function Contact() {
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
  const done = step === STEPS.length;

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
      'https://formsubmit.co/ajax/info@bsinnovation.com';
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
          <Eyebrow index="014">Start a project</Eyebrow>
          <h2 id="contact-title" className="h-display">
            Tell us what{' '}
            <span className="text-silver">you&rsquo;re building.</span>
          </h2>
          <p className="contact__lede">
            Five quick steps. A real reply from a senior team member, not a
            sales script.
          </p>
          <ol className="contact__steps" aria-label="Progress">
            {STEPS.map((s, i) => (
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
            Prefer email?{' '}
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
          </p>
          <p className="contact__direct">
            Call <a href={phoneHref()}>{siteConfig.contact.phone}</a> or{' '}
            <a href={whatsappHref()} target="_blank" rel="noreferrer">
              WhatsApp {siteConfig.contact.whatsapp}
            </a>
          </p>
          <p className="contact__direct">
            UAE: call{' '}
            <a href={phoneHref(siteConfig.contact.uae)}>
              {siteConfig.contact.uae}
            </a>{' '}
            or{' '}
            <a
              href={whatsappHref(siteConfig.contact.uae)}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </p>
        </div>

        <form className="inquiry" onSubmit={submit} noValidate>
          <div className="inquiry__bar" aria-hidden="true">
            <span
              style={{
                transform: `scaleX(${Math.min(step, STEPS.length) / STEPS.length})`,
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
                Step {String(step + 1).padStart(2, '0')}{' '}
                <span>/ {String(STEPS.length).padStart(2, '0')}</span>
              </p>
            )}

            {step === 0 && (
              <fieldset>
                <legend className="inquiry__q">What are you building?</legend>
                <p className="inquiry__hint">Choose all that apply.</p>
                <div className="choice-grid">
                  {BUILD.map((b) => (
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
                  What&rsquo;s your goal?
                </label>
                <div className="chip-row">
                  {GOALS.map((g) => (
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
                  placeholder="e.g. Launch a booking platform with an AI receptionist by Q2"
                  value={data.goal}
                  onChange={(e) =>
                    setData((d) => ({ ...d, goal: e.target.value }))
                  }
                />
              </div>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="inquiry__q">Budget range</legend>
                <div className="choice-grid">
                  {BUDGETS.map((b) => (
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
                <legend className="inquiry__q">Timeline</legend>
                <div className="choice-grid">
                  {TIMELINES.map((t) => (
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
                <legend className="inquiry__q">Where should we reply?</legend>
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
                    <span>Your name *</span>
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
                    <span>Work email *</span>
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
                    <span>Company (optional)</span>
                  </label>
                </div>
                <p
                  id={`${uid}-email-err`}
                  className="inquiry__error"
                  role="alert"
                >
                  {touched && !emailValid
                    ? 'Please enter a valid email address.'
                    : ''}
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
                    <h3 className="inquiry__q">Brief received.</h3>
                    <p className="inquiry__hint">
                      Thank you, {data.name.split(' ')[0]}. Your brief has been
                      sent to our team; we&rsquo;ll reply to {data.email}.
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="inquiry__q inquiry__q--big">
                      Let&rsquo;s build it.
                    </h3>
                    <dl className="inquiry__summary">
                      <div>
                        <dt>Building</dt>
                        <dd>{data.build.join(', ')}</dd>
                      </div>
                      <div>
                        <dt>Goal</dt>
                        <dd>{data.goal}</dd>
                      </div>
                      <div>
                        <dt>Budget</dt>
                        <dd>{data.budget}</dd>
                      </div>
                      <div>
                        <dt>Timeline</dt>
                        <dd>{data.timeline}</dd>
                      </div>
                      <div>
                        <dt>Contact</dt>
                        <dd>
                          {data.name} · {data.email}
                        </dd>
                      </div>
                    </dl>
                    {status === 'error' && (
                      <p className="inquiry__error" role="alert">
                        {errorMessage ||
                          `Something went wrong. Please email ${siteConfig.contact.email}.`}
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
                <ArrowLeft size={16} /> Back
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
                  Continue <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  key="submit"
                  type="submit"
                  className="inquiry__next"
                  disabled={status === 'sending'}
                  data-cursor="link"
                >
                  {status === 'sending' ? 'Sending…' : 'Send brief'}{' '}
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
