'use client';

import { inquiryStepsCopy } from '@/content/copy/start';
import { useContent } from '@/components/common/ContentProvider';
import { Pencil } from 'lucide-react';
import {
  inquiryLimits as L,
  inquiryOptions,
  inquirySteps as inquiryStepsDefault,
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
  const copy = useContent('copy.start.inquirySteps', inquiryStepsCopy);
  const O = useContent('inquiry.inquiryOptions', inquiryOptions);
  switch (step) {
    case 'services':
      return (
        <ChoiceGroup
          name="services"
          legend={copy.question}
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
            label={copy.fieldLabel}
            value={data.projectDescription}
            onChange={(v) => set('projectDescription', v)}
            required
            multiline
            counter
            maxLength={L.projectDescription}
            placeholder={copy.placeholder}
            error={errors.projectDescription}
          />
          <TextField
            name="projectName"
            label={copy.fieldLabel2}
            value={data.projectName}
            onChange={(v) => set('projectName', v)}
            maxLength={L.projectName}
            placeholder={copy.placeholder2}
            error={errors.projectName}
          />
          <ChoiceGroup
            name="projectTypes"
            legend={copy.question2}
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
          legend={copy.question3}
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
            legend={copy.question4}
            hint={copy.hint}
            options={O.budgets}
            value={data.budgetRange}
            onChange={(v) => set('budgetRange', v as string)}
            columns={3}
          />
          <ChoiceGroup
            name="timeline"
            legend={copy.question5}
            options={O.timelines}
            value={data.timeline}
            onChange={(v) => set('timeline', v as string)}
            columns={3}
          />
          <ChoiceGroup
            name="priority"
            legend={copy.question6}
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
              label={copy.fieldLabel3}
              value={data.fullName}
              onChange={(v) => set('fullName', v)}
              required
              autoComplete="name"
              maxLength={L.fullName}
              error={errors.fullName}
            />
            <TextField
              name="email"
              label={copy.fieldLabel4}
              type="email"
              inputMode="email"
              value={data.email}
              onChange={(v) => set('email', v)}
              required
              autoComplete="email"
              maxLength={L.email}
              placeholder={copy.placeholder3}
              error={errors.email}
            />
          </div>
          <div className="iq-row">
            <TextField
              name="companyName"
              label={copy.fieldLabel5}
              value={data.companyName}
              onChange={(v) => set('companyName', v)}
              autoComplete="organization"
              maxLength={L.companyName}
              error={errors.companyName}
            />
            <TextField
              name="website"
              label={copy.fieldLabel6}
              type="url"
              inputMode="url"
              value={data.website}
              onChange={(v) => set('website', v)}
              autoComplete="url"
              maxLength={L.website}
              placeholder={copy.placeholder4}
              error={errors.website}
            />
          </div>
          <div className="iq-row">
            <TextField
              name="phone"
              label={copy.fieldLabel7}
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
              label={copy.fieldLabel8}
              value={data.country}
              onChange={(v) => set('country', v)}
              autoComplete="country-name"
              maxLength={L.country}
              error={errors.country}
            />
          </div>
          <ChoiceGroup
            name="preferredContact"
            legend={copy.question7}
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
  const inquirySteps = useContent('inquiry.inquirySteps', inquiryStepsDefault);
  const copy = useContent('copy.start.inquirySteps', inquiryStepsCopy);
  const O = useContent('inquiry.inquiryOptions', inquiryOptions);
  const list = (ids: string[], opts: { id: string; label: string }[]) =>
    ids.map((id) => labelOf(opts, id)).join(', ');
  const sections: { step: number; items: [string, string][] }[] = [
    {
      step: 0,
      items: [[copy.reviewServices, list(data.services, O.services)]],
    },
    {
      step: 1,
      items: [
        [copy.reviewProject, data.projectName],
        [copy.reviewDescription, data.projectDescription],
        [copy.reviewProjectType, list(data.projectTypes, O.projectTypes)],
      ],
    },
    { step: 2, items: [[copy.reviewGoals, list(data.goals, O.goals)]] },
    {
      step: 3,
      items: [
        [copy.reviewBudget, labelOf(O.budgets, data.budgetRange)],
        [copy.reviewTimeline, labelOf(O.timelines, data.timeline)],
        [copy.reviewPriority, labelOf(O.priorities, data.priority)],
      ],
    },
    {
      step: 4,
      items: [
        [copy.reviewName, data.fullName],
        [copy.reviewEmail, data.email],
        [copy.reviewCompany, data.companyName],
        [copy.reviewWebsite, data.website],
        [copy.reviewPhone, data.phone],
        [copy.reviewCountry, data.country],
        [
          copy.reviewContactBy,
          labelOf(O.contactMethods, data.preferredContact),
        ],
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
              {copy.button}
              <span className="sr-only"> {inquirySteps[s.step].label}</span>
            </button>
          </header>
          <dl>
            {s.items.map(([k, v], i) => (
              <div
                key={i}
                className={k === copy.reviewDescription ? 'is-long' : ''}
              >
                <dt>{k}</dt>
                <dd>
                  {v || <span className="iq-review__empty">{copy.text}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
