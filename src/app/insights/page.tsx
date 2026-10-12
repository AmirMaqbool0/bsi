import type { Metadata } from 'next';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { startProjectHref } from '@/content/inquiry';

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Perspectives from BSi Innovation on AI, digital products, design and growth.',
  alternates: { canonical: '/insights' },
};

// Upcoming topics — replace with real articles (or a CMS feed) when published.
const topics = [
  {
    tag: 'AI',
    title: 'Where AI agents create real ROI — and where they don’t',
  },
  {
    tag: 'Engineering',
    title: 'Choosing a web stack you won’t have to rebuild in two years',
  },
  { tag: 'Growth', title: 'SEO is architecture, not an afterthought' },
  { tag: 'Design', title: 'Why premium design is a conversion strategy' },
];

export default function InsightsPage() {
  return (
    <div className="page">
      <header className="page__hero container">
        <p className="eyebrow">
          <span className="eyebrow__index">I</span>
          <span>Insights</span>
        </p>
        <h1 className="page__title">
          Thinking, <span className="text-silver">in public.</span>
        </h1>
        <p className="page__lede">
          Field notes on AI, product, design and growth. Our first articles are
          being written now.
        </p>
      </header>
      <div className="insights container">
        <ul className="insights__list">
          {topics.map((t) => (
            <li key={t.title} className="insights__item">
              <span className="insights__tag">{t.tag}</span>
              <h2>{t.title}</h2>
              <span className="insights__soon">Coming soon</span>
            </li>
          ))}
        </ul>
        <div className="page__cta">
          <MagneticButton href={startProjectHref({ from: 'insights' })}>
            Talk to our team
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
