/**
 * Shared DOMPurify settings for article HTML. Inline styles and classes are removed so an
 * article always takes the site's own typography: the editor's white-canvas styles (black
 * text, for one) would be unreadable on the dark article page.
 */
export const purifyConfig = {
  FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select'],
  FORBID_ATTR: ['style', 'class'],
  ADD_ATTR: ['target', 'alt', 'title', 'loading'],
};

/** Makes every link that opens a new tab safe. */
export function hardenLinks(root: { querySelectorAll: Element['querySelectorAll'] }) {
  root.querySelectorAll('a[target]').forEach((link) => {
    link.setAttribute('rel', 'noopener noreferrer');
  });
}

/**
 * Unwraps useless <span> tags and ensures headings (h1, h2, h3, h4, h5, h6)
 * contain direct clean text instead of nested spans or divs.
 */
export function cleanSpansAndHeadings(root: { querySelectorAll: Element['querySelectorAll'] }) {
  // 1. Unwrap all <span> elements iteratively (even if nested or carrying residual attributes)
  let spans = root.querySelectorAll('span');
  let safeguard = 0;
  while (spans.length > 0 && safeguard < 10) {
    spans.forEach((span) => {
      span.replaceWith(...Array.from(span.childNodes));
    });
    spans = root.querySelectorAll('span');
    safeguard++;
  }

  // 2. Unwrap any div inside headings or paragraphs
  root.querySelectorAll('h1 div, h2 div, h3 div, h4 div, h5 div, h6 div, p div').forEach((div) => {
    div.replaceWith(...Array.from(div.childNodes));
  });

  // 3. Unwrap redundant strong/b tags inside h1, h2, h3, h4, h5, h6
  root.querySelectorAll('h1 strong, h1 b, h2 strong, h2 b, h3 strong, h3 b, h4 strong, h4 b, h5 strong, h5 b, h6 strong, h6 b').forEach((b) => {
    b.replaceWith(...Array.from(b.childNodes));
  });

  // 4. Headings inside table cells become paragraphs (older posts saved them that way)
  root
    .querySelectorAll('td h1, td h2, td h3, td h4, td h5, td h6, th h1, th h2, th h3, th h4, th h5, th h6')
    .forEach((heading) => {
      const p = heading.ownerDocument.createElement('p');
      p.append(...Array.from(heading.childNodes));
      heading.replaceWith(p);
    });

  // 5. Unwrap legacy font tags
  root.querySelectorAll('font').forEach((f) => {
    f.replaceWith(...Array.from(f.childNodes));
  });
}
