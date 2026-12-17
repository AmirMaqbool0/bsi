/**
 * Server-side sanitizer for article HTML, giving the same result as the browser one in
 * sanitizeArticle.ts. It avoids jsdom on purpose: jsdom can't load in Vercel's functions and
 * crashes every route that imports it.
 */
import sanitizeHtml from 'sanitize-html';

const options: sanitizeHtml.IOptions = {
  // Tags that aren't listed are dropped but keep their text (span, font…).
  allowedTags: [
    ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'br', 'hr', 'div', 'section'],
    ...['article', 'aside', 'blockquote', 'pre', 'code', 'kbd', 'a', 'strong'],
    ...['b', 'em', 'i', 'u', 's', 'strike', 'del', 'ins', 'mark', 'small'],
    ...['sub', 'sup', 'abbr', 'cite', 'q', 'time', 'ul', 'ol', 'li', 'dl', 'dt'],
    ...['dd', 'table', 'caption', 'colgroup', 'col', 'thead', 'tbody', 'tfoot'],
    ...['tr', 'th', 'td', 'figure', 'figcaption', 'img', 'details', 'summary'],
  ],
  allowedAttributes: {
    '*': ['id', 'title', 'lang', 'dir', 'role', 'aria-*'],
    a: ['href', 'target', 'rel', 'name'],
    img: ['src', 'alt', 'width', 'height', 'loading', 'decoding'],
    th: ['colspan', 'rowspan', 'scope'],
    td: ['colspan', 'rowspan'],
    table: ['border'],
    col: ['span', 'width'],
    colgroup: ['span'],
    ol: ['start', 'type', 'reversed'],
    li: ['value'],
    time: ['datetime'],
  },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowedSchemesByTag: { img: ['http', 'https', 'data'] },
  transformTags: {
    a: (tagName, attribs) => ({
      tagName,
      attribs: attribs.target
        ? { ...attribs, rel: 'noopener noreferrer' }
        : attribs,
    }),
  },
};

/** Removes the given tags, keeping what's inside them. */
const dropTags = (html: string, tags: string) =>
  html.replace(new RegExp(`</?(?:${tags})(?: [^>]*)?>`, 'g'), '');

/** The sanitizer's output is well formed with escaped attributes, so patterns are safe here. */
export function sanitizeArticleHtmlOnServer(html: string): string {
  return sanitizeHtml(html, options)
    .replace(/<(td|th)(?: [^>]*)?>[\s\S]*?<\/\1>/g, (cell) =>
      // Headings inside table cells become paragraphs.
      cell.replace(/<(\/?)h[1-6](?: [^>]*)?>/g, '<$1p>')
    )
    .replace(/<(h[1-6])(?: [^>]*)?>[\s\S]*?<\/\1>/g, (heading) =>
      dropTags(heading, 'strong|b|div')
    )
    .replace(/<p(?: [^>]*)?>[\s\S]*?<\/p>/g, (p) => dropTags(p, 'div'));
}
