import { ContentText } from '@/components/common/ContentProvider';
import { articleCopy } from '@/content/copy/blog';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import { formatDate } from '@/content/blog';
import {
  articleSchemaFor,
  categoryPath,
  type BlogCategory,
} from '@/lib/managedPosts';
import type { Article } from '@/lib/blogData.server';
import { JsonLd } from '@/components/common/JsonLd';
import { BlogCta } from './BlogCta';

/** An article written in /admin, rendered on the server. */
export function ManagedArticle({
  post,
  category,
}: {
  post: Article;
  category?: BlogCategory;
}) {
  return (
    <article className="page article">
      <JsonLd schema={articleSchemaFor(post) as Record<string, unknown>} />
      <header className="article__head container">
        <Link href="/blog" className="article__back" data-cursor="link">
          <ArrowLeft size={16} aria-hidden="true" />{' '}
          <ContentText
            section="copy.blog.article"
            field="back"
            fallback={articleCopy}
          />
        </Link>
        <p className="blog-meta">
          {category ? (
            <Link
              href={categoryPath(category.slug)}
              className="blog-cat"
              data-cursor="link"
            >
              {post.category}
            </Link>
          ) : (
            <span className="blog-cat">{post.category}</span>
          )}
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
          <ContentText
            section="copy.blog.article"
            field="by"
            fallback={articleCopy}
          />{' '}
          {post.author.name}
          {post.author.role && `, ${post.author.role}`}
        </p>
      </header>

      <div className="article__body container">
        {post.image && (
          // The site's image loader only knows the images that ship with the code.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.image}
            alt={post.imageAlt || post.title}
            {...post.coverSize}
            className="article__cover"
            decoding="async"
          />
        )}
        {post.keyTakeaways.length > 0 && (
          <aside className="article__takeaways" aria-label="Key takeaways">
            <p className="article__takeaways-title">
              <ContentText
                section="copy.blog.article"
                field="takeaways"
                fallback={articleCopy}
              />
            </p>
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
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </div>

      <div className="article__end container">
        <BlogCta place="article" />
      </div>
    </article>
  );
}
