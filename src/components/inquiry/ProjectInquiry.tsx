'use client';

import { projectInquiryCopy } from '@/content/copy/start';
import { useContent } from '@/components/common/ContentProvider';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  enquiryDetails,
  phoneHref,
  siteConfig,
  siteDetails,
  whatsappHref,
} from '@/config/site';
import {
  inquirySteps as inquiryStepsDefault,
  inquiryOptions,
  resolveServiceParam,
} from '@/content/inquiry';
import {
  emptyInquiry,
  newIdempotencyKey,
  submitInquiry,
  track,
  validateStep,
  type Attribution,
  type FieldErrors,
  type InquiryData,
} from '@/lib/inquiry';
import { pageBefore } from '@/lib/navHistory';
import { InquiryAside } from './InquiryAside';
import { InquiryStepFields } from './InquirySteps';
import { InquirySuccess } from './InquirySuccess';
import { ActionButton } from './InquiryControls';

const REVIEW = inquiryStepsDefault.length - 1;
/** Which step owns each field — used to jump to the right step on a server error. */
const FIELD_STEP: Partial<Record<keyof InquiryData, number>> = {
  services: 0,
  projectDescription: 1,
  projectName: 1,
  projectTypes: 1,
  goals: 2,
  budgetRange: 3,
  timeline: 3,
  priority: 3,
  fullName: 4,
  email: 4,
  companyName: 4,
  website: 4,
  phone: 4,
  country: 4,
  preferredContact: 4,
};

type Status =
  | { kind: 'editing' }
  | { kind: 'sending' }
  | { kind: 'error'; message: string }
  | { kind: 'saved'; reference: string | null };

/**
 * /start-project — the canonical project inquiry. One local state object holds every
 * answer, so moving between steps never loses data. Nothing is stored in the browser.
 */
