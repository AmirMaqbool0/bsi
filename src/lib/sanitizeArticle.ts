import DOMPurify from 'dompurify';
import { hardenLinks, cleanSpansAndHeadings, purifyConfig } from './sanitizeConfig';

/** Browser sanitizer for article HTML loaded from Firestore. */
export function sanitizeArticleHtml(html: string): string {
  const fragment = DOMPurify.sanitize(html, {
    ...purifyConfig,
    RETURN_DOM_FRAGMENT: true,
  });
  hardenLinks(fragment);
  cleanSpansAndHeadings(fragment);
  const holder = document.createElement('div');
  holder.append(fragment);
  return holder.innerHTML;
}
