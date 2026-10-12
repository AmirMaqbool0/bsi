/**
 * Project inquiry (/start-project) — copy, steps and option lists.
 * Option ids/labels come from public/api/inquiry/options.json, the same file the PHP
 * endpoint validates against, so the form and the server can never drift apart.
 */
import options from '../../public/api/inquiry/options.json';
import type { ServiceVisualKey } from './services';
import type { ProjectVisual } from './projects';

export type Option = { id: string; label: string };

export const inquiryOptions = {
  services: options.services as Option[],
  projectTypes: options.projectTypes as Option[],
  goals: options.goals as Option[],
  budgets: options.budgets as Option[],
  timelines: options.timelines as Option[],
  priorities: options.priorities as Option[],
  contactMethods: options.contactMethods as Option[],
};
export const inquiryLimits = options.limits;
export const serviceAliases = options.serviceAliases as Record<
  string,
  string[]
>;

/** Endpoint (same origin in production). Override for local dev in .env.local. */
export const INQUIRY_ENDPOINT =
  process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT || '/api/project-inquiries';

export const inquiryIntro = {
  eyebrow: 'Project inquiry',
  title: ['Let’s build', 'what’s next.'],
  copy: 'Tell us a little about your idea, your goals, and what you’re looking to build. We’ll use that information to understand your needs and determine the best next step.',
  statement: 'From first idea to launch, let’s explore what’s possible.',
};

export const inquirySteps = [
  {
    key: 'services',
    label: 'Project type',
    title: 'What can we help you build?',
    text: 'Choose the service or services that best match your idea.',
    guide:
      'Not sure which fits? Pick “Not Sure Yet” — working that out together is part of the conversation.',
  },
  {
    key: 'idea',
    label: 'Your idea',
    title: 'Tell us about your idea.',
    text: 'Give us a little context so we can understand what you’re trying to achieve.',
    guide:
      'A few sentences is plenty. Plain language beats technical detail at this stage.',
  },
  {
    key: 'goals',
    label: 'Goals',
    title: 'What does success look like?',
    text: 'Choose the outcomes that matter most to your business.',
    guide:
      'Optional — select any that apply, or skip if you’re still exploring.',
  },
  {
    key: 'scope',
    label: 'Scope',
    title: 'Let’s understand the scope.',
    text: 'These details help us understand what kind of solution may fit your needs.',
    guide:
      'All optional. Ranges are only for context — they are not our prices, and timelines are your preference, not a commitment.',
  },
  {
    key: 'contact',
    label: 'Contact',
    title: 'Who should we get back to?',
    text: 'Share your contact details so we can follow up about your project.',
    guide:
      'Only your name and email are required. We use these details solely to respond to this inquiry.',
  },
  {
    key: 'review',
    label: 'Review',
    title: 'Review and send.',
    text: 'Check the details below. You can edit any step before sending.',
    guide: 'Nothing is sent until you press Submit.',
  },
] as const;

export type StepKey = (typeof inquirySteps)[number]['key'];

/** Services-page chapter ids → inquiry service ids (used by the Services CTAs). */
export const serviceFromChapter: Record<ServiceVisualKey, string> = {
  web: 'web-development',
  mobile: 'mobile-app-development',
  ai: 'ai-agents-automation',
  marketing: 'digital-marketing',
  seo: 'seo',
  design: 'ui-ux-design',
  brand: 'branding',
  saas: 'saas-ecommerce',
};

/** Case-study visuals → the service a 'Start a similar project' CTA preselects. */
export const serviceForProject: Record<ProjectVisual, string> = {
  'ai-reception': 'ai-agents-automation',
  commerce: 'ecommerce',
  health: 'web-application',
  saas: 'saas-development',
  restaurant: 'mobile-app-development',
};

/**
 * The single way to link to the inquiry. `from` identifies the CTA (attribution only);
 * `service` preselects a service. Both are re-validated on arrival and on the server.
 */
export function startProjectHref({
  service,
  from,
}: { service?: string; from?: string } = {}) {
  const q = new URLSearchParams();
  if (service) q.set('service', service);
  if (from) q.set('from', from);
  const s = q.toString();
  return s ? `/start-project?${s}` : '/start-project';
}

/**
 * Resolve ?service= (one id, an alias, or a comma-separated list) to valid service ids.
 * Unknown values are ignored — the URL only ever preselects, it is never trusted data.
 */
export function resolveServiceParam(value: string | null): string[] {
  if (!value || value.length > 200) return [];
  const ids = new Set<string>();
  for (const part of value.split(',').slice(0, 6)) {
    const v = part.trim();
    for (const id of serviceAliases[v] ?? [v]) {
      if (inquiryOptions.services.some((s) => s.id === id)) ids.add(id);
    }
  }
  return [...ids];
}

export const labelOf = (list: Option[], id: string | null | undefined) =>
  list.find((o) => o.id === id)?.label ?? '';
