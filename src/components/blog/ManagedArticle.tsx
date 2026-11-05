'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { formatDate } from '@/content/blog';
import { startProjectHref } from '@/content/inquiry';
import { JsonLd } from '@/components/common/JsonLd';
import { MagneticButton } from '@/components/ui/MagneticButton';
import {
  articleSchemaFor,
  fetchPublishedPost,
  postPath,
  type ManagedPost,
} from '@/lib/managedPosts';
import { sanitizeArticleHtml } from '@/lib/sanitizeArticle';

/** Slug for a post served by the /blog/view page: /blog/<slug>, or /blog/view?slug=<slug>. */
function slugFromLocation() {
  const query = new URLSearchParams(window.location.search).get('slug');
  if (query) return query;
  const segment = window.location.pathname.split('/').filter(Boolean).pop();
  return segment && segment !== 'view' ? segment : '';
}

function setHeadTag(
  selector: string,
  tag: 'meta' | 'link',
  attributes: Record<string, string>
) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement(tag);
    document.head.append(element);
  }
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
}

/**
 * Sets the tab title and keeps it set: Next writes the page's own <title> asynchronously and
 * can land after a fast response. Returns the cleanup.
 */
function holdTitle(title: string) {
  document.title = title;
  const observer = new MutationObserver(() => {
    if (document.title !== title) document.title = title;
  });
  observer.observe(document.head, {
    subtree: true,
    childList: true,
    characterData: true,
  });
  return () => observer.disconnect();
}

/** Search and SEO tags for a post that was published after the last build. */
function applyPostHead(post: ManagedPost) {
  const url = `${siteConfig.url}${postPath(post.slug)}`;
  const title = post.metaTitle || `${post.title} | BSi Innovation Blog`;
  const description = post.metaDescription || post.excerpt;
  const image =
    post.image && !post.image.startsWith('data:') ? post.image : '/og.jpg';
  setHeadTag('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
  const named = { description, 'twitter:title': title, 'twitter:description': description, 'twitter:image': image };
  for (const [name, content] of Object.entries(named)) {
    setHeadTag(`meta[name="${name}"]`, 'meta', { name, content });
  }
  const properties = {
    'og:type': 'article',
    'og:url': url,
    'og:title': title,
    'og:description': description,
    'og:image': image,
    'article:published_time': post.publishedAt,
  };
  for (const [property, content] of Object.entries(properties)) {
    setHeadTag(`meta[property="${property}"]`, 'meta', { property, content });
  }
}

function markMissing() {
  document.head.querySelector('link[rel="canonical"]')?.remove();
  setHeadTag('meta[name="robots"]', 'meta', {
    name: 'robots',
    content: 'noindex',
  });
}

/**
 * An article written in /admin. With `initial`, it was built into the page and is rechecked on
 * load so later edits and deletions still apply; without it, the post is newer than the last
 * build and is loaded here.
 */
export function ManagedArticle({ initial }: { initial?: ManagedPost }) {
  const [post, setPost] = useState(initial ?? null);
  const [state, setState] = useState<'loading' | 'ready' | 'missing' | 'error'>(
    initial ? 'ready' : 'loading'
  );

  useEffect(() => {
    let active = true;
    let releaseTitle = () => {};
    const slug = initial?.slug ?? slugFromLocation();
    fetchPublishedPost(slug)
      .then((fresh) => {
        if (!active) return;
        if (!fresh) {
          setState('missing');
          markMissing();
          releaseTitle = holdTitle('Article not found | BSi Innovation Blog');
          return;
        }
        setPost({
          ...fresh,
          contentHtml: sanitizeArticleHtml(fresh.contentHtml),
        });
        setState('ready');
        applyPostHead(fresh);
        releaseTitle = holdTitle(
          fresh.metaTitle || `${fresh.title} | BSi Innovation Blog`
        );
      })
      .catch((error) => {
        console.warn('[blog] Could not load the article:', error);
        // A built page keeps showing what it has.
        if (active && !initial) setState('error');
      });
    return () => {
      active = false;
      releaseTitle();
    };
  }, [initial]);

  const back = (
    <Link href="/blog" className="article__back" data-cursor="link">
      <ArrowLeft size={16} aria-hidden="true" /> All articles
    </Link>
  );

  if (state !== 'ready' || !post) {
    return (
      <article className="page article">
        <header className="article__head container" aria-busy={state === 'loading'}>
          {back}
          <h1 className="article__title">
            {state === 'loading'
              ? 'Loading article…'
              : state === 'missing'
                ? 'Article not found'
                : 'We couldn’t load this article'}
          </h1>
          {state !== 'loading' && (
            <p className="article__lede">
              {state === 'missing'
                ? 'This article may have moved or been removed. You can find everything we’ve published on the blog.'
                : 'Please check your connection and refresh the page.'}
            </p>
          )}
        </header>
      </article>
    );
  }

  return (
    <article className="page article">
      <JsonLd schema={articleSchemaFor(post) as Record<string, unknown>} />
      <header className="article__head container">
        {back}
        <p className="blog-meta">
          <span className="blog-cat">{post.category}</span>
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>
          )}
          {post.readTime && <span>{post.readTime}</span>}
        </p>
        <h1 className="article__title">{post.title}</h1>
        {post.excerpt && <p className="article__lede">{post.excerpt}</p>}
        <p className="article__by">
          By {post.author.name}
          {post.author.role && `, ${post.author.role}`}
        </p>
      </header>

      <div className="article__body container">
        {post.image && (
          // Firebase and embedded images skip the static-export image loader.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.image}
            alt={post.imageAlt || post.title}
            className="article__cover"
            decoding="async"
          />
        )}
        {post.keyTakeaways.length > 0 && (
          <aside className="article__takeaways" aria-label="Key takeaways">
            <p className="article__takeaways-title">Key takeaways</p>
            <ul>
              {post.keyTakeaways.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        )}
        <div
          className="article__rich"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </div>

      <div className="article__end container">
        <div className="blog-cta">
          <div>
            <h2>Thinking about something similar?</h2>
            <p>
              We&rsquo;re happy to talk it through — no commitment, just a
              practical conversation.
            </p>
          </div>
          <MagneticButton
            href={startProjectHref({ from: `blog-${post.slug}`.slice(0, 60) })}
          >
            Start a Project
          </MagneticButton>
        </div>
      </div>
    </article>
  );
}
