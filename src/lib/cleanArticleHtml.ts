/**
 * Turns pasted or imported HTML (Word, Google Docs, web pages, .docx files) into the clean
 * markup articles use. Formatting that means something is kept as tags: headings, bold, italic,
 * underline, highlights, links, lists, tables, quotes and images. Fonts, colours, sizes and
 * wrappers are dropped so the site's own design applies. Browser only.
 */
import { siteConfig } from '@/config/site';

interface CleanOptions {
  /** The HTML comes from outside the editor (paste or file), not from the article itself. */
  imported?: boolean;
  /** Turn stand-alone bold lines into headings when the document has no real ones. */
  detectHeadings?: boolean;
}

/** Attributes worth keeping; everything else (style, class, lang…) goes. */
const KEEP_ATTRIBUTES: Record<string, string[]> = {
  a: ['href', 'target', 'rel', 'title'],
  img: ['src', 'alt', 'title'],
  td: ['colspan', 'rowspan'],
  th: ['colspan', 'rowspan'],
  ol: ['start'],
};

const BLOCKS =
  'p, div, h1, h2, h3, h4, h5, h6, ul, ol, li, table, figure, blockquote, hr, pre';
const HEADINGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

const unwrap = (el: Element) => el.replaceWith(...Array.from(el.childNodes));

function rename(el: Element, tag: string): Element {
  const next = el.ownerDocument.createElement(tag);
  for (const { name, value } of Array.from(el.attributes)) {
    if (/^[a-z-]+$/.test(name)) next.setAttribute(name, value);
  }
  next.append(...Array.from(el.childNodes));
  el.replaceWith(next);
  return next;
}

function wrapContents(el: Element, tag: string) {
  const wrapper = el.ownerDocument.createElement(tag);
  wrapper.append(...Array.from(el.childNodes));
  el.append(wrapper);
}

const isBlank = (el: Element) =>
  !el.textContent?.trim() && !el.querySelector('img, hr, table');

/** Ids that links inside the article point to (#section). */
const linkedIds = (body: HTMLElement) =>
  new Set(
    Array.from(body.querySelectorAll('a[href^="#"]'), (a) =>
      (a.getAttribute('href') ?? '').slice(1)
    )
  );

let colorContext: CanvasRenderingContext2D | null | undefined;

/** True for a real highlighter colour, not the white, grey or dark page behind copied text. */
function isHighlight(style: string): boolean {
  const value = /(?:^|;)\s*background(?:-color)?\s*:\s*([^;]+)/i.exec(style)?.[1];
  if (!value) return false;
  colorContext ??= document.createElement('canvas').getContext('2d');
  if (!colorContext) return false;
  colorContext.fillStyle = '#000000';
  colorContext.fillStyle = value.replace(/!important/i, '').trim();
  const hex = /^#(..)(..)(..)$/.exec(String(colorContext.fillStyle));
  if (!hex) return false; // transparent or see-through
  const rgb = hex.slice(1).map((part) => parseInt(part, 16));
  const max = Math.max(...rgb);
  return max >= 120 && max - Math.min(...rgb) >= 20;
}

/** Word pastes list items as paragraphs with a typed bullet: rebuild the real lists. */
function rebuildWordLists(body: HTMLElement) {
  const doc = body.ownerDocument;
  let stack: Element[] = [];
  body.querySelectorAll('p[style*="mso-list"]').forEach((p) => {
    const level = Number(
      /mso-list:[^;]*level(\d+)/i.exec(p.getAttribute('style') ?? '')?.[1]
    );
    if (!level) return;
    const marker = Array.from(p.querySelectorAll('[style*="mso-list"]')).find(
      (el) => /mso-list:\s*ignore/i.test(el.getAttribute('style') ?? '')
    );
    const numbered = /^\s*\(?(\d+|[a-z]|[ivx]+)[.)]/i;
    const tag = numbered.test(marker?.textContent ?? '') ? 'ol' : 'ul';
    marker?.remove();

    const continues = stack.length > 0 && p.previousElementSibling === stack[0];
    if (!continues || (level === 1 && stack[0].localName !== tag)) {
      const list = doc.createElement(tag);
      p.before(list);
      stack = [list];
    }
    stack.length = Math.min(stack.length, level);
    while (stack.length < level) {
      const parent = stack[stack.length - 1];
      const item =
        parent.lastElementChild ?? parent.appendChild(doc.createElement('li'));
      stack.push(item.appendChild(doc.createElement(tag)));
    }
    const li = doc.createElement('li');
    li.append(...Array.from(p.childNodes));
    stack[stack.length - 1].append(li);
    p.remove();
  });
}

