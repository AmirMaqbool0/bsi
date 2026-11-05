/**
 * Shared DOMPurify settings for article HTML. Inline styles and classes are removed so an
 * article always takes the site's own typography: the editor's white-canvas styles (black
 * text, for one) would be unreadable on the dark article page.
 */
export const purifyConfig = {
  FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select'],
  FORBID_ATTR: ['style', 'class'],
  ADD_ATTR: ['target'],
};

/** Makes every link that opens a new tab safe. */
export function hardenLinks(root: { querySelectorAll: Element['querySelectorAll'] }) {
  root.querySelectorAll('a[target]').forEach((link) => {
    link.setAttribute('rel', 'noopener noreferrer');
  });
}
