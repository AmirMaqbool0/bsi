'use client';

import { peopleSectionCopy } from '@/content/copy/about';
import { useContent } from '@/components/common/ContentProvider';
import Image from 'next/image';
import {
  Code2,
  Compass,
  Megaphone,
  PenTool,
  Puzzle,
  Sparkles,
} from 'lucide-react';
import {
  culture as cultureDefault,
  disciplines as disciplinesDefault,
  team as teamDefault,
} from '@/content/about';
import { useReveal } from '@/hooks/useMotionHooks';
import { Eyebrow, RevealText } from '@/components/ui/Typography';

/**
 * ABOUT · 13 — People behind the systems.
 * No team data is invented. When real members are added to `team` in content/about.ts the
 * editorial portrait gallery renders automatically; until then the section presents the
 * team philosophy, disciplines and culture.
 */
const disciplineIcons = [PenTool, Code2, Compass, Sparkles, Megaphone, Puzzle];

export function PeopleSection() {
  const copy = useContent('copy.about.peopleSection', peopleSectionCopy);
  const team = useContent('about.team', teamDefault);
  const disciplines = useContent('about.disciplines', disciplinesDefault);
  const culture = useContent('about.culture', cultureDefault);
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="ab-people" aria-labelledby="ab-people-title">
      <div className="container">
        <Eyebrow index="11">{copy.smallLabel}</Eyebrow>
        <RevealText id="ab-people-title" className="ab-people__title">
          {copy.heading}{' '}
          <span className="text-silver">{copy.headingAccent}</span>
        </RevealText>
        <p className="ab-people__lede" data-reveal>
          {copy.text}
        </p>

        {team.length > 0 ? (
          <ul className="ab-team" aria-label="Team">
            {team.map((m) => (
              <li
                key={m.name}
                className="ab-team__member"
                tabIndex={0}
                data-cursor="media"
              >
                <div className="ab-team__photo">
                  <Image
                    src={m.photo}
                    alt={`${m.name}, ${m.role}`}
                    fill
                    sizes="(max-width: 679px) 90vw, 30vw"
                  />
                </div>
                <div className="ab-team__info">
                  <b>{m.name}</b>
                  <span>{m.role}</span>
                  <small>{m.specialty}</small>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <ul
            className="ab-people__disciplines"
            aria-label="Disciplines in the team"
          >
            {disciplines.map((d, i) => (
              <li
                key={d}
                data-reveal
                data-reveal-delay={String((i % 3) * 0.06)}
              >
                <span className="ab-people__num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="ab-people__icon" aria-hidden="true">
                  {(() => {
                    const Icon = disciplineIcons[i % disciplineIcons.length];
                    return <Icon size={20} strokeWidth={1.6} />;
                  })()}
                </span>
                {d}
              </li>
            ))}
          </ul>
        )}

        <div className="ab-culture">
          <div className="ab-culture__marquee" aria-hidden="true">
            <div className="ab-culture__track">
              {[...culture.traits, ...culture.traits].map((t, i) => (
                <span key={`${t}-${i}`}>
                  {t}
                  <i />
                </span>
              ))}
            </div>
          </div>
          <div className="ab-culture__marquee is-reverse" aria-hidden="true">
            <div className="ab-culture__track">
              {[...culture.quotes, ...culture.quotes, ...culture.quotes].map(
                (t, i) => (
                  <span key={`${t}-${i}`}>
                    {t}
                    <i />
                  </span>
                )
              )}
            </div>
          </div>
          <ul className="sr-only">
            {culture.traits.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="ab-culture__quotes">
            {culture.quotes.map((q, i) => (
              <p key={q} data-reveal data-reveal-delay={String(i * 0.1)}>
                <span aria-hidden="true">“</span>
                {q}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
