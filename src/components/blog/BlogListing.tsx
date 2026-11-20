'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ScrollTrigger } from '@/lib/gsap';
import { formatDate, readingMinutes, type BlogPost } from '@/content/blog';
import {
  fetchPublishedPosts,
  postPath,
  thumbForCategory,
  type ManagedPost,
} from '@/lib/managedPosts';
import { BlogThumb } from './BlogThumb';

interface Card {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogPost['category'];
  published: string;
  readTime: string;
  thumb: BlogPost['thumb'];
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  featured: boolean;
  managed: boolean;
}

const fromBuiltIn = (post: BlogPost): Card => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  category: post.category,
  published: post.published,
  readTime: `${readingMinutes(post)} min read`,
  thumb: post.thumb,
  image: '',
  imageAlt: '',
  imageFit: 'cover',
  featured: false,
  managed: false,
});

const fromManaged = (post: ManagedPost): Card => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  category: post.category,
  published: post.publishedAt,
  readTime: post.readTime,
  thumb: thumbForCategory[post.category],
  image: post.image,
  imageAlt: post.imageAlt || post.title,
  imageFit: post.imageFit || 'cover',
  featured: post.featured,
  managed: true,
});

/** Admin posts may be newer than the last build, so they get a full page load, not a prefetch. */
function CardLink({
  card,
  className,
  children,
}: {
  card: Card;
  className: string;
  children: ReactNode;
}) {
  const href = postPath(card.slug);
  return card.managed ? (
    <a href={href} className={className} data-cursor="link">
      {children}
    </a>
  ) : (
    <Link href={href} className={className} data-cursor="link">
      {children}
    </Link>
  );
}

function CardArt({ card, eager = false }: { card: Card; eager?: boolean }) {
  if (!card.image) {
    return <BlogThumb thumb={card.thumb} />;
  }

  const isContain = card.imageFit === 'contain';

  return (
    <div className={`blog-cover-frame ${isContain ? 'blog-cover-frame--contain' : ''}`}>
      {isContain && (
        // Ambient background glow so contained graphics/banners look integrated
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={card.image}
          alt=""
          aria-hidden="true"
          className="blog-cover-ambient"
          decoding="async"
        />
      )}
      {/* Firebase and embedded images skip the static-export image loader */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={card.image}
        alt={card.imageAlt}
        className={`blog-cover ${isContain ? 'blog-cover--contain' : ''}`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  );
}

/**
 * The blog archive. Renders the built-in posts plus any admin posts known at build time, then
 * refreshes the admin posts from Firestore so publishing doesn't need a rebuild.
 */
export function BlogListing({
  builtIn,
  initialManaged,
}: {
  builtIn: BlogPost[];
  initialManaged: ManagedPost[];
}) {
  const [managed, setManaged] = useState(initialManaged);

  useEffect(() => {
    let active = true;
    fetchPublishedPosts()
      .then((fresh) => {
        if (active) setManaged(fresh);
      })
      .catch((error) => {
        // Keep what was rendered: the built-in posts always remain available.
        console.warn('[blog] Could not refresh articles:', error);
      });
    return () => {
      active = false;
    };
  }, []);

  // Cards changing height moves everything below them.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [managed]);

  const [featured, rest] = useMemo(() => {
    const cards = [
      ...managed.map(fromManaged),
      ...builtIn
        .filter((post) => !managed.some((m) => m.slug === post.slug))
        .map(fromBuiltIn),
    ].sort((a, b) => b.published.localeCompare(a.published));
    const lead = cards.find((card) => card.featured) ?? cards[0];
    return [lead, cards.filter((card) => card !== lead)] as const;
  }, [builtIn, managed]);

  if (!featured) {
    return (
      <p className="page__lede">New articles are on the way. Check back soon.</p>
    );
  }

  return (
    <>
      <CardLink card={featured} className="blog-feature">
        <div className="blog-feature__art">
          <CardArt card={featured} eager />
        </div>
        <div className="blog-feature__body">
          <p className="blog-meta">
            <span className="blog-cat">{featured.category}</span>
            <span>{featured.featured ? 'Featured' : 'Latest'}</span>
          </p>
          <h2 className="blog-feature__title">{featured.title}</h2>
          <p className="blog-feature__excerpt">{featured.excerpt}</p>
          <p className="blog-meta blog-meta--foot">
            <time dateTime={featured.published}>
              {formatDate(featured.published)}
            </time>
            <span>{featured.readTime}</span>
            <span className="blog-more">
              Read article <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </p>
        </div>
      </CardLink>

      <ul className="blog-grid">
        {rest.map((card) => (
          <li key={card.slug} data-reveal>
            <CardLink card={card} className="blog-card">
              <span className="blog-card__thumb">
                <CardArt card={card} />
              </span>
              <p className="blog-meta">
                <span className="blog-cat">{card.category}</span>
                <span>{card.readTime}</span>
              </p>
              <h2 className="blog-card__title">{card.title}</h2>
              <p className="blog-card__excerpt">{card.excerpt}</p>
              <p className="blog-meta blog-meta--foot">
                <time dateTime={card.published}>
                  {formatDate(card.published)}
                </time>
                <span className="blog-more">
                  Read <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </p>
            </CardLink>
          </li>
        ))}
      </ul>
    </>
  );
}
