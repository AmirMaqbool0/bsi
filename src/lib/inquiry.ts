/**
 * Project inquiry — form model, client-side validation, submission and analytics.
 * Client validation exists for usability only; the PHP endpoint re-validates everything.
 */
import {
  inquiryEndpoint,
  inquiryLimits as L,
  type StepKey,
} from '@/content/inquiry';
import { saveEnquiry } from './enquiries';

export interface InquiryData {
  services: string[];
  projectName: string;
  projectDescription: string;
  projectTypes: string[];
  goals: string[];
  budgetRange: string;
  timeline: string;
  priority: string;
  fullName: string;
  email: string;
  companyName: string;
  website: string;
  phone: string;
  country: string;
  preferredContact: string;
}

export const emptyInquiry: InquiryData = {
  services: [],
  projectName: '',
  projectDescription: '',
  projectTypes: [],
  goals: [],
  budgetRange: '',
  timeline: '',
  priority: '',
  fullName: '',
  email: '',
  companyName: '',
  website: '',
  phone: '',
  country: '',
  preferredContact: '',
};

export type FieldErrors = Partial<Record<keyof InquiryData, string>>;

const meaningfulLength = (s: string) => s.replace(/[\s\p{P}]+/gu, '').length;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Mirrors the server rules closely enough to catch mistakes before sending. */
export function validateStep(step: StepKey, d: InquiryData): FieldErrors {
  const e: FieldErrors = {};
  if (step === 'services' && d.services.length === 0) {
    e.services = "Please choose a service or select 'Not Sure Yet'.";
  }
  if (step === 'idea') {
    if (meaningfulLength(d.projectDescription) < L.projectDescriptionMin) {
      e.projectDescription = 'Please tell us a little more about your project.';
    } else if (d.projectDescription.length > L.projectDescription) {
      e.projectDescription = `Please keep the description under ${L.projectDescription} characters.`;
    }
    if (d.projectName.length > L.projectName)
      e.projectName = 'Project name is too long.';
  }
  if (step === 'contact') {
    const name = d.fullName.trim();
    if (name.length < 2) e.fullName = 'Please enter your full name.';
    else if (name.length > L.fullName) e.fullName = 'That name is too long.';
    if (!EMAIL_RE.test(d.email.trim()) || d.email.length > L.email)
      e.email = 'Enter a valid email address.';
    if (d.website.trim()) {
      const v = d.website.trim();
      try {
        const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
        if (!u.hostname.includes('.')) throw new Error();
      } catch {
        e.website = 'Enter a valid website address, e.g. example.com.';
      }
    }
    const phone = d.phone.trim();
    if (phone) {
      const digits = phone.replace(/\D/g, '');
      if (
        !/^\+?[0-9\s().-]+$/.test(phone) ||
        digits.length < 6 ||
        digits.length > 15
      ) {
        e.phone =
          'Enter a valid phone number, including the country code if outside your region.';
      }
    } else if (d.preferredContact === 'phone') {
      e.phone =
        'Add a phone number, or choose email as your preferred contact method.';
    }
    if (d.companyName.length > L.companyName)
      e.companyName = 'Company name is too long.';
    if (d.country.length > L.country) e.country = 'Country is too long.';
  }
  return e;
}

export interface Attribution {
  sourcePage?: string;
  sourceCta?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export type SubmitResult =
  | { kind: 'saved'; reference: string | null }
  | { kind: 'invalid'; errors: FieldErrors; message: string }
  | { kind: 'rate-limited'; message: string }
  | { kind: 'failed'; message: string }
  | { kind: 'uncertain' };
const FAILED =
  'We couldn’t submit your inquiry just now. Your information is still here. Please try again.';

/**
 * POSTs the inquiry. The idempotency key stays the same across retries of one inquiry, so
 * a retry after a timeout (outcome unknown) can never create a duplicate record.
 */
export async function submitInquiry(
  data: InquiryData,
  meta: Attribution & {
    idempotencyKey: string;
    elapsedMs: number;
    companyFax: string;
    /** Where the inquiry is emailed. */
    inbox: string;
  }
): Promise<SubmitResult> {
  if (!meta.companyFax) {
    void saveEnquiry(
      'Start a Project form',
      {
        name: data.fullName,
        email: data.email,
        phone: data.phone,
        company: data.companyName,
        website: data.website,
        country: data.country,
        services: data.services.join(', '),
        projectName: data.projectName,
        description: data.projectDescription,
        projectTypes: data.projectTypes.join(', '),
        goals: data.goals.join(', '),
        budget: data.budgetRange,
        timeline: data.timeline,
        priority: data.priority,
        contactBy: data.preferredContact,
        page: meta.sourcePage ?? '',
        campaign: meta.utmCampaign ?? '',
      },
      meta.idempotencyKey
    );
  }
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), 20000);
  try {
    const { companyFax, inbox, ...attribution } = meta;
    const res = await fetch(inquiryEndpoint(inbox), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...data,
        services: data.services.join(', '),
        projectTypes: data.projectTypes.join(', '),
        goals: data.goals.join(', '),
        ...attribution,
        _subject: `New BSi Innovation project inquiry — ${data.fullName || 'New Lead'}`,
        _template: 'table',
        _replyto: data.email,
        _captcha: 'false',
        _honey: companyFax,
      }),
      signal: ctrl.signal,
    });
    const body = (await res.json().catch(() => null)) as {
      ok?: boolean;
      success?: boolean | string;
      reference?: string | null;
      message?: string;
      errors?: FieldErrors;
    } | null;
    const isSuccess =
      res.ok &&
      (body?.ok ||
        body?.success === true ||
        body?.success === 'true' ||
        (typeof body?.message === 'string' &&
          (body.message.includes('Activation') ||
            body.message.includes('Activate') ||
            body.message.includes('success'))));
    if (isSuccess) {
      try {
        const stored = JSON.parse(
          localStorage.getItem('bsi_inquiries') || '[]'
        );
        stored.push({
          ...data,
          ...attribution,
          submittedAt: new Date().toISOString(),
        });
        localStorage.setItem('bsi_inquiries', JSON.stringify(stored));
      } catch {
        /* ignore local storage failure */
      }
      return {
        kind: 'saved',
        reference:
          body?.reference ??
          (meta.idempotencyKey
            ? `BSI-${meta.idempotencyKey.slice(0, 8).toUpperCase()}`
            : null),
      };
    }
    if (res.status === 422 && body?.errors)
      return {
        kind: 'invalid',
        errors: body.errors,
        message: body.message ?? 'Please check the highlighted fields.',
      };
    if (res.status === 429)
      return { kind: 'rate-limited', message: body?.message ?? FAILED };
    return { kind: 'failed', message: body?.message ?? FAILED };
  } catch (err) {
    // An abort means we don't know whether the server stored it — say so honestly.
    if (err instanceof DOMException && err.name === 'AbortError')
      return { kind: 'uncertain' };
    return { kind: 'failed', message: FAILED };
  } finally {
    window.clearTimeout(timer);
  }
}
export const newIdempotencyKey = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
      });

/**
 * Privacy-safe funnel events. The site has no analytics provider today; events are pushed
 * to window.dataLayer only if one is later installed. Never include personal data here.
 */
export function track(
  event:
    | 'project_inquiry_started'
    | 'project_service_selected'
    | 'project_inquiry_step_completed'
    | 'project_inquiry_validation_error'
    | 'project_inquiry_submitted'
    | 'project_inquiry_failed',
  params: Record<string, string | number> = {}
) {
  const w = window as unknown as { dataLayer?: unknown[] };
  if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event, ...params });
}
