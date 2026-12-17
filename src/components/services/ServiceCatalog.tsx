'use client';

import { useContent } from '@/components/common/ContentProvider';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ScrollTrigger } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { useLenis } from '@/components/layout/SmoothScroll';
import { serviceDetails as serviceDetailsDefault } from '@/content/servicesPage';
import { ServiceChapter } from './ServiceChapter';

/**
 * SERVICES · 03–04 — Sticky service index + eight service chapters.
 * The index sticks under the navbar for the length of the catalogue, highlights the chapter
 * in view, shows overall progress and jumps straight to any service. Chapters scroll
 * normally — nothing is pinned for long stretches.
 */
export function ServiceCatalog() {
  const serviceDetails = useContent(
    'servicesPage.serviceDetails',
    serviceDetailsDefault
  );
  const [current, setCurrent] = useState(0);
  const lenis = useLenis();
  const listRef = useRef<HTMLOListElement>(null);

  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const chapters = Array.from(
      root.querySelectorAll<HTMLElement>('.sv2-chapter')
    );
    chapters.forEach((ch, i) => {
      ScrollTrigger.create({
        trigger: ch,
        start: 'top 45%',
        end: 'bottom 45%',
        onToggle: (self) => {
          if (self.isActive) setCurrent(i);
        },
      });
    });
    ScrollTrigger.create({
      trigger: root.querySelector('.sv2-catalog__chapters'),
      start: 'top 45%',
      end: 'bottom 55%',
      onUpdate: (self) =>
        root.style.setProperty('--cat-p', self.progress.toFixed(3)),
    });
  });

  // Keep the active item visible inside the horizontally-scrolling bar (phones/tablets).
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-i="${current}"]`);
    if (!list || !item || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({
      left: item.offsetLeft - list.clientWidth / 2 + item.clientWidth / 2,
      behavior: 'smooth',
    });
  }, [current]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const bar = document.querySelector<HTMLElement>('.sv2-index');
    const nav =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
      ) || 76;
    // the scrolled navbar is 14px shorter than --nav-h
    const offset = -(nav - 14 + (bar?.offsetHeight ?? 0) - 1);
    if (lenis) lenis.scrollTo(target, { offset, duration: 1.2 });
    else
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY + offset,
      });
    history.replaceState(null, '', `#${id}`);
    target.focus({ preventScroll: true });
  };

  return (
    <section
      ref={ref}
      id="capabilities"
      className="sv2-catalog"
      aria-label="Our services"
    >
      <nav className="sv2-index" aria-label="Service index">
        <div className="sv2-index__inner container">
          <span className="sv2-index__label" aria-hidden="true">
            <b>{String(current + 1).padStart(2, '0')}</b> / 08
          </span>
          <ol ref={listRef} className="sv2-index__list">
            {serviceDetails.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  data-i={i}
                  className={i === current ? 'is-active' : ''}
                  aria-current={i === current ? 'true' : undefined}
                  onClick={(e) => go(e, s.id)}
                >
                  <span aria-hidden="true">{s.number}</span>
                  {s.short}
                </a>
              </li>
            ))}
          </ol>
        </div>
        <span className="sv2-index__progress" aria-hidden="true" />
      </nav>
      <div className="sv2-catalog__chapters">
        {serviceDetails.map((s, i) => (
          <ServiceChapter key={s.id} service={s} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
