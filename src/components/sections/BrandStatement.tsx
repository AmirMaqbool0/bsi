'use client';

import { brandStatementCopy } from '@/content/copy/home';
import { useContent } from '@/components/common/ContentProvider';
import { brandStatement } from '@/content/home';
import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';

/**
 * Pinned motion graphic: a single word slot morphs IDEAS → PRODUCTS → SYSTEMS → GROWTH,
 * then the positioning statement lights up word by word.
 */
export function BrandStatement() {
  const { words, statement } = useContent(
    'home.brandStatement',
    brandStatement
  );
  const copy = useContent('copy.home.brandStatement', brandStatementCopy);
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add(mq.desktop, () => {
      const items = q('.statement__word');
      const ticks = q('.statement__tick');
      // Scroll picks exactly ONE active word; CSS transitions it in. There is no
      // scrubbed in-between state, so a word is always fully readable.
      const WORD_PHASE = 3; // timeline units spent on the word morph
      let current = -1;
      const setWord = (idx: number) => {
        if (idx === current) return;
        current = idx;
        items.forEach((el, i) => {
          el.classList.toggle('is-active', i === idx);
          el.classList.toggle('is-past', i < idx);
        });
        ticks.forEach((el, i) => el.classList.toggle('is-on', i <= idx));
      };
      setWord(0);
      root.classList.add('is-morphing');

      const tl = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: '+=260%',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const t = self.progress * tl.duration();
            setWord(
              Math.min(
                words.length - 1,
                Math.floor((t / WORD_PHASE) * words.length)
              )
            );
          },
        },
      });
      tl.to({}, { duration: WORD_PHASE });
      const fin = tl.duration();
      tl.to(
        q('.statement__morph'),
        { yPercent: -30, autoAlpha: 0.12, scale: 0.92, duration: 1 },
        fin
      )
        .fromTo(
          q('.statement__line'),
          { autoAlpha: 0, y: 60 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          fin
        )
        .to(
          q('.statement__line span'),
          { opacity: 1, stagger: 0.12, duration: 0.4, ease: 'none' },
          fin + 0.4
        )
        .to({}, { duration: 0.4 });

      return () => {
        root.classList.remove('is-morphing');
        items.forEach((el) => el.classList.remove('is-active', 'is-past'));
        ticks.forEach((el) => el.classList.remove('is-on'));
      };
    });

    mm.add(mq.mobile, () => {
      q('.statement__word').forEach((el) => {
        gsap.from(el, {
          yPercent: 60,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });
      gsap.to(q('.statement__line span'), {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: {
          trigger: q('.statement__line')[0],
          start: 'top 80%',
          end: 'bottom 50%',
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  });

  return (
    <section ref={ref} className="statement" aria-label="What we build">
      <div className="statement__inner container">
        <p className="eyebrow">
          <span className="eyebrow__index">002</span>
          <span>{copy.smallLabel}</span>
        </p>
        <div className="statement__morph">
          <span className="statement__from">{copy.text}</span>
          <div className="statement__slot">
            {words.map((w, i) => (
              <span
                key={w}
                className={`statement__word ${i === words.length - 1 ? 'text-gradient' : ''}`}
                aria-hidden="true"
              >
                {w}.
              </span>
            ))}
            {/* aria-label is ignored on a plain div, so give screen readers the words as text
                (kept last: the CSS styles .statement__word:first-child) */}
            <span className="sr-only">{words.join(', ')}</span>
          </div>
          <div className="statement__progress" aria-hidden="true">
            {words.map((w) => (
              <span key={w} className="statement__tick" />
            ))}
          </div>
        </div>
        <p className="statement__line">
          {statement.split(' ').map((w, i) => (
            <span
              key={i}
              className={/momentum|digital/.test(w) ? 'is-accent' : ''}
            >
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