/** Turns styling on spans into tags, then removes the spans. */
function stylesToTags(body: HTMLElement) {
  body.querySelectorAll('span, font, a, b, strong, i, em, u').forEach((el) => {
    const style = el.getAttribute('style') ?? '';
    // Google Docs wraps everything it copies in a <b> that isn't bold.
    if (
      el.matches('b, strong') &&
      (el.id.startsWith('docs-internal') ||
        /font-weight\s*:\s*(normal|[1-4]00)\b/i.test(style))
    ) {
      unwrap(el);
      return;
    }
    if (!style || !el.textContent?.trim()) return;
    if (el.matches('span, font')) {
      if (/font-weight\s*:\s*(bold|[6-9]00)/i.test(style)) wrapContents(el, 'strong');
      if (/font-style\s*:\s*italic/i.test(style)) wrapContents(el, 'em');
      if (/text-decoration[^;]*underline/i.test(style)) wrapContents(el, 'u');
      if (/text-decoration[^;]*line-through/i.test(style)) wrapContents(el, 's');
      if (/vertical-align\s*:\s*super/i.test(style)) wrapContents(el, 'sup');
      if (/vertical-align\s*:\s*sub\b/i.test(style)) wrapContents(el, 'sub');
    }
    if (isHighlight(style)) wrapContents(el, 'mark');
  });
  body.querySelectorAll('span, font').forEach(unwrap);
}

