'use client';

import { useState } from 'react';
import { builder, customAiHref } from '@/content/products';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ChoiceGroup } from '@/components/inquiry/InquiryControls';

const labels = (ids: string[], list: { id: string; label: string }[]) =>
  ids.map((id) => list.find((o) => o.id === id)?.label ?? id);

/**
 * PRODUCTS · 08 — "If your team repeats it…" An optional discovery tool (never a gate):
 * three quick choices produce a plain-language summary and a link into the inquiry.
 * Reuses the inquiry's accessible choice chips (native checkboxes/radios).
 */
export function AgentBuilder() {
  const ref = useReveal<HTMLElement>();
  const [goals, setGoals] = useState<string[]>([]);
  const [channel, setChannel] = useState('');
  const [systems, setSystems] = useState<string[]>([]);

  const goalLabels = labels(goals, builder.goals);
  const channelLabel = labels(channel ? [channel] : [], builder.channels)[0];
  const systemLabels = labels(systems, builder.systems);
  const start = goals.map((g) => builder.startingPoint[g]).find(Boolean);
  const ready = goals.length > 0;
  // Selections travel as a short, validated source id (the inquiry accepts [a-z0-9-], 60 chars).
  const source = `builder${goals
    .slice(0, 3)
    .map((g) => `-${g}`)
    .join('')}`.slice(0, 60);

  return (
    <section ref={ref} className="pd-build" aria-labelledby="pd-build-title">
      <div className="pd-build__grid container">
        <div className="pd-build__form">
          <Eyebrow index="04">Imagine your agent</Eyebrow>
          <RevealText id="pd-build-title" className="pd-build__title">
            {builder.title[0]}{' '}
            <span className="text-silver">{builder.title[1]}</span>
          </RevealText>
          <p className="pd-build__lede">{builder.copy}</p>
          <div className="pd-build__q">
            <ChoiceGroup
              name="pd-goals"
              legend="What do you want to improve?"
              options={builder.goals}
              value={goals}
              onChange={(v) => setGoals(v as string[])}
              multiple
              columns={3}
            />
            <ChoiceGroup
              name="pd-channel"
              legend="Where should the agent work?"
              hint="Channels depend on integration and configuration."
              options={builder.channels}
              value={channel}
              onChange={(v) => setChannel(v as string)}
              columns={3}
            />
            <ChoiceGroup
              name="pd-systems"
              legend="What systems do you use?"
              hint="Optional. Nothing is connected yet — this just helps us prepare."
              options={builder.systems}
              value={systems}
              onChange={(v) => setSystems(v as string[])}
              multiple
              columns={3}
            />
          </div>
        </div>

        <aside className="pd-build__summary" aria-live="polite">
          <p className="pd-block__k">Your potential solution</p>
          {ready ? (
            <div
              className="pd-build__result"
              key={goals.join() + channel + systems.join()}
            >
              <p className="pd-build__line">
                An AI agent focused on{' '}
                <b>{goalLabels.join(', ').toLowerCase()}</b>
                {channelLabel && channel !== 'unsure' ? (
                  <>
                    , working through <b>{channelLabel.toLowerCase()}</b>
                  </>
                ) : (
                  ', on the channel that suits your customers'
                )}
                {systemLabels.length > 0 && !systems.includes('unsure') ? (
                  <>
                    , connected to your <b>{systemLabels.join(', ')}</b> where
                    integration is possible
                  </>
                ) : null}
                .
              </p>
              {start ? (
                <p className="pd-build__start">
                  Possible starting point: <b>{start}</b>, configured for your
                  workflow.
                </p>
              ) : (
                <p className="pd-build__start">
                  Likely a custom-built agent designed around your process.
                </p>
              )}
            </div>
          ) : (
            <p className="pd-build__empty">
              Choose at least one area to improve and we&rsquo;ll sketch the
              kind of agent that could help.
            </p>
          )}
          <MagneticButton href={customAiHref(source)}>
            Discuss This AI Solution
          </MagneticButton>
          <p className="pd-note">
            Optional — you can skip this and go straight to the inquiry.
          </p>
        </aside>
      </div>
    </section>
  );
}
