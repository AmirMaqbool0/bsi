'use client';

import { useEffect, type RefObject } from 'react';
import { gsap, motion, mq, ScrollTrigger, SplitText } from '@/lib/gsap';
import { useGsap } from './useGsap';

/**
 * Fades + lifts every `[data-reveal]` descendant as it enters the viewport.
 * Optional `data-reveal-delay` (seconds) per element.
 *
 * The hidden start state is one batched class write (`.reveal-pending`, base.css) instead of
 * a gsap.from() per element — per-element tweens read computed style right after the previous
 * element's write, forcing a style recalc for every item. Tweens are created only on enter.
 */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  return useGsap<T>((_ctx, root) => {
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]', root);
      items.forEach((el) => el.classList.add('reveal-pending'));
      items.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () =>
            gsap.to(el, {
              y: 0,
              autoAlpha: 1,
              duration: motion.duration.reveal,
              ease: motion.ease.out,
              delay: Number(el.dataset.revealDelay ?? 0),
              onComplete: () => {
                el.classList.remove('reveal-pending');
                gsap.set(el, { clearProps: 'transform,opacity,visibility' });
              },
            }),
        });
      });
      return () =>
        items.forEach((el) => {
          el.classList.remove('reveal-pending');
          gsap.set(el, { clearProps: 'transform,opacity,visibility' });
        });
    });
    return () => mm.revert();
  });
}

type SplitMode = 'chars' | 'words' | 'lines';

/**
 * Masked split-text reveal for headings. Uses GSAP SplitText with accessible output
 * (aria-label on the parent, split nodes aria-hidden).
 */
export function useSplitText<T extends HTMLElement = HTMLElement>(
  mode: SplitMode = 'words',
  {
    scroll = true,
    delay = 0,
    start = 'top 85%',
  }: { scroll?: boolean; delay?: number; start?: string } = {}
) {
  return useGsap<T>(
    (_ctx, el) => {
      const mm = gsap.matchMedia();
      mm.add(mq.motion, () => {
        let split: SplitText | null = null;
        const run = () => {
          split = SplitText.create(el, {
            type: mode === 'chars' ? 'words,chars' : mode,
            mask: mode === 'chars' ? 'words' : mode,
            aria: 'auto',
            wordsClass: 'word',
            charsClass: 'char',
            linesClass: 'line',
          });
          const targets = split[mode];
          gsap.from(targets, {
            yPercent: 110,
            duration: motion.duration.reveal,
            ease: motion.ease.out,
            stagger:
              mode === 'chars' ? motion.stagger.chars : motion.stagger.words,
            delay,
            scrollTrigger: scroll
              ? { trigger: el, start, once: true }
              : undefined,
          });
        };
        // Split lazily: only once the heading is within ~1.5 viewports, so headings are not all
        // measured in one long task after fonts load (each split forces layout). Waiting for
        // fonts keeps line/word measurement correct.
        let io: IntersectionObserver | null = null;
        const arm = () => {
          if (!scroll) return run();
          io = new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) {
                io?.disconnect();
                run();
              }
            },
            { rootMargin: '0px 0px 50% 0px' }
          );
          io.observe(el);
        };
        if (document.fonts?.status === 'loaded') arm();
        else document.fonts?.ready.then(arm);
        return () => {
          io?.disconnect();
          split?.revert();
        };
      });
      return () => mm.revert();
    },
    [mode, scroll, delay, start]
  );
}

/** Subtle magnetic pull toward the cursor. Inner `[data-magnetic-inner]` moves further for depth. */
export function useMagnetic(
  ref: RefObject<HTMLElement | null>,
  strength = 0.28
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      !window.matchMedia(
        '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
      ).matches
    )
      return;
    const inner = el.querySelector<HTMLElement>('[data-magnetic-inner]');
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
    const ixTo = inner
      ? gsap.quickTo(inner, 'x', { duration: 0.6, ease: 'power3.out' })
      : null;
    const iyTo = inner
      ? gsap.quickTo(inner, 'y', { duration: 0.6, ease: 'power3.out' })
      : null;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * strength);
      yTo(dy * strength);
      ixTo?.(dx * strength * 0.5);
      iyTo?.(dy * strength * 0.5);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
      ixTo?.(0);
      iyTo?.(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      gsap.killTweensOf([el, inner].filter(Boolean));
    };
  }, [ref, strength]);
}

/** Scroll-linked parallax for `[data-parallax="0.2"]` descendants (value = yPercent factor). */
export function useParallax<T extends HTMLElement = HTMLElement>() {
  return useGsap<T>((_ctx, root) => {
    const mm = gsap.matchMedia();
    mm.add(mq.desktop, () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]', root).forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0.15);
        gsap.fromTo(
          el,
          { yPercent: -speed * 50 },
          {
            yPercent: speed * 50,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    });
    return () => mm.revert();
  });
}

export const refreshScroll = () => ScrollTrigger.refresh();
