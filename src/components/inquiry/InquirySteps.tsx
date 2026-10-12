'use client';

import { Pencil } from 'lucide-react';
import {
  inquiryLimits as L,
  inquiryOptions as O,
  inquirySteps,
  labelOf,
  type StepKey,
} from '@/content/inquiry';
import type { FieldErrors, InquiryData } from '@/lib/inquiry';
import { ChoiceGroup, TextField } from './InquiryControls';

type Set = <K extends keyof InquiryData>(key: K, value: InquiryData[K]) => void;

/** The fields for one step. Every question has a purpose; only a few are required. */
export function InquiryStepFields({
  step,
  data,
  set,
  errors,
  onEdit,
}: {
  step: StepKey;
  data: InquiryData;
  set: Set;
  errors: FieldErrors;
  onEdit: (step: number) => void;
}) {
  switch (step) {
    case 'services':
      return (
        <ChoiceGroup
          name="services"
          legend="Services"
          options={O.services}
          value={data.services}
          onChange={(v) => set('services', v as string[])}
          multiple
          numbered
          error={errors.services}
        />
      );
    case 'idea':
      return (
        <>
          <TextField
            name="projectDescription"
            label="Project description"
            value={data.projectDescription}
            onChange={(v) => set('projectDescription', v)}
            required
            multiline
            counter
            maxLength={L.projectDescription}
            placeholder="Tell us what you want to build, what problem you’re solving, or what you’d like to improve..."
            error={errors.projectDescription}
          />
          <TextField
            name="projectName"
            label="Project name"
            value={data.projectName}
            onChange={(v) => set('projectName', v)}
            maxLength={L.projectName}
            placeholder="A working title, if you have one"
            error={errors.projectName}
          />
          <ChoiceGroup
            name="projectTypes"
            legend="Project type"
            options={O.projectTypes}
            value={data.projectTypes}
            onChange={(v) => set('projectTypes', v as string[])}
            multiple
          />
        </>
      );
    case 'goals':
      return (
        <ChoiceGroup
          name="goals"
          legend="Business goals"
          options={O.goals}
          value={data.goals}
          onChange={(v) => set('goals', v as string[])}
          multiple
          columns={3}
        />
      );
    case 'scope':
      return (
        <>
          <ChoiceGroup
            name="budgetRange"
            legend="Budget range"
            hint="A rough range for context — not a quote or a published price."
            options={O.budgets}
            value={data.budgetRange}
            onChange={(v) => set('budgetRange', v as string)}
            columns={3}
          />
          <ChoiceGroup
            name="timeline"
            legend="Preferred timeline"
            options={O.timelines}
            value={data.timeline}
            onChange={(v) => set('timeline', v as string)}
            columns={3}
          />
          <ChoiceGroup
            name="priority"
            legend="What matters most to you?"
            options={O.priorities}
            value={data.priority}
            onChange={(v) => set('priority', v as string)}
            columns={3}
          />
        </>
      );
    case 'contact':
      return (
        <>
          <div className="iq-row">
            <TextField
              name="fullName"
              label="Full name"
              value={data.fullName}
              onChange={(v) => set('fullName', v)}
              required
              autoComplete="name"
              maxLength={L.fullName}
              error={errors.fullName}
            />
            <TextField
              name="email"
              label="Business email"
              type="email"
              inputMode="email"
              value={data.email}
              onChange={(v) => set('email', v)}
              required
              autoComplete="email"
              maxLength={L.email}
              placeholder="you@company.com"
              error={errors.email}
            />
          </div>
          <div className="iq-row">
            <TextField
              name="companyName"
              label="Company name"
              value={data.companyName}
              onChange={(v) => set('companyName', v)}
              autoComplete="organization"
              maxLength={L.companyName}
              error={errors.companyName}
            />
            <TextField
              name="website"
              label="Website"
              type="url"
              inputMode="url"
              value={data.website}
              onChange={(v) => set('website', v)}
              autoComplete="url"
              maxLength={L.website}
              placeholder="example.com"
              error={errors.website}
            />
          </div>
          <div className="iq-row">
            <TextField
              name="phone"
              label="Phone number"
              type="tel"
              inputMode="tel"
              value={data.phone}
              onChange={(v) => set('phone', v)}
              autoComplete="tel"
              maxLength={L.phone}
              placeholder="+1 555 000 0000"
              error={errors.phone}
            />
            <TextField
              name="country"
              label="Country or region"
              value={data.country}
              onChange={(v) => set('country', v)}
              autoComplete="country-name"
              maxLength={L.country}
              error={errors.country}
            />
          </div>
          <ChoiceGroup
            name="preferredContact"
            legend="Preferred contact method"
            options={O.contactMethods}
            value={data.preferredContact}
            onChange={(v) => set('preferredContact', v as string)}
          />
        </>
      );
    case 'review':
      return <InquiryReview data={data} onEdit={onEdit} />;
  }
}

function InquiryReview({
  data,
  onEdit,
}: {
  data: InquiryData;
  onEdit: (step: number) => void;
}) {
  const list = (ids: string[], opts: { id: string; label: string }[]) =>
    ids.map((id) => labelOf(opts, id)).join(', ');
  const sections: { step: number; items: [string, string][] }[] = [
    { step: 0, items: [['Services', list(data.services, O.services)]] },
    {
      step: 1,
      items: [
        ['Project', data.projectName],
        ['Description', data.projectDescription],
        ['Project type', list(data.projectTypes, O.projectTypes)],
      ],
    },
    { step: 2, items: [['Goals', list(data.goals, O.goals)]] },
    {
      step: 3,
      items: [
        ['Budget', labelOf(O.budgets, data.budgetRange)],
        ['Timeline', labelOf(O.timelines, data.timeline)],
        ['Priority', labelOf(O.priorities, data.priority)],
      ],
    },
    {
      step: 4,
      items: [
        ['Name', data.fullName],
        ['Email', data.email],
        ['Company', data.companyName],
        ['Website', data.website],
        ['Phone', data.phone],
        ['Country', data.country],
        ['Contact by', labelOf(O.contactMethods, data.preferredContact)],
      ],
    },
  ];
  return (
    <div className="iq-review">
      {sections.map((s) => (
        <section key={s.step} className="iq-review__block">
          <header>
            <h3>{inquirySteps[s.step].label}</h3>
            <button
              type="button"
              className="iq-review__edit"
              onClick={() => onEdit(s.step)}
              data-cursor="link"
            >
              <Pencil size={13} aria-hidden="true" />
              Edit<span className="sr-only"> {inquirySteps[s.step].label}</span>
            </button>
          </header>
          <dl>
            {s.items.map(([k, v]) => (
              <div key={k} className={k === 'Description' ? 'is-long' : ''}>
                <dt>{k}</dt>
                <dd>
                  {v || <span className="iq-review__empty">Not provided</span>}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
