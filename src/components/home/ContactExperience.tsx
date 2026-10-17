'use client';
import { useState } from 'react';
const steps = [
  {
    question: 'What are you building?',
    choices: ['Website', 'App', 'AI', 'Marketing', 'Brand', 'Other'],
    key: 'build',
  },
  {
    question: "What's the goal?",
    placeholder: 'What should this make possible?',
    key: 'goal',
  },
  {
    question: 'What is the working budget range?',
    choices: [
      'Exploring scope',
      'Focused project',
      'Product build',
      'Ongoing partner',
    ],
    key: 'budget',
  },
  {
    question: 'When would you like to begin?',
    choices: ['This month', 'Next quarter', 'Planning ahead'],
    key: 'timeline',
  },
  {
    question: 'Where should we reply?',
    placeholder: 'Name, company and email',
    key: 'contact',
  },
] as const;
export function ContactExperience() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const current = steps[step];
  const value = values[current.key] ?? '';
  const setValue = (next: string) =>
    setValues({ ...values, [current.key]: next });
  const mailBody = Object.entries(values)
    .map(([key, item]) => `${key}: ${item}`)
    .join('\n');
  const href = `mailto:info@bsinnovation.com?subject=${encodeURIComponent('BSi Innovation project enquiry')}&body=${encodeURIComponent(mailBody)}`;
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-intro">
          <div>
            <div className="eyebrow">The next move</div>
            <h2 id="contact-title" className="section-heading">
              Let&apos;s build
              <br />
              what&apos;s next.
            </h2>
          </div>
          <p className="section-copy">
            A short briefing flow to shape the right first conversation.
          </p>
        </div>
        <div className="inquiry">
          <div className="inquiry-top">
            <span className="inquiry-step">
              Step {String(Math.min(step + 1, steps.length)).padStart(2, '0')} /{' '}
              {String(steps.length).padStart(2, '0')}
            </span>
            <div className="inquiry-progress" aria-hidden="true">
              {steps.map((_, index) => (
                <span
                  key={index}
                  className={index <= step ? 'is-active' : ''}
                />
              ))}
            </div>
          </div>
          {step < steps.length ? (
            <>
              <div className="inquiry-body">
                <h3>{current.question}</h3>
                {'choices' in current ? (
                  <div className="choice-grid">
                    {current.choices.map((choice) => (
                      <button
                        type="button"
                        className={`choice ${value === choice ? 'is-selected' : ''}`}
                        onClick={() => setValue(choice)}
                        key={choice}
                      >
                        <span>Select</span>
                        <strong>{choice}</strong>
                      </button>
                    ))}
                  </div>
                ) : (
                  <input
                    className="inquiry-field"
                    value={value}
                    onChange={(event) => setValue(event.target.value)}
                    placeholder={current.placeholder}
                    aria-label={current.question}
                  />
                )}
              </div>
              <div className="inquiry-actions">
                <button
                  type="button"
                  onClick={() => setStep(Math.max(0, step - 1))}
                  disabled={step === 0}
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  disabled={!value.trim()}
                >
                  Continue
                </button>
              </div>
            </>
          ) : (
            <div className="inquiry-body">
              <h3>Let&apos;s build it.</h3>
              <p className="inquiry-summary">
                Your project brief is ready. Open an email draft to send it
                directly to the BSi Innovation team.
              </p>
              <a className="mail-link" href={href}>
                Open email draft
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
