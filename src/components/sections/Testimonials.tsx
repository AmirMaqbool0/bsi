'use client';

import { testimonialsCopy } from '@/content/copy/home';
import { useContent } from '@/components/common/ContentProvider';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { testimonials as testimonialsDefault } from '@/content/company';
import { SectionHeading } from '@/components/ui/Typography';
import { useReveal } from '@/hooks/useMotionHooks';

/** Horizontal testimonial rail: drag / swipe / arrow keys; the card nearest centre becomes active. */
export function Testimonials() {
  const testimonials = useContent('company.testimonials', testimonialsDefault);
  const copy = useContent('copy.home.testimonials', testimonialsCopy);
  const ref = useReveal<HTMLElement>();
  const rail = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let dist = Infinity;
        Array.from(el.children).forEach((c, i) => {
          const card = c as HTMLElement;
          const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
          if (d < dist) {
            dist = d;
            best = i;
          }
        });
        setActive(best);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('scroll', onScroll);
    };
  }, []);

  const goTo = (i: number) => {
    const el = rail.current;
    const card = el?.children[
      Math.max(0, Math.min(testimonials.length - 1, i))
    ] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({
      left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
      behavior: 'smooth',
    });
  };

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !rail.current) return;
    drag.current = {
      down: true,
      x: e.clientX,
      left: rail.current.scrollLeft,
      moved: false,
    };
    rail.current.classList.add('is-dragging');
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down || !rail.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    rail.current.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    if (!drag.current.down || !rail.current) return;
    drag.current.down = false;
    rail.current.classList.remove('is-dragging');
    goTo(active);
  };

  return (
    <section
      ref={ref}
      className="testimonials"
      aria-labelledby="testimonials-title"
    >
      <div className="testimonials__head container">
        <SectionHeading
          index="012"
          eyebrow={copy.smallLabel}
          id="testimonials-title"
          title={
            <>
              {copy.heading}{' '}
              <span className="text-silver">{copy.headingAccent}</span>
            </>
          }
        />
        <div className="testimonials__controls">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous testimonial"
            data-cursor="link"
          >
            <ArrowLeft size={18} />
          </button>
          <span aria-live="polite">
            {String(active + 1).padStart(2, '0')} /{' '}
            {String(testimonials.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === testimonials.length - 1}
            aria-label="Next testimonial"
            data-cursor="link"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <ul
        ref={rail}
        className="testimonials__rail"
        data-cursor="drag"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        tabIndex={0}
        aria-label="Testimonials"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') goTo(active + 1);
          if (e.key === 'ArrowLeft') goTo(active - 1);
        }}
      >
        {testimonials.map((t, i) => (
          <li
            key={i}
            className={`quote-card ${i === active ? 'is-active' : ''} ${t.placeholder ? 'is-placeholder' : ''}`}
          >
            <figure>
              <Quote
                className="quote-card__mark"
                size={28}
                aria-hidden="true"
              />
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className="quote-card__avatar" aria-hidden="true">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <span>
                  <b>{t.name}</b>
                  {(t.role || t.company) && (
                    <small>
                      {[t.role, t.company].filter(Boolean).join(', ')}
                    </small>
                  )}
                </span>
                {t.service && (
                  <span className="quote-card__service">{t.service}</span>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
