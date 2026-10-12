'use client';

import { useEffect, useRef, useState } from 'react';
import { services } from '@/content/services';
import { gsap, mq, ScrollTrigger } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { useReveal } from '@/hooks/useMotionHooks';
import { useLenis } from '@/components/layout/SmoothScroll';
import { ServiceVisual } from '@/components/visuals/ServiceVisual';
import { SectionHeading } from '@/components/ui/Typography';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { serviceFromChapter, startProjectHref } from '@/content/inquiry';

/**
 * ACT 02 — THE SYSTEM.
 * Desktop: a pinned stage. Scroll drives the active service; the frame morphs, the number
 * updates, the progress line travels and the accent tint shifts.
 * Mobile / reduced motion: a vertical story where every service carries its own visual.
 */
export function Services() {
  const [active, setActive] = useState(0);
  const lenis = useLenis();
  const stRef = useRef<ScrollTrigger | null>(null);
  const introRef = useReveal<HTMLDivElement>();
  const count = services.length;

  const stageRef = useGsap<HTMLDivElement>((_ctx, root) => {
    const mm = gsap.matchMedia();
    mm.add(mq.desktop, () => {
      const bar = root.querySelector<HTMLElement>('.svc__progress-fill');
      let current = 0;
      stRef.current = ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: () => `+=${window.innerHeight * (count - 1) * 0.85}`,
        pin: true,
        anticipatePin: 1,
        snap: {
          snapTo: 1 / (count - 1),
          duration: { min: 0.25, max: 0.6 },
          delay: 0.12,
          ease: 'power2.inOut',
        },
        onUpdate: (self) => {
          if (bar) bar.style.transform = `scaleY(${self.progress})`;
          const idx = Math.round(self.progress * (count - 1));
          if (idx !== current) {
            current = idx;
            setActive(idx);
          }
        },
      });
      return () => {
        stRef.current = null;
        setActive(0);
      };
    });
    return () => mm.revert();
  });

  const goTo = (i: number) => {
    const st = stRef.current;
    if (!st) return setActive(i);
    const y = st.start + ((st.end - st.start) * i) / (count - 1);
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  // Mobile: each scene assembles when it scrolls into view.
  const mobileRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const items = mobileRef.current?.querySelectorAll('.svc-mobile__item');
    if (!items?.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add('in-view')
        ),
      { threshold: 0.25 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const svc = services[active];

  return (
    <section
      className="services"
      id="services"
      aria-labelledby="services-title"
    >
      <div ref={introRef} className="services__intro container">
        <SectionHeading
          index="003"
          eyebrow="What we build"
          id="services-title"
          title={
            <>
              Eight disciplines.{' '}
              <span className="text-silver">One connected system.</span>
            </>
          }
          intro="Strategy, design, engineering, intelligence and growth — delivered by one team, so every layer of your digital presence works together."
        />
      </div>

      {/* Desktop pinned stage */}
      <div
        ref={stageRef}
        className="svc"
        style={{ '--svc-hue': active } as React.CSSProperties}
      >
        <div className="svc__inner container">
          <div className="svc__copy">
            <div className="svc__counter" aria-hidden="true">
              <span className="svc__num">
                <span key={svc.number} className="svc__num-roll">
                  {svc.number}
                </span>
              </span>
              <span className="svc__total">
                / {String(count).padStart(2, '0')}
              </span>
            </div>

            <div className="svc__panels" aria-live="polite">
              {services.map((s, i) => (
                <article
                  key={s.id}
                  className={`svc__panel ${i === active ? 'is-active' : ''}`}
                  aria-hidden={i !== active}
                >
                  <p className="svc__kicker">{s.kicker}</p>
                  <h3 className="svc__title">{s.title}</h3>
                  <p className="svc__desc">{s.description}</p>
                  <ul className="svc__outcomes">
                    {s.outcomes.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                  <ArrowLink
                    href={startProjectHref({
                      service: serviceFromChapter[s.id],
                      from: `home-service-${s.id}`,
                    })}
                  >
                    Discuss {s.title.split(' ')[0]}
                  </ArrowLink>
                </article>
              ))}
            </div>

            <nav className="svc__nav" aria-label="Services">
              <span className="svc__progress" aria-hidden="true">
                <span className="svc__progress-fill" />
              </span>
              {services.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`svc__nav-item ${i === active ? 'is-active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-current={i === active}
                  data-cursor="link"
                >
                  <span>{s.number}</span>
                  {s.title}
                </button>
              ))}
            </nav>
          </div>

          <div className="svc__visual">
            <ServiceVisual active={svc.id} />
            <ul className="svc__caps" aria-label={`${svc.title} capabilities`}>
              {svc.capabilities.map((c) => (
                <li key={`${svc.id}-${c}`}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile vertical story */}
      <div ref={mobileRef} className="svc-mobile container">
        {services.map((s) => (
          <article key={s.id} className="svc-mobile__item">
            <div className="svc-mobile__visual">
              <ServiceVisual active={s.id} only />
            </div>
            <p className="svc__kicker">
              {s.number} — {s.kicker}
            </p>
            <h3 className="svc__title">{s.title}</h3>
            <p className="svc__desc">{s.description}</p>
            <ul className="svc__outcomes">
              {s.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