/** One treatment for every link, however it arrived, so they all match the site's style. */
function cleanLinks(body: HTMLElement, imported: boolean) {
  const targets = linkedIds(body);
  const ownHost = new URL(siteConfig.url).hostname.replace(/^www\./, '');
  body.querySelectorAll('a').forEach((a) => {
    let href = a.getAttribute('href')?.trim() ?? '';
    if (!href) {
      // Bookmarks from Word and Docs: keep only the ones a link points to.
      const id = a.id || a.getAttribute('name') || '';
      const home = a.closest(`${HEADINGS.join(', ')}, p, li`);
      if (id && targets.has(id) && home && !home.id) home.id = id;
      unwrap(a);
      return;
    }
    if (/^www\./i.test(href)) href = `https://${href}`;
    let url: URL | null = null;
    try {
      url = new URL(href, siteConfig.url);
      // Google Docs sometimes sends links through a redirect page.
      if (/(^|\.)google\.[a-z.]+$/.test(url.hostname) && url.pathname === '/url') {
        href = url.searchParams.get('q') || url.searchParams.get('url') || href;
        url = new URL(href, siteConfig.url);
      }
    } catch {
      url = null;
    }
    if (!url || !/^(https?:|mailto:|tel:|\/|#)/i.test(href) || isBlank(a)) {
      unwrap(a);
      return;
    }
    a.setAttribute('href', href);
    if (imported) {
      const external =
        /^https?:/i.test(href) && url.hostname.replace(/^www\./, '') !== ownHost;
      if (external) a.setAttribute('target', '_blank');
      else a.removeAttribute('target');
    }
    if (a.getAttribute('target') === '_blank') {
      a.setAttribute('rel', 'noopener noreferrer');
    } else {
      a.removeAttribute('rel');
    }
    a.querySelectorAll('u').forEach(unwrap);
  });
  // Underlines that only exist because the text is a link.
  body.querySelectorAll('u').forEach((u) => {
    const onlyLinks = Array.from(u.childNodes).every(
      (node) => node.nodeName === 'A' || !node.textContent?.trim()
    );
    if (onlyLinks) unwrap(u);
  });
}

/** Word splits one link or bold phrase into several pieces: join them again. */
function joinPieces(body: HTMLElement) {
  body.querySelectorAll('a, mark, strong, em, u, s').forEach((el) => {
    let next = el.nextSibling;
    while (
      next?.nodeType === Node.ELEMENT_NODE &&
      next.cloneNode(false).isEqualNode(el.cloneNode(false))
    ) {
      el.append(...Array.from(next.childNodes));
      (next as Element).remove();
      next = el.nextSibling;
    }
  });
}

function cleanBlocks(body: HTMLElement, imported: boolean) {
  // Innermost first, so a wrapper is judged by its final contents.
  Array.from(
    body.querySelectorAll(
      'div, article, main, section, header, footer, aside, center'
    )
  )
    .reverse()
    .forEach((el) => {
      const isParagraph =
        el.localName === 'div' && !el.querySelector(BLOCKS) && !el.closest('li, p');
      if (isParagraph) rename(el, 'p');
      else unwrap(el);
    });

  body.querySelectorAll('h1').forEach((h1) => rename(h1, 'h2')); // the title is the only h1
  body
    .querySelectorAll(HEADINGS.map((h) => `td ${h}, th ${h}`).join(', '))
    .forEach((heading) => rename(heading, 'p'));
  body.querySelectorAll(HEADINGS.join(', ')).forEach((heading) => {
    heading.querySelectorAll('strong, b').forEach(unwrap);
    if (isBlank(heading)) heading.remove();
  });

  // Docs nests sub-lists beside their item and wraps each item in a paragraph.
  body.querySelectorAll('ul > ul, ul > ol, ol > ul, ol > ol').forEach((list) => {
    list.previousElementSibling?.append(list);
  });
  body.querySelectorAll('li').forEach((li) => {
    const paragraphs = Array.from(li.children).filter((el) => el.localName === 'p');
    if (paragraphs.length === 1) unwrap(paragraphs[0]);
  });

  body.querySelectorAll('colgroup').forEach((el) => el.remove());
  body.querySelectorAll('table').forEach((table) => {
    if (table.querySelector('th')) return;
    table.rows[0]?.querySelectorAll('td').forEach((td) => rename(td, 'th'));
  });

  body.querySelectorAll('img').forEach((img) => {
    // Word points at files on the author's computer, which nobody else can load.
    if (!/^(https?:|data:image\/|\/)/i.test(img.getAttribute('src') ?? '')) {
      img.remove();
      return;
    }
    const caption = img
      .closest('figure')
      ?.querySelector('figcaption')
      ?.textContent?.trim();
    if (!img.alt.trim() && caption) {
      img.alt = caption;
      img.title = caption;
    }
  });

  if (!imported) return;
  body.querySelectorAll('p').forEach((p) => {
    if (isBlank(p) && !p.closest('td, th')) p.remove();
  });
  body.querySelectorAll(':scope > br').forEach((br) => {
    const beside = [br.previousElementSibling, br.nextElementSibling];
    if (beside.some((el) => !el || el.matches(BLOCKS))) br.remove();
  });
}

/** Loose text between blocks (typed on the editor's first line, say) becomes paragraphs. */
function wrapLooseText(body: HTMLElement) {
  let paragraph: HTMLElement | null = null;
  for (const node of Array.from(body.childNodes)) {
    const isBlock =
      node.nodeType === Node.ELEMENT_NODE && (node as Element).matches(BLOCKS);
    if (isBlock) {
      paragraph = null;
    } else if (paragraph) {
      paragraph.append(node);
    } else if (node.textContent?.trim() || node.nodeName === 'IMG') {
      paragraph = body.ownerDocument.createElement('p');
      node.before(paragraph);
      paragraph.append(node);
    }
  }
}

function boldLinesToHeadings(body: HTMLElement) {
  if (body.querySelector(HEADINGS.join(', '))) return;
  body.querySelectorAll('p').forEach((p) => {
    const text = p.textContent?.trim() ?? '';
    const only = p.children.length === 1 ? p.firstElementChild : null;
    if (
      only?.matches('strong') &&
      only.textContent?.trim() === text &&
      !p.closest('table, li, blockquote') &&
      text.length >= 3 &&
      text.length <= 130 &&
      !text.endsWith('.')
    ) {
      rename(p, 'h2').textContent = text;
    }
  });
}

export function cleanArticleHtml(
  html: string,
  { imported = false, detectHeadings = false }: CleanOptions = {}
): string {
  const { body } = new DOMParser().parseFromString(
    html.replace(/<!--[\s\S]*?-->|<!\[(?:if|endif)[^>]*>/gi, ''),
    'text/html'
  );
  body
    .querySelectorAll(
      'script, style, meta, link, title, xml, noscript, object, embed'
    )
    .forEach((el) => el.remove());
  body.querySelectorAll('*').forEach((el) => {
    if (el.tagName.includes(':')) unwrap(el); // <o:p>, <w:sdt>…
  });

  rebuildWordLists(body);
  stylesToTags(body);
  body.querySelectorAll('b').forEach((el) => rename(el, 'strong'));
  body.querySelectorAll('i').forEach((el) => rename(el, 'em'));
  cleanLinks(body, imported);
  cleanBlocks(body, imported);

  const linked = linkedIds(body);
  body.querySelectorAll('*').forEach((el) => {
    const keep = KEEP_ATTRIBUTES[el.localName] ?? [];
    for (const { name } of Array.from(el.attributes)) {
      if (keep.includes(name) || (name === 'id' && linked.has(el.id))) continue;
      el.removeAttribute(name);
    }
  });
  joinPieces(body);

  if (imported) {
    // Copied text is full of non-breaking spaces, which stop lines from wrapping.
    const walker = body.ownerDocument.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode as Text;
      if (text.data.trim() && !text.parentElement?.closest('pre, code')) {
        text.data = text.data.replace(/ /g, ' ');
      }
    }
  } else {
    wrapLooseText(body);
  }
  if (detectHeadings) boldLinesToHeadings(body);
  return body.innerHTML.trim();
}
