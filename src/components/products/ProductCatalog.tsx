'use client';

import { productCatalogCopy } from '@/content/copy/products';
import { useContent } from '@/components/common/ContentProvider';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ScrollTrigger } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import { useLenis } from '@/components/layout/SmoothScroll';
import {
  positioning as positioningDefault,
  products as productsDefault,
} from '@/content/products';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { ProductShowcase } from './ProductShowcase';
import { CustomAI } from './CustomAI';
import { IndustryExplorer } from './IndustryExplorer';

/**
 * PRODUCTS · 02–07 — positioning, sticky product index, the three product showcases, the
 * custom-AI offer and the industry explorer. The index reuses the Services page index
 * styling (sv2-index) so the two pages behave identically; nothing is pinned.
 */
export function ProductCatalog() {
  const copy = useContent('copy.products.productCatalog', productCatalogCopy);
  const positioning = useContent('products.positioning', positioningDefault);
  const products = useContent('products.products', productsDefault);
  const NAV = [
    ...products.map((p) => ({ id: p.id as string, label: p.nav })),
    { id: 'custom-ai', label: copy.indexCustom },
    { id: 'industries', label: copy.indexIndustries },
  ];
  const [current, setCurrent] = useState(0);
  const lenis = useLenis();
  const listRef = useRef<HTMLOListElement>(null);

  const ref = useGsap<HTMLElement>((_ctx, root) => {
    NAV.forEach((n, i) => {
      const el = root.querySelector<HTMLElement>(`#${n.id}`);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onToggle: (self) => {
          if (self.isActive) setCurrent(i);
        },
      });
    });
    ScrollTrigger.create({
      trigger: root.querySelector('.pd-catalog__chapters'),
      start: 'top 45%',
      end: 'bottom 55%',
      onUpdate: (self) =>
        root.style.setProperty('--cat-p', self.progress.toFixed(3)),
    });
  });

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
    const bar = document.querySelector<HTMLElement>('.pd-catalog .sv2-index');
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
      id="products"
      className="pd-catalog"
      aria-label="AI products"
    >
      <div className="pd-pos container">
        <Eyebrow index="01">{copy.smallLabel}</Eyebrow>
        <RevealText id="pd-pos-title" className="pd-pos__title">
          {positioning.title[0]}{' '}
          <span className="text-silver">{positioning.title[1]}</span>
        </RevealText>
        <p className="pd-pos__copy">{positioning.copy}</p>
      </div>

      <nav className="sv2-index" aria-label="Product index">
        <div className="sv2-index__inner container">
          <span className="sv2-index__label" aria-hidden="true">
            <b>{String(current + 1).padStart(2, '0')}</b> /{' '}
            {String(NAV.length).padStart(2, '0')}
          </span>
          <ol ref={listRef} className="sv2-index__list">
            {NAV.map((n, i) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  data-i={i}
                  className={i === current ? 'is-active' : ''}
                  aria-current={i === current ? 'true' : undefined}
                  onClick={(e) => go(e, n.id)}
                >
                  <span aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {n.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
        <span className="sv2-index__progress" aria-hidden="true" />
      </nav>

      <div className="pd-catalog__chapters">
        {products.map((p) => (
          <ProductShowcase key={p.id} product={p} />
        ))}
        <CustomAI />
        <IndustryExplorer />
      </div>
    </section>
  );
}
