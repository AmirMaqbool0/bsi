import { ContentText } from '@/components/common/ContentProvider';
import { listingCopy } from '@/content/copy/blog';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { formatDate, readingMinutes, type BlogPost } from '@/content/blog';
import {
  postPath,
  thumbForCategory,
  type ManagedPost,
} from '@/lib/managedPosts';
import { BlogThumb } from './BlogThumb';

interface Card {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  published: string;
  readTime: string;
  thumb: BlogPost['thumb'];
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  featured: boolean;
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
});

const fromManaged = (post: ManagedPost): Card => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  category: post.category,
  published: post.publishedAt,
  readTime: post.readTime,
  thumb: thumbForCategory(post.category),
  image: post.image,
  imageAlt: post.imageAlt || post.title,
  imageFit: post.imageFit || 'cover',
  featured: post.featured,
});

function CardArt({ card, eager = false }: { card: Card; eager?: boolean }) {
  if (!card.image) {
    return <BlogThumb thumb={card.thumb} />;
  }

  const isContain = card.imageFit === 'contain';

  return (
    <div
      className={`blog-cover-frame ${isContain ? 'blog-cover-frame--contain' : ''}`}
    >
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

/** Article cards: a lead post, then the rest of the archive. */
export function BlogListing({
  builtIn,
  managed,
}: {
  builtIn: BlogPost[];
  managed: ManagedPost[];
}) {
  const cards = [...managed.map(fromManaged), ...builtIn.map(fromBuiltIn)].sort(
    (a, b) => b.published.localeCompare(a.published)
  );
  const featured = cards.find((card) => card.featured) ?? cards[0];
  const rest = cards.filter((card) => card !== featured);

  if (!featured) {
    return (
      <p className="page__lede">
        <ContentText
          section="copy.blog.listing"
          field="empty"
          fallback={listingCopy}
        />
      </p>
    );
  }

  return (
    <>
      <Link
        href={postPath(featured.slug)}
        className="blog-feature"
        data-cursor="link"
      >
        <div className="blog-feature__art">
          <CardArt card={featured} eager />
        </div>
        <div className="blog-feature__body">
          <p className="blog-meta">
            <span className="blog-cat">{featured.category}</span>
            <span>
              <ContentText
                section="copy.blog.listing"
                field={featured.featured ? 'featured' : 'latest'}
                fallback={listingCopy}
              />
            </span>
          </p>
          <h2 className="blog-feature__title">{featured.title}</h2>
          <p className="blog-feature__excerpt">{featured.excerpt}</p>
          <p className="blog-meta blog-meta--foot">
            <time dateTime={featured.published}>
              {formatDate(featured.published)}
            </time>
            <span>{featured.readTime}</span>
            <span className="blog-more">
              <ContentText
                section="copy.blog.listing"
                field="readArticle"
                fallback={listingCopy}
              />{' '}
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </p>
        </div>
      </Link>

      <ul className="blog-grid">
        {rest.map((card) => (
          <li key={card.slug} data-reveal>
            <Link
              href={postPath(card.slug)}
              className="blog-card"
              data-cursor="link"
            >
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
                  <ContentText
                    section="copy.blog.listing"
                    field="read"
                    fallback={listingCopy}
                  />{' '}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
