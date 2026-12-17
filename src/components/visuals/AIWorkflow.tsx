'use client';

import { useContent } from '@/components/common/ContentProvider';
import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Database,
  Mail,
  MessageCircle,
  BarChart3,
  Sparkles,
  User,
} from 'lucide-react';
import {
  aiUseCases as aiUseCasesDefault,
  aiSystems,
} from '@/content/solutions';

const systemIcon: Record<(typeof aiSystems)[number], React.ReactNode> = {
  CRM: <Database size={16} />,
  WhatsApp: <MessageCircle size={16} />,
  Email: <Mail size={16} />,
  Calendar: <Calendar size={16} />,
  Analytics: <BarChart3 size={16} />,
};

const CYCLE_MS = 8000;

/**
 * Agent interaction stage: message → reasoning layer → business systems.
 * Auto-cycles through use cases while on screen; pauses on hover / focus; fully keyboard operable.
 */
export function AIWorkflow() {
  const aiUseCases = useContent('solutions.aiUseCases', aiUseCasesDefault);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const uc = aiUseCases[index];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (
      paused ||
      !visible ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const id = window.setTimeout(
      () => setIndex((i) => (i + 1) % aiUseCases.length),
      CYCLE_MS
    );
    return () => window.clearTimeout(id);
  }, [index, paused, visible]);

  return (
    <div
      ref={root}
      className={`aiw ${visible ? 'is-visible' : ''}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="aiw__tabs" role="tablist" aria-label="AI use cases">
        {aiUseCases.map((u, i) => (
          <button
            key={u.id}
            role="tab"
            id={`ai-tab-${u.id}`}
            aria-selected={i === index}
            aria-controls="ai-panel"
            tabIndex={i === index ? 0 : -1}
            className={`aiw__tab ${i === index ? 'is-active' : ''}`}
            onClick={() => setIndex(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                e.preventDefault();
                const n = (i + 1) % aiUseCases.length;
                setIndex(n);
                document.getElementById(`ai-tab-${aiUseCases[n].id}`)?.focus();
              }
              if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                e.preventDefault();
                const n = (i - 1 + aiUseCases.length) % aiUseCases.length;
                setIndex(n);
                document.getElementById(`ai-tab-${aiUseCases[n].id}`)?.focus();
              }
            }}
            data-cursor="link"
          >
            <span className="aiw__tab-num">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="aiw__tab-title">{u.title}</span>
            <span className="aiw__tab-bar" aria-hidden="true">
              {i === index && (
                <span
                  key={`${index}-${paused}`}
                  className={paused || !visible ? 'is-paused' : ''}
                />
              )}
            </span>
          </button>
        ))}
      </div>

      <div
        className="aiw__stage"
        id="ai-panel"
        role="tabpanel"
        aria-labelledby={`ai-tab-${uc.id}`}
      >
        <div className="aiw__chat" key={uc.id}>
          <div className="aiw__chat-head">
            <span className="aiw__orb" aria-hidden="true" />
            <div>
              <b>{uc.title}</b>
              <small>{uc.channel}</small>
            </div>
            <span className="aiw__live">
              <i aria-hidden="true" /> Live
            </span>
          </div>
          <div className="aiw__msgs">
            <div className="aiw__msg aiw__msg--user">
              <span className="aiw__avatar" aria-hidden="true">
                <User size={13} />
              </span>
              <p>{uc.user}</p>
            </div>
            <div className="aiw__reason" aria-label="Agent reasoning">
              <p className="aiw__reason-title">
                <Sparkles size={12} aria-hidden="true" /> Reasoning layer
              </p>
              <ol>
                {uc.steps.map((s, i) => (
                  <li key={s} style={{ '--i': i } as React.CSSProperties}>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <div className="aiw__typing" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="aiw__msg aiw__msg--ai">
              <span
                className="aiw__avatar aiw__avatar--ai"
                aria-hidden="true"
              />
              <p>{uc.reply}</p>
            </div>
          </div>
        </div>

        <svg
          className="aiw__wires"
          viewBox="0 0 100 500"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {aiSystems.map((s, i) => {
            const y = 50 + i * 100;
            const on = uc.systems.includes(s);
            return (
              <g key={s} className={on ? 'is-on' : ''}>
                <path
                  d={`M0 250 C 50 250, 50 ${y}, 100 ${y}`}
                  className="aiw__wire"
                />
                <path
                  d={`M0 250 C 50 250, 50 ${y}, 100 ${y}`}
                  className="aiw__flow"
                  key={`${uc.id}-${s}`}
                />
              </g>
            );
          })}
        </svg>

        <ul className="aiw__systems" aria-label="Connected systems">
          {aiSystems.map((s) => {
            const on = uc.systems.includes(s);
            return (
              <li
                key={`${uc.id}-${s}`}
                className={`aiw__system ${on ? 'is-on' : ''}`}
              >
                <span className="aiw__system-icon" aria-hidden="true">
                  {systemIcon[s]}
                </span>
                <span>{s}</span>
                <span className="aiw__system-state">
                  {on ? 'Synced' : 'Idle'}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
