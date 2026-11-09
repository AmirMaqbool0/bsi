import createDOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';
import { hardenLinks, cleanSpansAndHeadings, purifyConfig } from './sanitizeConfig';

/** Build-time sanitizer for articles rendered into static HTML. */
export function sanitizeArticleHtmlOnServer(html: string): string {
  const { window } = new JSDOM('');
  const fragment = createDOMPurify(window).sanitize(html, {
    ...purifyConfig,
    RETURN_DOM_FRAGMENT: true,
  });
  hardenLinks(fragment);
  cleanSpansAndHeadings(fragment);
  const holder = window.document.createElement('div');
  holder.append(fragment);
  return holder.innerHTML;
}