export function ProjectInquiry() {
  const { contact } = useContent('site.details', siteDetails);
  const { email: inbox } = useContent('site.enquiries', enquiryDetails);
  const options = useContent('inquiry.inquiryOptions', inquiryOptions);
  const inquirySteps = useContent('inquiry.inquirySteps', inquiryStepsDefault);
  const copy = useContent('copy.start.projectInquiry', projectInquiryCopy);
  const [step, setStep] = useState(0);
  const [data, setData] = useState<InquiryData>(emptyInquiry);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'editing' });
  const [announce, setAnnounce] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const attribution = useRef<Attribution>({});
  const startedAt = useRef(0);
  const idemKey = useRef('');
  const moved = useRef(false);
  const dirty = useRef(false);

  // Read (and validate) the entry context once: ?service=, ?from=, utm_*, same-origin referrer.
  useEffect(() => {
    startedAt.current = Date.now();
    idemKey.current = newIdempotencyKey();
    const q = new URLSearchParams(window.location.search);
    const services = resolveServiceParam(q.get('service'), options.services);
    if (services.length) setData((d) => ({ ...d, services }));
    const slug = (v: string | null, re: RegExp, max: number) =>
      v && v.length <= max && re.test(v) ? v : undefined;
    // In-app navigation: the page tracked by navHistory. Full page load: same-origin referrer.
    const PATH = /^\/[A-Za-z0-9/_-]*$/;
    let sourcePage = slug(pageBefore(window.location.pathname), PATH, 200);
    if (!sourcePage) {
      try {
        const ref = document.referrer ? new URL(document.referrer) : null;
        if (ref && ref.origin === window.location.origin)
          sourcePage = slug(ref.pathname, PATH, 200);
      } catch {
        /* ignore malformed referrer */
      }
    }
    attribution.current = {
      sourcePage,
      sourceCta: slug(q.get('from'), /^[a-z0-9-]+$/, 60),
      utmSource: slug(q.get('utm_source'), /^[A-Za-z0-9 _.-]+$/, 100),
      utmMedium: slug(q.get('utm_medium'), /^[A-Za-z0-9 _.-]+$/, 100),
      utmCampaign: slug(q.get('utm_campaign'), /^[A-Za-z0-9 _.-]+$/, 100),
    };
    track('project_inquiry_started', {
      service: services.join(',') || 'not-yet-selected',
      cta: attribution.current.sourceCta ?? 'direct',
    });
  }, []);

  // Warn before leaving with unsent answers.
  useEffect(() => {
    const onLeave = (e: BeforeUnloadEvent) => {
      if (dirty.current && status.kind !== 'saved') e.preventDefault();
    };
    window.addEventListener('beforeunload', onLeave);
    return () => window.removeEventListener('beforeunload', onLeave);
  }, [status.kind]);

  // After a step change: bring the panel into view and move focus to the step heading.
  useEffect(() => {
    if (!moved.current) return;
    const el = panel.current;
    if (el && el.getBoundingClientRect().top < 0) {
      const nav =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
        ) || 76;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - nav - 16,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      });
    }
    heading.current?.focus({ preventScroll: true });
    setAnnounce(
      `Step ${step + 1} of ${inquirySteps.length}: ${inquirySteps[step].label}`
    );
  }, [step]);

  const set = <K extends keyof InquiryData>(key: K, value: InquiryData[K]) => {
    dirty.current = true;
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    if (key === 'services')
      track('project_service_selected', {
        services: (value as string[]).join(','),
      });
  };

  const focusFirstError = (errs: FieldErrors) => {
    const first = Object.keys(errs)[0];
    if (!first) return;
    window.setTimeout(() => {
      const el = document.getElementById(`iq-${first}`);
      el?.focus();
      el?.scrollIntoView({ block: 'center', behavior: 'auto' });
    }, 30);
  };

  const goTo = (n: number) => {
    moved.current = true;
    setErrors({});
    if (status.kind === 'error') setStatus({ kind: 'editing' });
    setStep(n);
  };

  const next = () => {
    const key = inquirySteps[step].key;
    const errs = validateStep(key, data);
    if (Object.keys(errs).length) {
      setErrors(errs);
      focusFirstError(errs);
      track('project_inquiry_validation_error', { step: key });
      return;
    }
    track('project_inquiry_step_completed', { step: key });
    goTo(step + 1);
  };

  const submit = async () => {
    if (status.kind === 'sending' || status.kind === 'saved') return;
    // Re-check every step that has required fields before sending.
    for (const [i, s] of inquirySteps.entries()) {
      const errs = validateStep(s.key, data);
      if (Object.keys(errs).length) {
        goTo(i);
        setErrors(errs);
        focusFirstError(errs);
        return;
      }
    }
    setStatus({ kind: 'sending' });
    const result = await submitInquiry(data, {
      ...attribution.current,
      idempotencyKey: idemKey.current,
      elapsedMs: Date.now() - startedAt.current,
      companyFax: honeypot,
      inbox,
    });
    switch (result.kind) {
      case 'saved':
        dirty.current = false;
        idemKey.current = newIdempotencyKey();
        track('project_inquiry_submitted', {
          services: data.services.join(','),
        });
        setStatus({ kind: 'saved', reference: result.reference });
        window.scrollTo({ top: 0, behavior: 'auto' });
        break;
      case 'invalid': {
        const firstField = Object.keys(result.errors)[0] as keyof InquiryData;
        const target = FIELD_STEP[firstField] ?? REVIEW;
        moved.current = true;
        setStep(target);
        setErrors(result.errors);
        setStatus({ kind: 'editing' });
        focusFirstError(result.errors);
        track('project_inquiry_failed', { reason: 'validation' });
        break;
      }
      case 'uncertain':
        setStatus({
          kind: 'error',
          message:
            'We couldn’t confirm your inquiry was received — the connection timed out. Your information is still here. Trying again is safe: it won’t create a duplicate.',
        });
        track('project_inquiry_failed', { reason: 'timeout' });
        break;
      default:
        setStatus({ kind: 'error', message: result.message });
        track('project_inquiry_failed', { reason: result.kind });
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step < REVIEW) next();
    else void submit();
  };

  const saved = status.kind === 'saved';
  const sending = status.kind === 'sending';
  const current = inquirySteps[step];

  return (
    <section className="iq" aria-labelledby="iq-page-title">
      <div className="iq__bg" aria-hidden="true">
        <div className="iq__glow" />
        <div className="iq__grid" />
      </div>
      <div className="iq__inner container">
        <InquiryAside step={step} done={saved} />

        <div className="iq-panel" ref={panel}>
          <span id="iq-page-title" className="sr-only">
            Project inquiry form
          </span>
          {saved ? (
            <InquirySuccess reference={status.reference} />
          ) : (
            <form className="iq-form" onSubmit={onSubmit} noValidate>
              <div className="iq-progress">
                <p className="iq-progress__count" aria-hidden="true">
                  <b>{String(step + 1).padStart(2, '0')}</b> /{' '}
                  {String(inquirySteps.length).padStart(2, '0')}
                  <span>{current.label}</span>
                </p>
                <div
                  className="iq-progress__bar"
                  role="progressbar"
                  aria-label="Inquiry progress"
                  aria-valuemin={1}
                  aria-valuemax={inquirySteps.length}
                  aria-valuenow={step + 1}
                  aria-valuetext={`Step ${step + 1} of ${inquirySteps.length}: ${current.label}`}
                >
                  <span
                    style={{
                      transform: `scaleX(${(step + 1) / inquirySteps.length})`,
                    }}
                  />
                </div>
              </div>
              <p className="sr-only" aria-live="polite">
                {announce}
              </p>

              <div className="iq-step" key={current.key}>
                <header className="iq-step__head">
                  <h2 ref={heading} tabIndex={-1} className="iq-step__title">
                    {current.title}
                  </h2>
                  <p className="iq-step__text">{current.text}</p>
                </header>
                <div className="iq-step__fields">
                  <InquiryStepFields
                    step={current.key}
                    data={data}
                    set={set}
                    errors={errors}
                    onEdit={goTo}
                  />
                </div>
              </div>

              {/* Honeypot — invisible to people, tempting to bots. */}
              <div className="iq-hp" aria-hidden="true">
                <label htmlFor="iq-company-fax">Company fax</label>
                <input
                  id="iq-company-fax"
                  name="companyFax"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {status.kind === 'error' && (
                <div className="iq-alert" role="alert">
                  <p>{status.message}</p>
                  {contact.email && (
                    <p className="iq-alert__alt">
                      {copy.text}{' '}
                      <a
                        href={`mailto:${contact.email}?subject=${encodeURIComponent(
                          `Project inquiry — ${data.fullName || 'New Project'}`
                        )}&body=${encodeURIComponent(
                          [
                            data.fullName && `Name: ${data.fullName}`,
                            data.email && `Email: ${data.email}`,
                            data.phone && `Phone: ${data.phone}`,
                            data.companyName && `Company: ${data.companyName}`,
                            data.services.length > 0 &&
                              `Services: ${data.services.join(', ')}`,
                            data.projectDescription &&
                              `Description: ${data.projectDescription}`,
                            data.budgetRange && `Budget: ${data.budgetRange}`,
                            data.timeline && `Timeline: ${data.timeline}`,
                          ]
                            .filter(Boolean)
                            .join('\n')
                        )}`}
                      >
                        {contact.email}
                      </a>
                    </p>
                  )}
                  {(contact.phone || contact.whatsapp) && (
                    <p className="iq-alert__alt">
                      {copy.text2}{' '}
                      {contact.phone && (
                        <a href={phoneHref(contact.phone)}>{contact.phone}</a>
                      )}
                      {contact.phone && contact.whatsapp && ' · '}
                      {contact.whatsapp && (
                        <a
                          href={whatsappHref(contact.whatsapp)}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {copy.button} {contact.whatsapp}
                        </a>
                      )}
                    </p>
                  )}
                </div>
              )}

              {step === REVIEW && (
                <p className="iq-consent">
                  {copy.text3} {siteConfig.name} {copy.text4}
                </p>
              )}

              <div className="iq-nav">
                {step > 0 ? (
                  <button
                    type="button"
                    className="iq-back"
                    onClick={() => goTo(step - 1)}
                    disabled={sending}
                    data-cursor="link"
                  >
                    <ArrowLeft size={16} aria-hidden="true" /> {copy.button2}
                  </button>
                ) : (
                  <span />
                )}
                {step < REVIEW ? (
                  <ActionButton key="next" type="submit">
                    {step === REVIEW - 1 ? copy.text5 : copy.text6}
                  </ActionButton>
                ) : (
                  <ActionButton
                    key="submit"
                    type="submit"
                    busy={sending}
                    disabled={sending}
                  >
                    {sending ? copy.text7 : copy.text8}
                  </ActionButton>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
