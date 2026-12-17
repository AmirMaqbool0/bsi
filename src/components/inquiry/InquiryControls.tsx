'use client';

import { inquiryControlsCopy } from '@/content/copy/start';
import { useContent } from '@/components/common/ContentProvider';
import type { ReactNode } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { Option } from '@/content/inquiry';

/**
 * Form primitives for the project inquiry. Choices are native checkboxes / radios styled
 * as chips, so keyboard (Tab, Space, arrow keys) and screen readers work without extra code.
 */

export function ChoiceGroup({
  name,
  legend,
  hint,
  options,
  value,
  onChange,
  multiple = false,
  numbered = false,
  error,
  columns = 2,
}: {
  name: string;
  legend: string;
  hint?: string;
  options: Option[];
  value: string[] | string;
  onChange: (next: string[] | string) => void;
  multiple?: boolean;
  numbered?: boolean;
  error?: string;
  columns?: 2 | 3;
}) {
  const copy = useContent('copy.start.inquiryControls', inquiryControlsCopy);
  const selected = Array.isArray(value) ? value : value ? [value] : [];
  const errId = `iq-${name}-error`;
  const hintId = `iq-${name}-hint`;
  const toggle = (id: string) => {
    if (multiple) {
      onChange(
        selected.includes(id)
          ? selected.filter((v) => v !== id)
          : [...selected, id]
      );
    } else {
      onChange(id);
    }
  };
  return (
    <fieldset
      className={`iq-group ${error ? 'is-invalid' : ''}`}
      id={`iq-${name}`}
      tabIndex={-1}
      aria-describedby={
        [hint && hintId, error && errId].filter(Boolean).join(' ') || undefined
      }
    >
      <legend className="iq-group__legend">
        {legend}
        {multiple && <span className="iq-group__meta">{copy.columnLabel}</span>}
      </legend>
      {hint && (
        <p className="iq-group__hint" id={hintId}>
          {hint}
        </p>
      )}
      <div className={`iq-choices iq-choices--${columns}`}>
        {options.map((o, i) => {
          const on = selected.includes(o.id);
          return (
            <label key={o.id} className={`iq-choice ${on ? 'is-on' : ''}`}>
              <input
                className="iq-choice__input"
                type={multiple ? 'checkbox' : 'radio'}
                name={name}
                value={o.id}
                checked={on}
                onChange={() => toggle(o.id)}
              />
              <span className="iq-choice__box" data-cursor="link">
                {numbered && (
                  <span className="iq-choice__num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                )}
                <span className="iq-choice__label">{o.label}</span>
                <span className="iq-choice__tick" aria-hidden="true">
                  <Check size={13} strokeWidth={2.6} />
                </span>
              </span>
            </label>
          );
        })}
      </div>
      {!multiple && selected.length > 0 && (
        <button
          type="button"
          className="iq-clear"
          onClick={() => onChange('')}
          data-cursor="link"
        >
          {copy.button}
        </button>
      )}
      <FieldError id={errId} message={error} />
    </fieldset>
  );
}

export function TextField({
  name,
  label,
  value,
  onChange,
  required = false,
  type = 'text',
  autoComplete,
  inputMode,
  placeholder,
  hint,
  error,
  maxLength,
  multiline = false,
  counter = false,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  type?: 'text' | 'email' | 'tel' | 'url';
  autoComplete?: string;
  inputMode?: 'text' | 'email' | 'tel' | 'url';
  placeholder?: string;
  hint?: string;
  error?: string;
  maxLength?: number;
  multiline?: boolean;
  counter?: boolean;
}) {
  const copy = useContent('copy.start.inquiryControls', inquiryControlsCopy);
  const id = `iq-${name}`;
  const describedBy =
    [hint && `${id}-hint`, counter && `${id}-count`, error && `${id}-error`]
      .filter(Boolean)
      .join(' ') || undefined;
  const common = {
    id,
    name,
    value,
    required,
    placeholder,
    maxLength,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    className: 'iq-field__control',
  } as const;
  return (
    <div className={`iq-field ${error ? 'is-invalid' : ''}`}>
      <label className="iq-field__label" htmlFor={id}>
        {label}
        <span className={required ? 'iq-req' : 'iq-opt'}>
          {required ? (
            <>
              <span aria-hidden="true">*</span>
              <span className="sr-only"> {copy.fieldLabel}</span>
            </>
          ) : (
            'Optional'
          )}
        </span>
      </label>
      {hint && (
        <p className="iq-field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {multiline ? (
        <textarea
          {...common}
          rows={6}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          {...common}
          type={type}
          autoComplete={autoComplete}
          inputMode={inputMode}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {counter && maxLength && (
        <p className="iq-field__count" id={`${id}-count`} aria-live="off">
          {value.length.toLocaleString()} / {maxLength.toLocaleString()}
        </p>
      )}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <p className="iq-error" id={id} role={message ? 'alert' : undefined}>
      {message && (
        <>
          <span className="iq-error__icon" aria-hidden="true">
            !
          </span>
          {message}
        </>
      )}
    </p>
  );
}

/** <button> with the site's .btn treatment (same markup as MagneticButton). */
export function ActionButton({
  children,
  variant = 'solid',
  type = 'button',
  onClick,
  disabled,
  busy,
  icon = true,
  iconNode,
}: {
  children: ReactNode;
  variant?: 'solid' | 'ghost';
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
  busy?: boolean;
  icon?: boolean;
  iconNode?: ReactNode;
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} iq-btn ${busy ? 'is-busy' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-busy={busy || undefined}
      data-cursor="link"
    >
      <span className="btn__fill" aria-hidden="true" />
      <span className="btn__label">
        {busy && <span className="iq-spinner" aria-hidden="true" />}
        <span
          className="btn__text"
          data-text={typeof children === 'string' ? children : undefined}
        >
          {children}
        </span>
        {icon && !busy && (
          <span className="btn__icon" aria-hidden="true">
            {iconNode ?? (
              <>
                <ArrowRight size={16} strokeWidth={2} />
                <ArrowRight size={16} strokeWidth={2} />
              </>
            )}
          </span>
        )}
      </span>
    </button>
  );
}
