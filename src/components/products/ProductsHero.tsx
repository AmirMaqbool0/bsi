'use client';

import { productsHeroCopy } from '@/content/copy/products';
import { useContent } from '@/components/common/ContentProvider';
import { gsap, motion, mq, SplitText } from '@/lib/gsap';
import { onIntroReady } from '@/lib/intro';
import { useGsap } from '@/hooks/useGsap';
import { productsHero as productsHeroDefault } from '@/content/products';
import { ProductsHeroVisual } from '@/components/visuals/ProductDemos';
import { MagneticButton } from '@/components/ui/MagneticButton';

/**
 * PRODUCTS · 01 — Hero. Same title language as the other pages; the visual shows the three
 * product experiences (voice, WhatsApp, support) joined into one AI layer.
 */
export function ProductsHero() {
  const productsHero = useContent('products.productsHero', productsHeroDefault);
  const copy = useContent('copy.products.productsHero', productsHeroCopy);
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const split = SplitText.create(q('.pd-hero__title')[0], {
        type: 'lines,words,chars',
        mask: 'lines',
        aria: 'auto',
        linesClass: 'pd-hero__line',
        wordsClass: 'word',
        charsClass: 'char',
      });
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: motion.ease.out },
      });
      tl.fromTo(
        q('.pd-hero__bg'),
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 1.2 },
        0
      )
        .fromTo(
          q('.pd-hero__eyebrow'),
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          0.15
        )
        .from(
          split.chars,
          { yPercent: 115, duration: 1.1, stagger: 0.016 },
          0.25
        )
        .fromTo(
          q('.pd-hero__copy'),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.9 },
          0.75
        )
        .fromTo(
          q('.pd-hero__ctas > *'),
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 },
          0.9
        )
        .call(() => root.classList.add('is-ready'), [], 0.5);
      const off = onIntroReady(() => tl.play());
      return () => {
        off();
        split.revert();
        root.classList.remove('is-ready');
      };
    });
    mm.add(mq.reduced, () => {
      root.classList.add('is-ready');
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="pd-hero" aria-labelledby="products-title">
      <div className="pd-hero__bg" aria-hidden="true">
        <div className="pd-hero__glow" />
        <div className="pd-hero__grid" />
      </div>
      <div className="pd-hero__inner container">
        <div className="pd-hero__content">
          <p className="pd-hero__eyebrow eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            <span>{productsHero.eyebrow}</span>
          </p>
          <h1 id="products-title" className="sr-only">
            {productsHero.heading}
          </h1>
          <p className="pd-hero__title">
            {productsHero.displayLine[0]} <br />
            {productsHero.displayLine[1]} <br />
            <span className="text-silver">{productsHero.displayLine[2]}</span>
          </p>
          <p className="pd-hero__copy">{productsHero.copy}</p>
          <div className="pd-hero__ctas">
            <MagneticButton href="#products">{copy.button}</MagneticButton>
            <MagneticButton href="/start-project" variant="ghost">
              {copy.button2}
            </MagneticButton>
          </div>
        </div>
        <div className="pd-hero__visual">
          <ProductsHeroVisual />
        </div>
      </div>
    </section>
  );
}
