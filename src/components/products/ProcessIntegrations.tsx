'use client';

import { gsap, mq } from '@/lib/gsap';
import { useGsap } from '@/hooks/useGsap';
import {
  integrationCategories,
  integrationFlow,
  processSteps,
} from '@/content/products';
import { Eyebrow, RevealText } from '@/components/ui/Typography';
import { IntegrationHub } from '@/components/visuals/ProductDemos';

/**
 * PRODUCTS · 09–10 — How custom agents are built (a line that fills with scroll; readable
 * without animation) and how they connect to existing business systems.
 */
export function ProcessIntegrations() {
  const ref = useGsap<HTMLElement>((_ctx, root) => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add(mq.motion, () => {
      const steps = q('.sv2-steps li') as HTMLElement[];
      gsap.fromTo(
        root,
        { '--line-p': 0 },
        {
          '--line-p': 1,
          ease: 'none',
          scrollTrigger: {
            trigger: q('.sv2-steps')[0],
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: true,
            onUpdate: (self) =>
              steps.forEach((el, i) =>
                el.classList.toggle(
                  'is-on',
                  self.progress >= i / steps.length - 0.001
                )
              ),
          },
        }
      );
      const hub = q('.pdx-hub')[0];
      const st = gsap.timeline({
        scrollTrigger: { trigger: hub, start: 'top 75%', once: true },
      });
      st.call(() => hub?.classList.add('is-in'));
      return () => {
        steps.forEach((el) => el.classList.remove('is-on'));
        hub?.classList.remove('is-in');
      };
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="pd-how" aria-labelledby="pd-how-title">
      <div className="container">
        <Eyebrow index="05">How custom agents are built</Eyebrow>
        <RevealText id="pd-how-title" className="pd-how__title">
          From business problems{' '}
          <span className="text-silver">to working as an AI agent.</span>
        </RevealText>
        <p className="pd-how__lede">
          Every AI agent is shaped by its workflow, data and integrations, so
          the build plan and timeline are different for each project.
        </p>
        <ol className="sv2-steps pd-process">
          {processSteps.map((s) => (
            <li key={s.number}>
              <span className="sv2-steps__dot" aria-hidden="true" />
              <span className="sv2-steps__num">{s.number}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="pd-int" aria-labelledby="pd-int-title">
          <div className="pd-int__copy">
            <Eyebrow index="06">Integrations</Eyebrow>
            <h2 id="pd-int-title" className="pd-int__title">
              Useful AI connects to the tools{' '}
              <span className="text-silver">you already use.</span>
            </h2>
            <p>
              AI agents become truly useful when they can read and update the
              tools behind your work, like messaging apps, calendars, your CRM,
              booking and in-house software.
            </p>
            <p className="pd-note">
              What we can connect depends on your current tools, their APIs,
              access rights and project needs. This doesn&rsquo;t mean
              we&rsquo;re a partner of any tool.
            </p>
          </div>
          <IntegrationHub
            categories={integrationCategories}
            flow={integrationFlow}
          />
        </div>
      </div>
    </section>
  );
}
