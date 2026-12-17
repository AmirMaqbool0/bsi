'use client';

import { agentBuilderCopy } from '@/content/copy/products';
import { useContent } from '@/components/common/ContentProvider';
import { useState } from 'react';
import { builder as builderDefault } from '@/content/products';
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
  const builder = useContent('products.builder', builderDefault);
  const copy = useContent('copy.products.agentBuilder', agentBuilderCopy);
  const ref = useReveal<HTMLElement>();
  const [goals, setGoals] = useState<string[]>([]);
  const [channel, setChannel] = useState('');
  const [systems, setSystems] = useState<string[]>([]);

  const goalLabels = labels(goals, builder.goals);
  const channelLabel = labels(channel ? [channel] : [], builder.channels)[0];
  const systemLabels = labels(systems, builder.systems);
  const start = goals.map((g) => builder.startingPoint[g]).find(Boolean);
  const ready = goals.length > 0;

  return (
    <section ref={ref} className="pd-build" aria-labelledby="pd-build-title">
      <div className="pd-build__grid container">
        <div className="pd-build__form">
          <Eyebrow index="04">{copy.smallLabel}</Eyebrow>
          <RevealText id="pd-build-title" className="pd-build__title">
            {builder.title[0]}{' '}
            <span className="text-silver">{builder.title[1]}</span>
          </RevealText>
          <p className="pd-build__lede">{builder.copy}</p>
          <div className="pd-build__q">
            <ChoiceGroup
              name="pd-goals"
              legend={copy.question}
              options={builder.goals}
              value={goals}
              onChange={(v) => setGoals(v as string[])}
              multiple
              columns={3}
            />
            <ChoiceGroup
              name="pd-channel"
              legend={copy.question2}
              hint={copy.hint}
              options={builder.channels}
              value={channel}
              onChange={(v) => setChannel(v as string)}
              columns={3}
            />
            <ChoiceGroup
              name="pd-systems"
              legend={copy.question3}
              hint={copy.hint2}
              options={builder.systems}
              value={systems}
              onChange={(v) => setSystems(v as string[])}
              multiple
              columns={3}
            />
          </div>
        </div>

        <aside className="pd-build__summary" aria-live="polite">
          <p className="pd-block__k">{copy.text}</p>
          {ready ? (
            <div
              className="pd-build__result"
              key={goals.join() + channel + systems.join()}
            >
              <p className="pd-build__line">
                {copy.text2} <b>{goalLabels.join(', ').toLowerCase()}</b>
                {channelLabel && channel !== 'unsure' ? (
                  <>
                    {copy.text3} <b>{channelLabel.toLowerCase()}</b>
                  </>
                ) : (
                  ', on the channel that suits your customers'
                )}
                {systemLabels.length > 0 && !systems.includes('unsure') ? (
                  <>
                    {copy.text4} <b>{systemLabels.join(', ')}</b> {copy.text5}
                  </>
                ) : null}
                .
              </p>
              {start ? (
                <p className="pd-build__start">
                  {copy.text6} <b>{start}</b>
                  {copy.text7}
                </p>
              ) : (
                <p className="pd-build__start">{copy.text8}</p>
              )}
            </div>
          ) : (
            <p className="pd-build__empty">{copy.text9}</p>
          )}
          <MagneticButton href="/start-project">{copy.button}</MagneticButton>
          <p className="pd-note">{copy.text10}</p>
        </aside>
      </div>
    </section>
  );
}
