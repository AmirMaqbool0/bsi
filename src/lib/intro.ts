'use client';

/**
 * Tiny signal shared between the loader and the hero: the hero title sequence waits
 * for the loader to hand off. Client-side navigations skip the loader entirely.
 */
const EVENT = 'bsi:intro-ready';
let ready = false;

export function markIntroReady() {
  if (ready) return;
  ready = true;
  window.dispatchEvent(new Event(EVENT));
}

export function onIntroReady(cb: () => void): () => void {
  if (ready) {
    cb();
    return () => {};
  }
  window.addEventListener(EVENT, cb, { once: true });
  return () => window.removeEventListener(EVENT, cb);
}
