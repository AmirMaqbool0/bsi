"use client";
/* eslint-disable @next/next/no-img-element -- article images are Firebase URLs or embedded data, which the static-export image loader cannot handle. */

import { useState, useEffect, useRef } from "react";
import {
  Save,
  Trash2,
  Eye,
  ArrowLeft,
  Sparkles,
  Globe,
  Search,
  CheckCircle2,
  User,
  Image as ImageIcon,
  AlertCircle,
  FileText,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Minus,
  Table as TableIcon,
  Link2,
  FileSpreadsheet,
  Upload,
  UploadCloud,
  Code,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/content/blog";
import {
  deleteManagedPost,
  renameBlogImage,
  saveManagedPost,
  uploadBlogImage,
} from "@/lib/blogAdmin";
import {
  BLOG_CATEGORIES,
  DEFAULT_AUTHOR,
  buildArticleSchema,
  type BlogStatus,
  type ManagedPost,
} from "@/lib/managedPosts";
import { sanitizeArticleHtml } from "@/lib/sanitizeArticle";

const PRESET_IMAGES = [
  { label: "AI Solutions", url: "/images/services/ai-solutions.jpg" },
  { label: "Web Development", url: "/images/services/web-dev.jpg" },
  { label: "Mobile Apps", url: "/images/services/mobile-apps.jpg" },
  { label: "Design & Brand", url: "/images/services/design-brand.jpg" },
  { label: "SEO", url: "/images/services/seo-edge.jpg" },
  { label: "Marketing", url: "/images/services/marketing.jpg" },
  { label: "AI Orchestration", url: "/images/visuals/ai-orchestration.png" },
  { label: "Signal Architecture", url: "/images/visuals/signal-architecture.png" },
];

const CATEGORIES = BLOG_CATEGORIES;

const todayIso = () => new Date().toISOString().slice(0, 10);

/** Escapes text placed inside generated HTML (attribute values and captions). */
const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// Helper to check if a string contains raw HTML markup
function isHtmlString(str: string): boolean {
  if (!str) return false;
  const trimmed = str.trim();
  return (
    /<(article|section|div|h[1-6]|p|table|ul|ol|blockquote|strong|em|code|pre|span|header|main)[\s>]/i.test(
      trimmed
    ) ||
    (trimmed.startsWith("<") && trimmed.endsWith(">"))
  );
}

// Convert tab-delimited text (e.g. copied from Word, Excel, Google Docs tables) into an HTML table
function convertTabDelimitedToTable(text: string): string {
  const lines = text.trim().split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return "";
  
  // Check if any line has tab delimiters
  const hasTabs = lines.some((l) => l.includes("\t"));
  if (!hasTabs) {
    return lines.map((p) => `<p style="margin: 1rem 0; line-height: 1.75; color: #000000;">${p}</p>`).join("");
  }

  let html = `<table style="width: 100%; border-collapse: collapse; margin: 1.5rem 0; border: 1px solid #cbd5e1; font-size: 0.875rem; color: #000000;">`;
  html += `<thead><tr>`;
  
  const headerCells = lines[0].split("\t");
  headerCells.forEach((cell) => {
    html += `<th style="background-color: #f1f5f9; color: #000000; font-weight: 700; padding: 10px 14px; border: 1px solid #cbd5e1; text-align: left;">${cell.trim() || "&nbsp;"}</th>`;
  });
  html += `</tr></thead><tbody>`;

  for (let i = 1; i < lines.length; i++) {
    const cells = lines[i].split("\t");
    html += `<tr>`;
    cells.forEach((cell, cIdx) => {
      const bg = cIdx === 0 ? "#f8fafc" : "#ffffff";
      html += `<td style="background-color: ${bg}; padding: 10px 14px; border: 1px solid #cbd5e1; color: #000000; font-weight: normal; vertical-align: top;">${cell.trim() || "&nbsp;"}</td>`;
    });
    html += `</tr>`;
  }

  html += `</tbody></table>`;
  return html;
}

// Helper to unwrap inner wrappers (span, font, div, b, strong) from heading elements
function cleanHeadingNode(el: HTMLElement, tag: "h2" | "h3") {
  el.querySelectorAll("span, font, div, b, strong").forEach((inner) => {
    inner.replaceWith(...Array.from(inner.childNodes));
  });
  el.removeAttribute("class");
  if (tag === "h2") {
    el.setAttribute(
      "style",
      "font-size: 1.5rem; font-weight: 900; margin-top: 2rem; margin-bottom: 0.75rem; color: #0f172a; line-height: 1.3;"
    );
  } else {
    el.setAttribute(
      "style",
      "font-size: 1.25rem; font-weight: 800; margin-top: 1.5rem; margin-bottom: 0.5rem; color: #1e293b; line-height: 1.3;"
    );
  }
}

// Clean Word / Docs / Raw pasted HTML while catching all semantic tags (headings, tables, bold, lists, quotes, images)
// and strictly stripping/unwrapping all <span> tags so headings render cleanly as <h2> on the website.
// `detectHeadings` turns standalone bold lines into <h2>. It suits pasted or imported Word
// content, but not saving: there it would undo a line the author set back to a paragraph.
function cleanPastedWordHtml(html: string, { detectHeadings = true }: { detectHeadings?: boolean } = {}): string {
  if (typeof window === "undefined") return html;
  
  // Remove XML comments and conditional comments like <!--[if ...]>...<![endif]-->
  let cleaned = html.replace(/<!--[\s\S]*?-->/g, "");

  const parser = new DOMParser();
  const doc = parser.parseFromString(cleaned, "text/html");

  // Remove MS Word comments, XML, scripts, styles, metadata
  const removeElements = doc.querySelectorAll("script, style, meta, link, noscript");
  removeElements.forEach((el) => el.remove());

  // Clean custom namespace elements (e.g. <o:p>, <v:shape>, <w:...>)
  Array.from(doc.querySelectorAll("*")).forEach((el) => {
    if (el.tagName.includes(":") || (el.tagName.toLowerCase().startsWith("o") && el.tagName.toLowerCase().includes("p"))) {
      el.remove();
    }
  });

  // Unwrap outer article or main wrappers if present
  const outerWrappers = doc.querySelectorAll("article, main, section");
  outerWrappers.forEach((wrapper) => {
    const parent = wrapper.parentNode;
    if (parent) {
      while (wrapper.firstChild) {
        parent.insertBefore(wrapper.firstChild, wrapper);
      }
      wrapper.remove();
    }
  });

  // 1. Process inline styled spans and convert them into semantic tags (strong, em, u, s)
  doc.querySelectorAll("span").forEach((span) => {
    const styleAttr = (span.getAttribute("style") || "").toLowerCase();
    const isBold = /font-weight\s*:\s*(bold|[7-9]00)/i.test(styleAttr);
    const isItalic = /font-style\s*:\s*italic/i.test(styleAttr);
    const isUnderline = /text-decoration[^;]*underline/i.test(styleAttr);
    const isStrike = /text-decoration[^;]*line-through/i.test(styleAttr);

    let currentTarget: HTMLElement = span;

    if (isBold) {
      const strong = doc.createElement("strong");
      while (currentTarget.firstChild) strong.appendChild(currentTarget.firstChild);
      currentTarget.appendChild(strong);
      currentTarget = strong;
    }
    if (isItalic) {
      const em = doc.createElement("em");
      while (currentTarget.firstChild) em.appendChild(currentTarget.firstChild);
      currentTarget.appendChild(em);
      currentTarget = em;
    }
    if (isUnderline) {
      const u = doc.createElement("u");
      while (currentTarget.firstChild) u.appendChild(currentTarget.firstChild);
      currentTarget.appendChild(u);
      currentTarget = u;
    }
    if (isStrike) {
      const s = doc.createElement("s");
      while (currentTarget.firstChild) s.appendChild(currentTarget.firstChild);
      currentTarget.appendChild(s);
    }
  });

  // 2. Unwrap ALL span elements iteratively so no <span> exists in the document
  let allSpans = doc.querySelectorAll("span");
  let loopCount = 0;
  while (allSpans.length > 0 && loopCount < 10) {
    allSpans.forEach((span) => {
      span.replaceWith(...Array.from(span.childNodes));
    });
    allSpans = doc.querySelectorAll("span");
    loopCount++;
  }

  // 3. Catch tables: ensure header th, structure, and clean styling
  const tables = doc.querySelectorAll("table");
  tables.forEach((table) => {
    table.setAttribute(
      "style",
      "width: 100%; border-collapse: collapse; margin: 1.5rem 0; border: 2px solid #64748b; border-radius: 8px; font-size: 0.875rem;"
    );
    table.setAttribute("border", "1");

    const ths = table.querySelectorAll("th");
    if (ths.length === 0) {
      const firstRow = table.querySelector("tr");
      if (firstRow) {
        const firstRowTds = firstRow.querySelectorAll("td");
        firstRowTds.forEach((td) => {
          const th = doc.createElement("th");
          th.innerHTML = td.innerHTML;
          th.setAttribute(
            "style",
            "background-color: #f1f5f9; color: #0f172a; font-weight: 700; padding: 10px 14px; border: 1px solid #64748b; text-align: left;"
          );
          td.replaceWith(th);
        });
      }
    }
  });

  // 4. Auto-detect standalone bold paragraphs as headings (e.g. Word documents where authors bolded a line instead of using Heading 2)
  // Table cells, list items and quotes are never section headings.
  if (detectHeadings) doc.querySelectorAll("p").forEach((p) => {
    if (p.closest("table, li, blockquote")) return;
    const text = (p.textContent || "").trim();
    if (text.length >= 3 && text.length <= 130) {
      const firstChild = p.firstElementChild;
      const isEntirelyBold =
        firstChild &&
        (firstChild.tagName === "STRONG" || firstChild.tagName === "B") &&
        (firstChild.textContent || "").trim() === text &&
        p.children.length === 1;

      // Also check if text looks like a heading (e.g. ends with question mark, colon, or no terminal period)
      const looksLikeHeading = !text.endsWith(".") || text.endsWith("?") || text.endsWith(":");
      if (isEntirelyBold && looksLikeHeading) {
        const h2 = doc.createElement("h2");
        h2.textContent = text;
        h2.setAttribute(
          "style",
          "font-size: 1.5rem; font-weight: 900; margin-top: 2rem; margin-bottom: 0.75rem; color: #0f172a; line-height: 1.3;"
        );
        p.replaceWith(h2);
      }
    }
  });

  // 4b. Headings don't belong inside table cells: keep the text, as a paragraph.
  doc.querySelectorAll("td h1, td h2, td h3, td h4, td h5, td h6, th h1, th h2, th h3, th h4, th h5, th h6").forEach((heading) => {
    const p = doc.createElement("p");
    p.innerHTML = heading.innerHTML;
    heading.replaceWith(p);
  });

  // 5. Clean and format all elements
  const allElements = doc.querySelectorAll("*");
  allElements.forEach((el) => {
    el.removeAttribute("class");
    el.removeAttribute("lang");
    el.removeAttribute("dir");
    el.removeAttribute("align");

    const tag = el.tagName.toLowerCase();

    // Map h1 to h2 so the article maintains a single h1 (the post title)
    if (tag === "h1") {
      const h2 = doc.createElement("h2");
      h2.innerHTML = el.innerHTML;
      el.replaceWith(h2);
      cleanHeadingNode(h2, "h2");
      return;
    }

    if (tag === "h2" || tag === "h3" || tag === "h4" || tag === "h5" || tag === "h6") {
      cleanHeadingNode(el as HTMLElement, tag === "h3" ? "h3" : "h2");
    } else if (tag === "p") {
      // Unwrap any lingering div, font, or span inside p
      el.querySelectorAll("div, font, span").forEach((inner) => {
        inner.replaceWith(...Array.from(inner.childNodes));
      });
      el.setAttribute("style", "margin: 1rem 0; line-height: 1.75; color: #000000;");
    } else if (tag === "ul") {
      el.setAttribute("style", "margin: 1rem 0; padding-left: 1.5rem; list-style-type: disc; color: #000000;");
    } else if (tag === "ol") {
      el.setAttribute("style", "margin: 1rem 0; padding-left: 1.5rem; list-style-type: decimal; color: #000000;");
    } else if (tag === "li") {
      el.setAttribute("style", "margin: 0.35rem 0; color: #000000; line-height: 1.6;");
    } else if (tag === "code") {
      el.setAttribute(
        "style",
        "background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-family: monospace; font-size: 0.875em; color: #0066ff; border: 1px solid #e2e8f0;"
      );
    } else if (tag === "table") {
      el.setAttribute(
        "style",
        "width: 100%; border-collapse: collapse; margin: 1.5rem 0; border: 1px solid #cbd5e1; font-size: 0.875rem; color: #000000; background-color: #ffffff;"
      );
    } else if (tag === "th") {
      el.setAttribute(
        "style",
        "background-color: #f1f5f9; color: #000000; font-weight: 700; padding: 10px 14px; border: 1px solid #cbd5e1; text-align: left;"
      );
    } else if (tag === "td") {
      const isFirstCol = el.parentElement && el.parentElement.children[0] === el;
      const isFirstRow = el.parentElement && el.parentElement.parentElement && el.parentElement.parentElement.children[0] === el.parentElement;
      if (isFirstRow) {
        el.setAttribute(
          "style",
          "background-color: #f1f5f9; color: #000000; font-weight: 700; padding: 10px 14px; border: 1px solid #cbd5e1; text-align: left;"
        );
      } else if (isFirstCol) {
        el.setAttribute(
          "style",
          "background-color: #f8fafc; color: #000000; font-weight: normal; padding: 10px 14px; border: 1px solid #cbd5e1; vertical-align: top;"
        );
      } else {
        el.setAttribute(
          "style",
          "background-color: #ffffff; color: #000000; font-weight: normal; padding: 10px 14px; border: 1px solid #cbd5e1; vertical-align: top;"
        );
      }
    } else if (tag === "blockquote") {
      el.querySelectorAll("div, font, span").forEach((inner) => {
        inner.replaceWith(...Array.from(inner.childNodes));
      });
      el.setAttribute(
        "style",
        "margin: 1.25rem 0; border-left: 4px solid #0066ff; background-color: #f8fafc; padding: 1rem 1.25rem; font-style: italic; font-weight: 600; color: #000000; border-radius: 0 12px 12px 0;"
      );
    } else if (tag === "img") {
      el.setAttribute(
        "style",
        "border-radius: 16px; margin: 1.5rem 0; max-width: 100%; height: auto; box-shadow: 0 4px 12px rgba(0,0,0,0.08); cursor: pointer;"
      );
      const currentAlt = el.getAttribute("alt");
      if (!currentAlt || !currentAlt.trim()) {
        const figcaption = el.closest("figure")?.querySelector("figcaption")?.textContent?.trim();
        if (figcaption) {
          el.setAttribute("alt", figcaption);
          el.setAttribute("title", figcaption);
        }
      }
    } else if (tag === "strong" || tag === "b") {
      if (el.closest("h1, h2, h3, h4, h5, h6")) {
        el.replaceWith(...Array.from(el.childNodes));
      } else {
        el.removeAttribute("style");
      }
    } else if (tag === "em" || tag === "i" || tag === "u" || tag === "s" || tag === "a") {
      el.removeAttribute("style");
    } else if (tag === "font") {
      el.replaceWith(...Array.from(el.childNodes));
    }
  });

  return doc.body.innerHTML;
}

// Dynamic client script loader for Mammoth.js DOCX converter
function getMammoth(): Promise<any> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Window is not defined"));
  }
  if ((window as any).mammoth && typeof (window as any).mammoth.convertToHtml === "function") {
    return Promise.resolve((window as any).mammoth);
  }

  return new Promise((resolve, reject) => {
    const existing = document.getElementById("mammoth-script") as HTMLScriptElement;
    if (existing) {
      if ((window as any).mammoth && typeof (window as any).mammoth.convertToHtml === "function") {
        resolve((window as any).mammoth);
      } else {
        existing.addEventListener("load", () => {
          if ((window as any).mammoth) resolve((window as any).mammoth);
          else reject(new Error("Mammoth global object not found"));
        });
        existing.addEventListener("error", () => reject(new Error("Failed to load Mammoth script")));
      }
      return;
    }

    const script = document.createElement("script");
    script.id = "mammoth-script";
    script.src = "/vendor/mammoth.browser.min.js";
    script.async = true;
    script.onload = () => {
      if ((window as any).mammoth && typeof (window as any).mammoth.convertToHtml === "function") {
        resolve((window as any).mammoth);
      } else {
        reject(new Error("Mammoth global object not found after script load"));
      }
    };
    script.onerror = () => reject(new Error("Failed to load /vendor/mammoth.browser.min.js"));
    document.head.appendChild(script);
  });
}

interface BlogEditorProps {
  initialPost?: ManagedPost | null;
  onSaved: (message: string) => void;
  onCancel: () => void;
}

export function BlogEditor({ initialPost, onSaved, onCancel }: BlogEditorProps) {
  // Core Post Metadata
  const [title, setTitle] = useState(initialPost?.title || "");
  const [slug, setSlug] = useState(initialPost?.slug || "");
  const [isSlugManual, setIsSlugManual] = useState(Boolean(initialPost?.slug));
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || "");
  const [category, setCategory] = useState<ManagedPost["category"]>(initialPost?.category || "Engineering");
  const [readTime, setReadTime] = useState(initialPost?.readTime || "");
  const [publishedAt, setPublishedAt] = useState(initialPost?.publishedAt || todayIso());
  const [featured, setFeatured] = useState(Boolean(initialPost?.featured));
  const [image, setImage] = useState(initialPost?.image || "");
  const [imageInputText, setImageInputText] = useState(initialPost?.image || "");
  const [isRenamingImage, setIsRenamingImage] = useState(false);
  const [renameSuccessMsg, setRenameSuccessMsg] = useState<string | null>(null);
  const [imageAlt, setImageAlt] = useState(initialPost?.imageAlt || initialPost?.title || "");
  const [imageFit, setImageFit] = useState<"cover" | "contain">(initialPost?.imageFit || "cover");
  const [imageLoadError, setImageLoadError] = useState(false);
  const isPresetImage = PRESET_IMAGES.some((p) => p.url === image);

  // Content HTML State
  const [contentHtml, setContentHtml] = useState<string>(initialPost?.contentHtml || "");

  // Author State
  const [authorName, setAuthorName] = useState(initialPost?.author?.name || DEFAULT_AUTHOR);
  const [authorRole, setAuthorRole] = useState(initialPost?.author?.role || "");

  // SEO Suite State
  const [metaTitle, setMetaTitle] = useState(initialPost?.metaTitle || "");
  const [metaDescription, setMetaDescription] = useState(initialPost?.metaDescription || "");
  const [focusKeyword, setFocusKeyword] = useState(initialPost?.focusKeyword || "");
  const [schemaType, setSchemaType] = useState<ManagedPost["schemaType"]>(initialPost?.schemaType || "BlogPosting");
  const [customSchema, setCustomSchema] = useState<string>(initialPost?.customSchema || "");
  const [isCustomSchemaActive, setIsCustomSchemaActive] = useState(Boolean(initialPost?.customSchema));

  // Key Takeaways Highlights
  const [keyTakeaways, setKeyTakeaways] = useState<string[]>(initialPost?.keyTakeaways || []);

  // UI States
  const [isCodeView, setIsCodeView] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savingStatus, setSavingStatus] = useState<BlogStatus>("published");
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"visual" | "preview" | "seo">("visual");
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [imageModalTab, setImageModalTab] = useState<"upload" | "presets" | "url">("upload");
  const [customInsertUrl, setCustomInsertUrl] = useState("");
  const [customInsertCaption, setCustomInsertCaption] = useState("");
  const [customInsertAlt, setCustomInsertAlt] = useState("");
  const [isUploadingCoverImage, setIsUploadingCoverImage] = useState(false);
  const [isUploadingModalImage, setIsUploadingModalImage] = useState(false);

  // In-content Image Alt Text & Editing State
  const [editImageModalOpen, setEditImageModalOpen] = useState(false);
  const [editImageSrc, setEditImageSrc] = useState("");
  const [editImageAlt, setEditImageAlt] = useState("");
  const [editImageCaption, setEditImageCaption] = useState("");
  const [editImageSuccessMsg, setEditImageSuccessMsg] = useState<string | null>(null);
  const selectedImgElementRef = useRef<HTMLImageElement | null>(null);

  // All Article Images Alt Text Manager State
  const [allImagesModalOpen, setAllImagesModalOpen] = useState(false);
  const [articleImagesList, setArticleImagesList] = useState<
    { index: number; src: string; alt: string; caption: string }[]
  >([]);
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [selectedLinkText, setSelectedLinkText] = useState("");
  const [linkOpenInNewTab, setLinkOpenInNewTab] = useState(true);
  const [wordModalOpen, setWordModalOpen] = useState(false);
  const [wordInputHtml, setWordInputHtml] = useState("");
  const [isImportingDocx, setIsImportingDocx] = useState(false);
  const [docxSuccessMessage, setDocxSuccessMessage] = useState<string | null>(null);

  const editorRef = useRef<HTMLDivElement>(null);
  const savedRangeRef = useRef<Range | null>(null);
  const wordPasteAreaRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const coverImageFileInputRef = useRef<HTMLInputElement>(null);
  const modalImageFileInputRef = useRef<HTMLInputElement>(null);

  // Pre-load mammoth script in background so Word doc parsing is instant
  useEffect(() => {
    getMammoth().catch(() => {});
  }, []);

  // Parse and import .docx Word Document File
  async function handleDocxFileUpload(file: File) {
    if (!file || !file.name.toLowerCase().endsWith(".docx")) {
      setErrorMessage("Please upload a valid Microsoft Word (.docx) document.");
      return;
    }

    setIsImportingDocx(true);
    setErrorMessage(null);

    try {
      let rawHtml = "";

      const arrayBuffer = await file.arrayBuffer();
      const mammoth = await getMammoth();
      if (mammoth && typeof mammoth.convertToHtml === "function") {
        const mammothOptions: any = {
          styleMap: [
            "p[style-name='Title'] => h1:fresh",
            "p[style-name='Subtitle'] => h2:fresh",
            "p[style-name='Heading 1'] => h2:fresh",
            "p[style-name='Heading 2'] => h2:fresh",
            "p[style-name='Heading 3'] => h3:fresh",
            "p[style-name='Heading 4'] => h4:fresh",
            "p[style-name='Heading 5'] => h5:fresh",
            "p[style-name='Heading 6'] => h6:fresh",
            "p[style-name='Header'] => h2:fresh",
            "p[style-name='Subheader'] => h3:fresh",
            "p[style-name='Quote'] => blockquote:fresh",
            "p[style-name='Intense Quote'] => blockquote:fresh",
            "r[style-name='Strong'] => strong",
            "r[style-name='Emphasis'] => em",
            "u => u",
            "strike => s",
            "table => table",
            "tr => tr",
            "th => th",
            "td => td",
          ],
        };

        if (mammoth.images && typeof mammoth.images.imgElement === "function") {
          mammothOptions.convertImage = mammoth.images.imgElement((image: any) => {
            return image.read("base64").then((imageBuffer: string) => {
              return {
                src: `data:${image.contentType};base64,${imageBuffer}`,
              };
            });
          });
        }

        const result = await mammoth.convertToHtml({ arrayBuffer }, mammothOptions);
        rawHtml = result.value || "";
      }

      if (!rawHtml || !rawHtml.trim()) {
        setErrorMessage("The uploaded Word document appears to be empty or contains unsupported content.");
        return;
      }

      const cleanedHtml = cleanPastedWordHtml(rawHtml);

      // Auto-extract title from first heading or document filename
      let extractedTitle = "";
      const hMatch = rawHtml.match(/<h[1-2][^>]*>([\s\S]*?)<\/h[1-2]>/i);
      if (hMatch && hMatch[1]) {
        extractedTitle = hMatch[1].replace(/<[^>]+>/g, "").trim();
      } else {
        const cleanFileName = file.name.replace(/\.docx$/i, "").replace(/[-_]+/g, " ");
        extractedTitle = cleanFileName.charAt(0).toUpperCase() + cleanFileName.slice(1);
      }

      if (extractedTitle) {
        setTitle(extractedTitle);
        const generatedSlug = extractedTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "");
        if (generatedSlug) {
          setSlug(generatedSlug);
          setIsSlugManual(false);
        }
        setMetaTitle(`${extractedTitle} | BSi Innovation`);
      }

      // Auto-assign descriptive fallback alt to any docx image missing alt
      let finalHtml = cleanedHtml;
      if (typeof window !== "undefined") {
        const parser = new DOMParser();
        const docxDoc = parser.parseFromString(cleanedHtml, "text/html");
        const docxImgs = docxDoc.querySelectorAll("img");
        if (docxImgs.length > 0) {
          docxImgs.forEach((img, idx) => {
            if (!img.getAttribute("alt") || !img.getAttribute("alt")?.trim()) {
              const fallbackAlt = `${extractedTitle || "Article illustration"} - Diagram ${idx + 1}`;
              img.setAttribute("alt", fallbackAlt);
              img.setAttribute("title", fallbackAlt);
            }
          });
          finalHtml = docxDoc.body.innerHTML;
        }
      }

      setContentHtml(finalHtml);
      setIsCodeView(false);
      if (editorRef.current) {
        editorRef.current.innerHTML = finalHtml;
      }

      setDocxSuccessMessage(`Successfully imported "${file.name}" with tables, headings, and formatting!`);
      setWordModalOpen(false);
      setTimeout(() => setDocxSuccessMessage(null), 6000);
    } catch (err) {
      console.error("Error importing docx file:", err);
      setErrorMessage(
        err instanceof Error
          ? `Error parsing Word document: ${err.message}`
          : "Failed to parse the Word document. Please ensure it is a valid .docx file."
      );
    } finally {
      setIsImportingDocx(false);
    }
  }

  // Synchronize initial content to contentEditable ref
  useEffect(() => {
    if (editorRef.current && activeTab === "visual" && !isCodeView) {
      if (editorRef.current.innerHTML !== contentHtml) {
        editorRef.current.innerHTML = contentHtml;
      }
    }
  }, [activeTab, isCodeView, contentHtml]);

  // Auto-generate slug and meta title from title
  useEffect(() => {
    if (!isSlugManual && title) {
      const generatedSlug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setSlug(generatedSlug);
    }
  }, [title, isSlugManual]);

  // Continually track selection in editor
  useEffect(() => {
    function handleGlobalSelectionChange() {
      if (!editorRef.current) return;
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        if (editorRef.current.contains(range.commonAncestorContainer)) {
          savedRangeRef.current = range.cloneRange();
          const text = sel.toString();
          if (text) {
            setSelectedLinkText(text);
          }
        }
      }
    }

    document.addEventListener("selectionchange", handleGlobalSelectionChange);
    return () => {
      document.removeEventListener("selectionchange", handleGlobalSelectionChange);
    };
  }, []);

  // Save current active selection / cursor range inside the contentEditable canvas
  function saveCurrentSelection() {
    if (typeof window === "undefined" || !editorRef.current) return;
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      if (editorRef.current.contains(range.commonAncestorContainer)) {
        savedRangeRef.current = range.cloneRange();
        const text = sel.toString();
        if (text) {
          setSelectedLinkText(text);
        }
      }
    }
  }

  // Restore saved selection to the window
  function restoreSavedSelection(): Range | null {
    if (typeof window === "undefined" || !editorRef.current) return null;
    const sel = window.getSelection();
    if (!sel) return null;
    if (
      savedRangeRef.current &&
      editorRef.current.contains(savedRangeRef.current.commonAncestorContainer) &&
      savedRangeRef.current.commonAncestorContainer.isConnected
    ) {
      try {
        sel.removeAllRanges();
        sel.addRange(savedRangeRef.current);
        return savedRangeRef.current;
      } catch {
        return null;
      }
    }
    return null;
  }

  // Execute Rich Text commands (WYSIWYG execCommand)
  function execCmd(command: string, value: string | undefined = undefined) {
    if (editorRef.current) {
      editorRef.current.focus();
    }
    restoreSavedSelection();
    document.execCommand(command, false, value);
    saveCurrentSelection();
    if (editorRef.current) {
      setContentHtml(editorRef.current.innerHTML);
    }
  }

  // Guaranteed Block / Heading Formatter (H2, H3, Paragraph)
  function applyHeading(tag: "h2" | "h3" | "p") {
    if (!editorRef.current) return;
    editorRef.current.focus();

    restoreSavedSelection();

    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) {
      document.execCommand("formatBlock", false, `<${tag}>`);
      if (editorRef.current) {
        editorRef.current.querySelectorAll("h1 span, h2 span, h3 span, h4 span, h5 span, h6 span").forEach((s) => {
          s.replaceWith(...Array.from(s.childNodes));
        });
        setContentHtml(editorRef.current.innerHTML);
      }
      return;
    }

    const range = sel.getRangeAt(0);

    // If selection is inside editor
    if (editorRef.current.contains(range.commonAncestorContainer)) {
      // Find closest enclosing block container inside editor
      let blockNode: Node | null = range.commonAncestorContainer;
      while (
        blockNode &&
        blockNode !== editorRef.current &&
        !["P", "H1", "H2", "H3", "H4", "H5", "H6", "DIV", "BLOCKQUOTE", "LI", "TD", "TH"].includes(
          (blockNode as HTMLElement).nodeName?.toUpperCase() || ""
        )
      ) {
        blockNode = blockNode.parentNode;
      }

      // If text is not inside any block (direct text node of editor), wrap the line
      if (!blockNode || blockNode === editorRef.current) {
        if (!range.collapsed) {
          const selectedContent = range.extractContents();
          const newElem = document.createElement(tag);
          newElem.appendChild(selectedContent);
          if (tag === "h2" || tag === "h3") {
            cleanHeadingNode(newElem, tag);
          } else {
            newElem.querySelectorAll("div, font, span").forEach((s) => s.replaceWith(...Array.from(s.childNodes)));
            newElem.removeAttribute("class");
            newElem.setAttribute("style", "margin: 1rem 0; line-height: 1.75; color: #000000;");
          }
          range.insertNode(newElem);

          // Place cursor after new heading
          const newRange = document.createRange();
          newRange.selectNodeContents(newElem);
          sel.removeAllRanges();
          sel.addRange(newRange);
          savedRangeRef.current = newRange.cloneRange();
        } else {
          // Standard formatBlock
          document.execCommand("formatBlock", false, `<${tag}>`);
        }
      } else if (
        blockNode.parentNode &&
        editorRef.current.contains(blockNode) &&
        !["LI", "TD", "TH"].includes((blockNode as HTMLElement).nodeName?.toUpperCase() || "")
      ) {
        // Direct conversion of existing block to the target tag
        const newElem = document.createElement(tag);
        while (blockNode.firstChild) {
          newElem.appendChild(blockNode.firstChild);
        }
        if (tag === "h2" || tag === "h3") {
          cleanHeadingNode(newElem, tag);
        } else {
          newElem.querySelectorAll("div, font, span").forEach((s) => s.replaceWith(...Array.from(s.childNodes)));
          newElem.removeAttribute("class");
          newElem.setAttribute("style", "margin: 1rem 0; line-height: 1.75; color: #000000;");
        }
        blockNode.parentNode.replaceChild(newElem, blockNode);

        // Reselect contents
        const newRange = document.createRange();
        newRange.selectNodeContents(newElem);
        sel.removeAllRanges();
        sel.addRange(newRange);
        savedRangeRef.current = newRange.cloneRange();
      } else {
        // Nested block fallback
        try {
          document.execCommand("formatBlock", false, `<${tag}>`);
        } catch {
          document.execCommand("formatBlock", false, tag);
        }
      }
    } else {
      document.execCommand("formatBlock", false, `<${tag}>`);
    }

    // Clean any spans or redundant wrappers inside any headings throughout editorRef
    if (editorRef.current) {
      editorRef.current.querySelectorAll("h1 span, h2 span, h3 span, h4 span, h5 span, h6 span").forEach((s) => {
        s.replaceWith(...Array.from(s.childNodes));
      });
      editorRef.current.querySelectorAll("h1 strong, h1 b, h2 strong, h2 b, h3 strong, h3 b").forEach((b) => {
        b.replaceWith(...Array.from(b.childNodes));
      });
      setContentHtml(editorRef.current.innerHTML);
    }

    saveCurrentSelection();
  }

  // W3C Standards Compliant HTML Inserter at Active Cursor / Saved Range (Never jumps to top)
  function insertHtmlAtCursor(html: string) {
    if (!editorRef.current) return;

    // 1. Retrieve active range or restore saved range BEFORE any focus action to prevent browser setting cursor to index 0
    let range: Range | null = null;
    const sel = window.getSelection();

    if (
      savedRangeRef.current &&
      editorRef.current.contains(savedRangeRef.current.commonAncestorContainer) &&
      savedRangeRef.current.commonAncestorContainer.isConnected
    ) {
      range = savedRangeRef.current;
    } else if (sel && sel.rangeCount > 0) {
      const r = sel.getRangeAt(0);
      if (editorRef.current.contains(r.commonAncestorContainer) && r.commonAncestorContainer.isConnected) {
        range = r;
      }
    }

    // Is the payload a block element (table, figure, blockquote, hr, h2, h3, div)?
    const isBlockHtml = /^\s*<(table|figure|blockquote|hr|h[1-6]|div|ul|ol|p)[\s>]/i.test(html);

    if (range && editorRef.current.contains(range.commonAncestorContainer)) {
      if (sel) {
        try {
          sel.removeAllRanges();
          sel.addRange(range);
        } catch {}
      }

      if (isBlockHtml) {
        // Find top-level block container directly under editorRef
        let blockContainer: Node | null = range.commonAncestorContainer;
        if (blockContainer.nodeType === Node.TEXT_NODE) {
          blockContainer = blockContainer.parentNode;
        }
        while (
          blockContainer &&
          blockContainer.parentNode &&
          blockContainer.parentNode !== editorRef.current &&
          blockContainer !== editorRef.current
        ) {
          blockContainer = blockContainer.parentNode;
        }

        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = html.trim();
        const frag = document.createDocumentFragment();
        let lastCreatedNode: ChildNode | null = null;
        while (tempDiv.firstChild) {
          lastCreatedNode = frag.appendChild(tempDiv.firstChild);
        }

        if (blockContainer && blockContainer !== editorRef.current && blockContainer.parentNode === editorRef.current) {
          const isEmptyP =
            blockContainer.nodeName.toUpperCase() === "P" &&
            (!blockContainer.textContent?.trim() || blockContainer.textContent.trim() === "");

          if (isEmptyP) {
            editorRef.current.replaceChild(frag, blockContainer);
          } else {
            if (blockContainer.nextSibling) {
              editorRef.current.insertBefore(frag, blockContainer.nextSibling);
            } else {
              editorRef.current.appendChild(frag);
            }
          }
        } else {
          range.deleteContents();
          range.insertNode(frag);
        }

        // Add a blank paragraph after the block element so typing can continue smoothly
        const nextP = document.createElement("p");
        nextP.setAttribute("style", "margin: 1rem 0; line-height: 1.75; color: #000000;");
        nextP.innerHTML = "<br>";
        if (lastCreatedNode && lastCreatedNode.parentNode) {
          if (lastCreatedNode.nextSibling) {
            lastCreatedNode.parentNode.insertBefore(nextP, lastCreatedNode.nextSibling);
          } else {
            lastCreatedNode.parentNode.appendChild(nextP);
          }
        } else {
          editorRef.current.appendChild(nextP);
        }

        if (sel) {
          const newRange = document.createRange();
          newRange.setStart(nextP, 0);
          newRange.collapse(true);
          sel.removeAllRanges();
          sel.addRange(newRange);
          savedRangeRef.current = newRange.cloneRange();
        }
      } else {
        // Inline element insertion (like <a> links, formatting, spans)
        range.deleteContents();
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = html;
        const frag = document.createDocumentFragment();
        let lastNode: ChildNode | null = null;
        while (tempDiv.firstChild) {
          lastNode = frag.appendChild(tempDiv.firstChild);
        }
        range.insertNode(frag);

        if (lastNode && sel) {
          const newRange = document.createRange();
          newRange.setStartAfter(lastNode);
          newRange.collapse(true);
          sel.removeAllRanges();
          sel.addRange(newRange);
          savedRangeRef.current = newRange.cloneRange();
        }
      }

      setContentHtml(editorRef.current.innerHTML);
      return;
    }

    // Fallback if no cursor was active inside the editor: append to bottom/end (never at top)
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html.trim();
    while (tempDiv.firstChild) {
      editorRef.current.appendChild(tempDiv.firstChild);
    }
    const trailingP = document.createElement("p");
    trailingP.setAttribute("style", "margin: 1rem 0; line-height: 1.75; color: #000000;");
    trailingP.innerHTML = "<br>";
    editorRef.current.appendChild(trailingP);

    if (sel) {
      const newRange = document.createRange();
      newRange.setStart(trailingP, 0);
      newRange.collapse(true);
      sel.removeAllRanges();
      sel.addRange(newRange);
      savedRangeRef.current = newRange.cloneRange();
    }

    setContentHtml(editorRef.current.innerHTML);
  }

  // Paste HTML exactly at the caret (splits the current paragraph if needed, no extra blank lines)
  function pasteHtmlAtCursor(html: string) {
    const editor = editorRef.current;
    if (!editor) return;

    // Prefer the live selection at paste time; fall back to the saved range
    const sel = window.getSelection();
    let range: Range | null = null;
    if (sel && sel.rangeCount > 0) {
      const r = sel.getRangeAt(0);
      if (editor.contains(r.commonAncestorContainer)) range = r;
    }
    if (
      !range &&
      savedRangeRef.current &&
      savedRangeRef.current.commonAncestorContainer.isConnected &&
      editor.contains(savedRangeRef.current.commonAncestorContainer)
    ) {
      range = savedRangeRef.current;
    }
    if (!range) {
      insertHtmlAtCursor(html);
      return;
    }

    // Parse pasted HTML and trim whitespace-only text nodes at the edges
    const tpl = document.createElement("template");
    tpl.innerHTML = html.trim();
    const frag = tpl.content;
    const isBlank = (n: Node | null) => !!n && n.nodeType === Node.TEXT_NODE && !n.textContent?.trim();
    while (isBlank(frag.firstChild)) frag.removeChild(frag.firstChild!);
    while (isBlank(frag.lastChild)) frag.removeChild(frag.lastChild!);
    if (!frag.firstChild) return;

    const BLOCK_TAGS = /^(P|DIV|H[1-6]|UL|OL|LI|TABLE|FIGURE|BLOCKQUOTE|HR|PRE|SECTION|ARTICLE|HEADER|FOOTER)$/;
    const isBlockNode = (n: Node) => n.nodeType === Node.ELEMENT_NODE && BLOCK_TAGS.test(n.nodeName.toUpperCase());

    // A single pasted paragraph is inserted inline (just its contents) so no new line is created
    if (
      frag.childNodes.length === 1 &&
      ["P", "DIV"].includes(frag.firstChild.nodeName.toUpperCase()) &&
      !Array.from(frag.firstChild.childNodes).some(isBlockNode)
    ) {
      const only = frag.firstChild;
      while (only.firstChild) frag.insertBefore(only.firstChild, only);
      frag.removeChild(only);
    }

    const hasBlocks = Array.from(frag.childNodes).some(isBlockNode);
    const lastNode = frag.lastChild;

    range.deleteContents();

    if (hasBlocks) {
      // Find the paragraph / heading that contains the caret
      let block: Node | null = range.startContainer;
      while (block && block !== editor && !/^(P|H[1-6]|PRE)$/.test(block.nodeName.toUpperCase())) {
        block = block.parentNode;
      }

      if (block && block !== editor && block.parentNode) {
        // Split that block at the caret: [head] + pasted blocks + [tail]
        const tailRange = document.createRange();
        tailRange.setStart(range.startContainer, range.startOffset);
        tailRange.setEnd(block, block.childNodes.length);
        const tailContent = tailRange.extractContents();
        const tail = (block as Element).cloneNode(false) as Element;
        tail.appendChild(tailContent);

        const parent = block.parentNode;
        const after = block.nextSibling;
        parent.insertBefore(frag, after);
        if (tail.textContent?.trim() || tail.querySelector("img, iframe, video, br")) {
          parent.insertBefore(tail, lastNode ? lastNode.nextSibling : after);
        }
        if (!block.textContent?.trim() && !(block as Element).querySelector("img, iframe, video")) {
          parent.removeChild(block);
        }
      } else {
        range.insertNode(frag);
      }
    } else {
      range.insertNode(frag);
    }

    // Place caret right after the pasted content
    if (lastNode && lastNode.isConnected && sel) {
      const newRange = document.createRange();
      if (lastNode.nodeType === Node.ELEMENT_NODE && isBlockNode(lastNode)) {
        newRange.selectNodeContents(lastNode);
        newRange.collapse(false);
      } else {
        newRange.setStartAfter(lastNode);
        newRange.collapse(true);
      }
      sel.removeAllRanges();
      sel.addRange(newRange);
      savedRangeRef.current = newRange.cloneRange();
    }

    setContentHtml(editor.innerHTML);
  }

  // Handle Direct Canvas Paste (Ctrl+V / Cmd+V)
  function handleVisualPaste(e: React.ClipboardEvent<HTMLDivElement>) {
    const html = e.clipboardData.getData("text/html");
    const plain = e.clipboardData.getData("text/plain");

    if (!html && !plain) {
      return; // Allow native paste if clipboardData is empty
    }

    e.preventDefault();

    let insertData = "";
    // If plain text contains raw HTML markup (e.g. <article>...<table>... or <h2>...)
    if (plain && isHtmlString(plain)) {
      insertData = cleanPastedWordHtml(plain);
    } else if (html && html.trim().length > 0) {
      insertData = cleanPastedWordHtml(html);
    } else if (plain) {
      if (plain.includes("\t")) {
        insertData = convertTabDelimitedToTable(plain);
      } else {
        insertData = plain
          .split(/\r?\n\r?\n/)
          .map((p) => `<p style="margin: 1rem 0; line-height: 1.75; color: #000000;">${p.replace(/\r?\n/g, "<br>")}</p>`)
          .join("");
      }
    }

    if (insertData) {
      // Auto-extract Title if Title is currently empty and pasted HTML contains an H1 tag
      if (!title.trim() && plain && /<h1[^>]*>([^<]+)<\/h1>/i.test(plain)) {
        const match = plain.match(/<h1[^>]*>([^<]+)<\/h1>/i);
        if (match && match[1]) setTitle(match[1].trim());
      }
      pasteHtmlAtCursor(insertData);
    }
  }

  // Handle Dedicated Modal Word/Docs Paste
  function handleInsertWordFromModal() {
    const rawHtml = wordPasteAreaRef.current?.innerHTML;
    const rawText = wordPasteAreaRef.current?.innerText || wordInputHtml;

    if (rawText && isHtmlString(rawText)) {
      const cleaned = cleanPastedWordHtml(rawText);
      insertHtmlAtCursor(cleaned);
    } else if (rawHtml && isHtmlString(rawHtml)) {
      const cleaned = cleanPastedWordHtml(rawHtml);
      insertHtmlAtCursor(cleaned);
    } else if (rawText && rawText.includes("\t")) {
      const tableHtml = convertTabDelimitedToTable(rawText);
      insertHtmlAtCursor(tableHtml);
    } else if (rawText && rawText.trim()) {
      insertHtmlAtCursor(
        rawText
          .split(/\r?\n\r?\n/)
          .map((p) => `<p style="margin: 1rem 0; line-height: 1.75; color: #000000;">${p.replace(/\r?\n/g, "<br>")}</p>`)
          .join("")
      );
    }
    setWordModalOpen(false);
    setWordInputHtml("");
  }

  // Helper to find the active Table, Row, and Cell at current selection
  function findActiveTableCellAndTable(): {
    cell: HTMLTableCellElement | null;
    row: HTMLTableRowElement | null;
    table: HTMLTableElement | null;
  } {
    const sel = window.getSelection();
    let cell: HTMLTableCellElement | null = null;
    let row: HTMLTableRowElement | null = null;
    let table: HTMLTableElement | null = null;

    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      let node: Node | null = range.commonAncestorContainer;
      if (node.nodeType === Node.TEXT_NODE) node = node.parentNode;

      while (node && node !== editorRef.current) {
        const tagName = (node as HTMLElement).tagName?.toLowerCase();
        if (tagName === "td" || tagName === "th") cell = node as HTMLTableCellElement;
        if (tagName === "tr") row = node as HTMLTableRowElement;
        if (tagName === "table") {
          table = node as HTMLTableElement;
          break;
        }
        node = node.parentNode;
      }
    }

    // Fallback: If no cell was actively focused, select the first/last table in the editor
    if (!table && editorRef.current) {
      table = editorRef.current.querySelector("table");
      if (table) {
        const rows = table.querySelectorAll("tr");
        if (rows.length > 0) {
          row = rows[rows.length - 1];
          const cells = row.querySelectorAll("td, th");
          if (cells.length > 0) cell = cells[cells.length - 1] as HTMLTableCellElement;
        }
      }
    }

    return { cell, row, table };
  }

  // Insert a Table into the Visual Canvas at current cursor position
  function handleInsertTable() {
    saveCurrentSelection();
    const tableHtml = `
      <table style="width: 100%; border-collapse: collapse; margin: 1.5rem 0; border: 1px solid #cbd5e1; font-size: 0.875rem; color: #000000; background-color: #ffffff;" border="1">
        <thead>
          <tr>
            <th style="background-color: #f1f5f9; color: #000000; font-weight: 700; padding: 10px 14px; border: 1px solid #cbd5e1; text-align: left;">Header Column 1</th>
            <th style="background-color: #f1f5f9; color: #000000; font-weight: 700; padding: 10px 14px; border: 1px solid #cbd5e1; text-align: left;">Header Column 2</th>
            <th style="background-color: #f1f5f9; color: #000000; font-weight: 700; padding: 10px 14px; border: 1px solid #cbd5e1; text-align: left;">Header Column 3</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="background-color: #f8fafc; color: #000000; font-weight: normal; padding: 10px 14px; border: 1px solid #cbd5e1; vertical-align: top;">Row 1 Item</td>
            <td style="background-color: #ffffff; color: #000000; font-weight: normal; padding: 10px 14px; border: 1px solid #cbd5e1; vertical-align: top;">Description / Value</td>
            <td style="background-color: #ffffff; color: #000000; font-weight: normal; padding: 10px 14px; border: 1px solid #cbd5e1; vertical-align: top;">Status / Notes</td>
          </tr>
          <tr>
            <td style="background-color: #f8fafc; color: #000000; font-weight: normal; padding: 10px 14px; border: 1px solid #cbd5e1; vertical-align: top;">Row 2 Item</td>
            <td style="background-color: #ffffff; color: #000000; font-weight: normal; padding: 10px 14px; border: 1px solid #cbd5e1; vertical-align: top;">Description / Value</td>
            <td style="background-color: #ffffff; color: #000000; font-weight: normal; padding: 10px 14px; border: 1px solid #cbd5e1; vertical-align: top;">Status / Notes</td>
          </tr>
        </tbody>
      </table>
    `;
    insertHtmlAtCursor(tableHtml);
  }

  // Add Row to Current Table
  function handleAddTableRow() {
    const { table, row } = findActiveTableCellAndTable();
    if (!table) {
      handleInsertTable();
      return;
    }

    const numCols = table.rows[0]?.cells.length || 3;
    const insertIndex = row ? row.rowIndex + 1 : -1;
    const newRow = table.insertRow(insertIndex);
    newRow.setAttribute("style", "border-bottom: 1px solid #cbd5e1;");

    for (let i = 0; i < numCols; i++) {
      const newCell = newRow.insertCell(i);
      newCell.innerHTML = "New cell";
      const bg = i === 0 ? "#f8fafc" : "#ffffff";
      newCell.setAttribute(
        "style",
        `background-color: ${bg}; padding: 10px 14px; border: 1px solid #cbd5e1; color: #000000; vertical-align: top;`
      );
    }

    if (editorRef.current) setContentHtml(editorRef.current.innerHTML);
  }

  // Delete Row from Current Table
  function handleDeleteTableRow() {
    const { table, row } = findActiveTableCellAndTable();
    if (!table || !row) return;

    if (table.rows.length <= 1) {
      table.remove();
    } else {
      table.deleteRow(row.rowIndex);
    }

    if (editorRef.current) setContentHtml(editorRef.current.innerHTML);
  }

  // Add Column to Current Table
  function handleAddTableColumn() {
    const { table, cell } = findActiveTableCellAndTable();
    if (!table) return;

    const colIdx = cell ? cell.cellIndex + 1 : -1;

    for (let i = 0; i < table.rows.length; i++) {
      const r = table.rows[i];
      const isHeader = i === 0 && r.cells[0]?.tagName.toLowerCase() === "th";

      if (isHeader) {
        const newTh = document.createElement("th");
        newTh.innerHTML = "New Header";
        newTh.setAttribute(
          "style",
          "background-color: #f1f5f9; color: #000000; font-weight: 700; padding: 10px 14px; border: 1px solid #cbd5e1; text-align: left;"
        );
        if (colIdx >= 0 && colIdx < r.cells.length) {
          r.insertBefore(newTh, r.cells[colIdx]);
        } else {
          r.appendChild(newTh);
        }
      } else {
        const newTd = r.insertCell(colIdx >= 0 && colIdx < r.cells.length ? colIdx : -1);
        newTd.innerHTML = "New cell";
        newTd.setAttribute(
          "style",
          "background-color: #ffffff; padding: 10px 14px; border: 1px solid #cbd5e1; color: #000000; vertical-align: top;"
        );
      }
    }

    if (editorRef.current) setContentHtml(editorRef.current.innerHTML);
  }

  // Delete Column from Current Table
  function handleDeleteTableColumn() {
    const { table, cell } = findActiveTableCellAndTable();
    if (!table || !cell) return;

    const colIdx = cell.cellIndex;
    const numCols = table.rows[0]?.cells.length || 0;

    if (numCols <= 1) {
      table.remove();
    } else {
      for (let i = 0; i < table.rows.length; i++) {
        if (table.rows[i].cells.length > colIdx) {
          table.rows[i].deleteCell(colIdx);
        }
      }
    }

    if (editorRef.current) setContentHtml(editorRef.current.innerHTML);
  }

  // Delete Entire Table
  function handleDeleteEntireTable() {
    const { table } = findActiveTableCellAndTable();
    if (table) {
      table.remove();
      if (editorRef.current) setContentHtml(editorRef.current.innerHTML);
    }
  }

  // Applies a typed image URL or path, or renames the uploaded cover to a new SEO filename
  async function handleApplyCustomImageName(customText: string) {
    const cleanInput = customText.trim();
    if (!cleanInput) return;

    if (/^(https:\/\/|\/)/.test(cleanInput)) {
      setImage(cleanInput);
      setImageInputText(cleanInput);
      setImageLoadError(false);
      setRenameSuccessMsg("✓ Linked to image URL");
      setTimeout(() => setRenameSuccessMsg(null), 3500);
      return;
    }

    if (image.startsWith("data:")) {
      setErrorMessage("This image is embedded in the article because Firebase Storage isn't enabled, so it has no filename to change.");
      return;
    }

    setIsRenamingImage(true);
    setErrorMessage(null);
    try {
      const url = await renameBlogImage(image, cleanInput.replace(/\.[a-z0-9]+$/i, ""));
      setImage(url);
      setImageInputText(url);
      setImageLoadError(false);
      setRenameSuccessMsg("✓ Image renamed");
      setTimeout(() => setRenameSuccessMsg(null), 4000);
    } catch (err) {
      setImageInputText(image);
      setErrorMessage(err instanceof Error ? err.message : "Could not rename the image.");
    } finally {
      setIsRenamingImage(false);
    }
  }

  // Handle Cover Image upload from drive/computer
  async function handleCoverImageUpload(file: File) {
    if (!file) return;
    setIsUploadingCoverImage(true);
    setErrorMessage(null);
    try {
      const uploaded = await uploadBlogImage(file, slug.trim());
      setImage(uploaded.url);
      setImageInputText(uploaded.hosted ? uploaded.url : "");
      setImageLoadError(false);
      setRenameSuccessMsg(uploaded.hosted ? "✓ Image uploaded" : "✓ Image embedded in the article (Firebase Storage isn't enabled)");
      setTimeout(() => setRenameSuccessMsg(null), 5000);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to upload cover image.");
    } finally {
      setIsUploadingCoverImage(false);
    }
  }

  // Handle Document In-Body Image upload from drive/computer
  async function handleModalImageUpload(file: File, altText?: string, caption?: string) {
    if (!file) return;
    setIsUploadingModalImage(true);
    setErrorMessage(null);
    try {
      const { url: uploadedUrl } = await uploadBlogImage(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ");
      const displayAlt = altText?.trim() || cleanName;
      const displayCaption = caption?.trim() || "";
      handleInsertImage(uploadedUrl, displayAlt, displayCaption);
      setImageModalOpen(false);
      setCustomInsertCaption("");
      setCustomInsertAlt("");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to upload image into document.");
    } finally {
      setIsUploadingModalImage(false);
    }
  }

  // Insert an Image into the Visual Canvas at current cursor position
  function handleInsertImage(url: string, altText: string, caption?: string) {
    setImageModalOpen(false);
    const cleanAlt = altText.trim() || caption?.trim() || title.trim() || "Blog article image";
    const safeAlt = escapeHtml(cleanAlt);
    const safeCaption = caption?.trim() ? escapeHtml(caption.trim()) : "";
    const imgHtml = `
      <figure style="margin: 1.5rem 0;">
        <img src="${escapeHtml(url)}" alt="${safeAlt}" title="${safeAlt}" style="border-radius: 16px; width: 100%; height: auto; box-shadow: 0 4px 12px rgba(0,0,0,0.08); display: block; cursor: pointer;" />
        ${safeCaption ? `<figcaption style="font-size: 0.75rem; color: #64748b; font-style: italic; margin-top: 0.5rem; text-align: center;">${safeCaption}</figcaption>` : ""}
      </figure>
    `;
    insertHtmlAtCursor(imgHtml);
  }

  // Open Single Image Alt Text Editor
  function handleOpenImageEdit(imgEl: HTMLImageElement) {
    selectedImgElementRef.current = imgEl;
    const currentAlt = imgEl.getAttribute("alt") || "";
    const parentFigure = imgEl.closest("figure");
    const currentCaption = parentFigure?.querySelector("figcaption")?.textContent || "";
    setEditImageSrc(imgEl.getAttribute("src") || "");
    setEditImageAlt(currentAlt);
    setEditImageCaption(currentCaption);
    setEditImageSuccessMsg(null);
    setEditImageModalOpen(true);
  }

  // Save updated Alt Text & Caption for selected image
  function handleSaveImageAlt() {
    if (!selectedImgElementRef.current) return;
    const imgEl = selectedImgElementRef.current;
    const cleanAlt = editImageAlt.trim();
    imgEl.setAttribute("alt", cleanAlt);
    imgEl.setAttribute("title", cleanAlt);

    let parentFigure = imgEl.closest("figure");
    const cleanCaption = editImageCaption.trim();
    if (cleanCaption) {
      if (!parentFigure) {
        parentFigure = document.createElement("figure");
        parentFigure.setAttribute("style", "margin: 1.5rem 0;");
        imgEl.parentNode?.insertBefore(parentFigure, imgEl);
        parentFigure.appendChild(imgEl);
      }
      let figcaption = parentFigure.querySelector("figcaption");
      if (!figcaption) {
        figcaption = document.createElement("figcaption");
        figcaption.setAttribute(
          "style",
          "font-size: 0.75rem; color: #64748b; font-style: italic; margin-top: 0.5rem; text-align: center;"
        );
        parentFigure.appendChild(figcaption);
      }
      figcaption.textContent = cleanCaption;
    } else if (parentFigure) {
      const figcaption = parentFigure.querySelector("figcaption");
      if (figcaption) figcaption.remove();
    }

    if (editorRef.current) {
      setContentHtml(editorRef.current.innerHTML);
    }
    setEditImageSuccessMsg("✓ Alt text saved successfully!");
    setTimeout(() => {
      setEditImageModalOpen(false);
      setEditImageSuccessMsg(null);
    }, 900);
  }

  // Delete selected image from article canvas
  function handleDeleteSelectedImage() {
    if (!selectedImgElementRef.current) return;
    const imgEl = selectedImgElementRef.current;
    const parentFigure = imgEl.closest("figure");
    if (parentFigure) {
      parentFigure.remove();
    } else {
      imgEl.remove();
    }
    if (editorRef.current) {
      setContentHtml(editorRef.current.innerHTML);
    }
    setEditImageModalOpen(false);
  }

  // Open Manager for All Article Images
  function handleOpenAllImagesModal() {
    const root = editorRef.current || document.createElement("div");
    if (!editorRef.current) root.innerHTML = contentHtml;

    const imgs = root.querySelectorAll("img");
    const list: { index: number; src: string; alt: string; caption: string }[] = [];
    imgs.forEach((img, idx) => {
      const parentFigure = img.closest("figure");
      const caption = parentFigure?.querySelector("figcaption")?.textContent || "";
      list.push({
        index: idx,
        src: img.getAttribute("src") || "",
        alt: img.getAttribute("alt") || "",
        caption,
      });
    });
    setArticleImagesList(list);
    setAllImagesModalOpen(true);
  }

  // Save All Images Alt Texts
  function handleSaveAllImagesAlt() {
    if (!editorRef.current) return;
    const imgs = editorRef.current.querySelectorAll("img");
    articleImagesList.forEach((item) => {
      if (imgs[item.index]) {
        imgs[item.index].setAttribute("alt", item.alt.trim());
        imgs[item.index].setAttribute("title", item.alt.trim());
      }
    });
    setContentHtml(editorRef.current.innerHTML);
    setAllImagesModalOpen(false);
  }

  // Insert Callout Box at current cursor position
  function handleInsertCallout() {
    saveCurrentSelection();
    const calloutHtml = `
      <blockquote style="margin: 1.25rem 0; border-left: 4px solid #0066ff; background-color: #f8fafc; padding: 1rem 1.25rem; font-style: italic; font-weight: 600; color: #000000; border-radius: 0 12px 12px 0;">
        Key note: enter your highlight or tip here.
      </blockquote>
    `;
    insertHtmlAtCursor(calloutHtml);
  }

  // Open Link Inserter / Text to Link Modal
  function handleOpenLinkModal() {
    saveCurrentSelection();
    const sel = window.getSelection();
    const text = sel?.toString() || selectedLinkText || "";
    setSelectedLinkText(text);

    // Check if selection or parent is already an anchor link
    let existingHref = "";
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      let node: Node | null = range.commonAncestorContainer;
      if (node.nodeType === Node.TEXT_NODE) node = node.parentNode;
      while (node && node !== editorRef.current) {
        if ((node as HTMLElement).tagName?.toLowerCase() === "a") {
          existingHref = (node as HTMLAnchorElement).getAttribute("href") || "";
          if (!text) {
            setSelectedLinkText(node.textContent || "");
          }
          break;
        }
        node = node.parentNode;
      }
    }

    setLinkUrl(existingHref);
    setLinkModalOpen(true);
  }

  // Convert selected text or insert link at exact cursor location
  function handleInsertLink() {
    if (!linkUrl.trim()) return;
    let url = linkUrl.trim();
    if (
      !url.startsWith("http://") &&
      !url.startsWith("https://") &&
      !url.startsWith("mailto:") &&
      !url.startsWith("tel:") &&
      !url.startsWith("#") &&
      !url.startsWith("/")
    ) {
      url = `https://${url}`;
    }

    setLinkModalOpen(false);

    const displayLabel = selectedLinkText.trim() || url;
    const targetAttr = linkOpenInNewTab ? ' target="_blank" rel="noopener noreferrer"' : "";
    const linkHtml = `<a href="${escapeHtml(url)}"${targetAttr} style="color: #0c4a6e; font-weight: 700; text-decoration: none;">${escapeHtml(displayLabel)}</a>`;

    insertHtmlAtCursor(linkHtml);
    setLinkUrl("");
    setSelectedLinkText("");
  }

  // Remove / Unlink selected link
  function handleUnlink() {
    setLinkModalOpen(false);
    restoreSavedSelection();
    execCmd("unlink");
    setLinkUrl("");
    setSelectedLinkText("");
  }

  // Key Takeaways Handlers
  function addTakeaway() {
    setKeyTakeaways([...keyTakeaways, ""]);
  }

  function updateTakeaway(idx: number, text: string) {
    const updated = [...keyTakeaways];
    updated[idx] = text;
    setKeyTakeaways(updated);
  }

  function removeTakeaway(idx: number) {
    const updated = [...keyTakeaways];
    updated.splice(idx, 1);
    setKeyTakeaways(updated);
  }

  // Current field values, for the live JSON-LD preview
  function schemaJson() {
    return JSON.stringify(
      buildArticleSchema({
        slug: slug.trim() || "article-slug",
        title: title.trim() || "Article Title",
        excerpt: excerpt.trim(),
        image,
        publishedAt,
        author: { name: authorName.trim() || DEFAULT_AUTHOR, role: authorRole.trim() },
        metaDescription: metaDescription.trim() || excerpt.trim(),
        schemaType,
        category,
      }),
      null,
      2
    );
  }

  // Save as draft, or publish to the website
  async function handleSave(status: BlogStatus) {
    if (!title.trim()) {
      setErrorMessage("Please enter an Article Title before saving.");
      return;
    }
    if (!slug.trim()) {
      setErrorMessage("Please provide a valid URL slug.");
      return;
    }

    const currentHtml = isCodeView
      ? contentHtml
      : editorRef.current?.innerHTML || contentHtml;

    // Clean any lingering Word spans, redundant markup, or messy spans before saving
    const sanitizedHtml = cleanPastedWordHtml(currentHtml, { detectHeadings: false });

    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = sanitizedHtml;
    const plainText = (tempDiv.textContent || "").replace(/\s+/g, " ").trim();
    if (!plainText && !tempDiv.querySelector("img, table")) {
      setErrorMessage("Please write or paste your article content in the canvas.");
      return;
    }

    if (isCustomSchemaActive && customSchema.trim()) {
      try {
        JSON.parse(customSchema);
      } catch {
        setActiveTab("seo");
        setErrorMessage("The custom JSON-LD isn't valid JSON. Fix it or turn the override off.");
        return;
      }
    }

    const autoExcerpt =
      excerpt.trim() ||
      (plainText.length > 160 ? `${plainText.slice(0, 160).trim()}...` : plainText);
    const words = plainText ? plainText.split(" ").length : 0;

    const payload: ManagedPost = {
      slug: slug.trim(),
      title: title.trim(),
      excerpt: autoExcerpt,
      category,
      readTime: readTime.trim() || `${Math.max(1, Math.ceil(words / 220))} min read`,
      publishedAt: publishedAt || todayIso(),
      featured,
      image: image.trim(),
      imageAlt: imageAlt.trim() || title.trim(),
      imageFit,
      author: { name: authorName.trim() || DEFAULT_AUTHOR, role: authorRole.trim() },
      metaTitle: metaTitle.trim() || `${title.trim()} | BSi Innovation`,
      metaDescription: metaDescription.trim() || autoExcerpt,
      focusKeyword: focusKeyword.trim(),
      keyTakeaways: keyTakeaways.map((t) => t.trim()).filter(Boolean),
      contentHtml: sanitizedHtml,
      schemaType: schemaType || "BlogPosting",
      customSchema: isCustomSchemaActive ? customSchema.trim() : "",
      status,
    };

    setContentHtml(sanitizedHtml);
    if (editorRef.current && !isCodeView) {
      editorRef.current.innerHTML = sanitizedHtml;
    }

    setIsSaving(true);
    setSavingStatus(status);
    setErrorMessage(null);
    try {
      await saveManagedPost(payload, initialPost?.slug ?? null);

      // Automatically sync published post to llms.txt on the live server
      try {
        await fetch("/api/update-llms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: payload.title,
            slug: payload.slug,
            excerpt: payload.excerpt || payload.metaDescription,
            action: status === "published" ? "publish" : "delete",
          }),
        });
      } catch {
        // Non-blocking: build script also synchronizes llms.txt
      }

      setSaveSuccess(true);
      setTimeout(() => {
        onSaved(status === "published" ? "Article published to the website & synced to llms.txt." : "Draft saved. It isn't visible on the website.");
      }, 800);
    } catch (err) {
      console.error("Failed to save blog post:", err);
      setErrorMessage(err instanceof Error ? `Failed to save: ${err.message}` : "Failed to save the article. Check your connection.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    if (!initialPost?.slug) return;
    if (confirm(`Are you sure you want to permanently delete "${initialPost.title}"?`)) {
      setIsSaving(true);
      try {
        await deleteManagedPost(initialPost.slug);

        // Remove from live llms.txt if present
        try {
          await fetch("/api/update-llms", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              slug: initialPost.slug,
              action: "delete",
            }),
          });
        } catch {
          // Non-blocking
        }

        onSaved("Article deleted.");
      } catch (err) {
        console.error("Delete failed:", err);
        setErrorMessage("Failed to delete post.");
      } finally {
        setIsSaving(false);
      }
    }
  }

  return (
    <div className="space-y-6 text-slate-800">
      {/* Top Action Header Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-white border border-slate-100 p-4 sm:p-5 shadow-[0_4px_24px_rgba(0,0,0,0.02)]"
      >
        <div className="flex items-center gap-3">
          <button
            onClick={onCancel}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Back to All Articles"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066ff]">
              {initialPost ? "Edit Existing Article" : "Visual Document Editor (Word / Gutenberg)"}
            </span>
            <h1 className="text-base sm:text-lg font-black text-slate-900 truncate max-w-sm sm:max-w-md">
              {title || "Untitled Article Draft"}
            </h1>
          </div>
        </div>

        {/* Tab Switcher & Publish Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex rounded-full bg-slate-100/90 p-1 border border-slate-200/60 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab("visual")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full transition-all ${
                activeTab === "visual"
                  ? "bg-slate-950 text-white shadow-xs font-extrabold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Visual Editor</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full transition-all ${
                activeTab === "preview"
                  ? "bg-slate-950 text-white shadow-xs font-extrabold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Live Article Preview</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("seo")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full transition-all ${
                activeTab === "seo"
                  ? "bg-slate-950 text-white shadow-xs font-extrabold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Search className="h-3.5 w-3.5 text-[#0066ff]" />
              <span>SEO Control Suite</span>
            </button>
          </div>

          {initialPost && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isSaving}
              className="flex items-center gap-1.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">Delete</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleSave("draft")}
            disabled={isSaving}
            className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 px-4 py-2.5 text-xs font-bold transition-all disabled:opacity-60"
          >
            {isSaving && savingStatus === "draft" ? "Saving..." : "Save Draft"}
          </button>

          <button
            type="button"
            onClick={() => handleSave("published")}
            disabled={isSaving}
            className="flex items-center gap-2 rounded-2xl bg-[#0066ff] hover:bg-[#0052cc] text-white px-5 py-2.5 text-xs font-bold shadow-[0_4px_14px_rgba(0,102,255,0.3)] transition-all disabled:opacity-60"
          >
            {isSaving && savingStatus === "published" ? (
              <span>Publishing...</span>
            ) : saveSuccess ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span>Saved!</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Publish to Website</span>
              </>
            )}
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2 rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs font-bold text-amber-900">
          <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {docxSuccessMessage && (
        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-bold text-emerald-900 shadow-xs">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{docxSuccessMessage}</span>
        </div>
      )}

      {/* Hidden File Input for .docx Upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            handleDocxFileUpload(file);
            e.target.value = "";
          }
        }}
        className="hidden"
      />

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 8 Columns: Visual WYSIWYG Editor */}
        <div className="lg:col-span-8 space-y-6">

          {/* TAB 1: HEAVY-LEVEL VISUAL WYSIWYG EDITOR */}
          {activeTab === "visual" && (
            <div className="rounded-[28px] bg-white border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              
              {/* Document Header: Title & Slug */}
              <div className="p-6 sm:p-8 border-b border-slate-100 space-y-4 rounded-t-[28px]">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter Article Title (H1 Header)..."
                  className="w-full text-2xl sm:text-3xl font-black text-slate-900 placeholder:text-slate-300 border-none outline-none bg-transparent"
                />

                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                  <span className="font-bold text-slate-500">Permalink:</span>
                  <span>{siteConfig.url}/blog/</span>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => {
                      setIsSlugManual(true);
                      setSlug(e.target.value);
                    }}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-[#0066ff] focus:bg-white focus:outline-none"
                    placeholder="post-slug"
                  />
                </div>

                <div>
                  <textarea
                    rows={2}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Short executive summary / deck (2-3 sentences for Google snippet and hero)..."
                    className="w-full text-xs text-slate-600 placeholder:text-slate-400 rounded-xl bg-slate-50/60 p-3 border border-slate-100 focus:bg-white focus:border-[#0066ff] focus:outline-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Sticky Formatting Toolbar & Workspace Banner */}
              <div
                style={{ position: "sticky", top: 0, zIndex: 30 }}
                className="sticky top-0 z-30 bg-slate-50 border-y border-slate-200/90 shadow-sm"
              >
                {/* Heavy-Level Visual WYSIWYG Formatting Toolbar */}
                <div className="px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold border-b border-slate-200/60">
                
                {/* Left Formatting Trays */}
                <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 text-slate-700">
                  
                  {/* Headings */}
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={() => applyHeading("h2")}
                    className="rounded-lg bg-white border border-slate-200 px-2.5 py-1.5 hover:bg-slate-100 text-slate-900 text-xs font-extrabold cursor-pointer"
                    title="Section Heading (H2)"
                  >
                    H2
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={() => applyHeading("h3")}
                    className="rounded-lg bg-white border border-slate-200 px-2 py-1.5 hover:bg-slate-100 text-slate-800 text-xs font-bold cursor-pointer"
                    title="Subheading (H3)"
                  >
                    H3
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={() => applyHeading("p")}
                    className="rounded-lg bg-white border border-slate-200 px-2 py-1.5 hover:bg-slate-100 text-slate-600 text-xs cursor-pointer"
                    title="Regular Paragraph"
                  >
                    ¶
                  </button>

                  <div className="h-4 w-px bg-slate-200 mx-1" />

                  {/* Inline Styles */}
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={() => execCmd("bold")}
                    className="rounded-lg bg-white border border-slate-200 p-1.5 hover:bg-slate-100 text-slate-800 cursor-pointer"
                    title="Bold (Ctrl+B)"
                  >
                    <Bold className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={() => execCmd("italic")}
                    className="rounded-lg bg-white border border-slate-200 p-1.5 hover:bg-slate-100 text-slate-800 cursor-pointer"
                    title="Italic (Ctrl+I)"
                  >
                    <Italic className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={() => execCmd("underline")}
                    className="rounded-lg bg-white border border-slate-200 p-1.5 hover:bg-slate-100 text-slate-800 cursor-pointer"
                    title="Underline (Ctrl+U)"
                  >
                    <Underline className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={() => execCmd("strikeThrough")}
                    className="rounded-lg bg-white border border-slate-200 p-1.5 hover:bg-slate-100 text-slate-800 cursor-pointer"
                    title="Strikethrough"
                  >
                    <Strikethrough className="h-3.5 w-3.5" />
                  </button>

                  <div className="h-4 w-px bg-slate-200 mx-1" />

                  {/* Convert Text to Link Button */}
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={handleOpenLinkModal}
                    className="flex items-center gap-1 rounded-lg bg-blue-50 text-[#0066ff] border border-blue-200 px-2.5 py-1.5 hover:bg-blue-100 font-bold cursor-pointer"
                    title="Convert Selected Text to Link (Ctrl+K)"
                  >
                    <Link2 className="h-3.5 w-3.5" />
                    <span>Link</span>
                  </button>

                  <div className="h-4 w-px bg-slate-200 mx-1" />

                  {/* Lists */}
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={() => execCmd("insertUnorderedList")}
                    className="rounded-lg bg-white border border-slate-200 p-1.5 hover:bg-slate-100 text-slate-800 cursor-pointer"
                    title="Bullet List"
                  >
                    <List className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={() => execCmd("insertOrderedList")}
                    className="rounded-lg bg-white border border-slate-200 p-1.5 hover:bg-slate-100 text-slate-800 cursor-pointer"
                    title="Numbered List"
                  >
                    <ListOrdered className="h-3.5 w-3.5" />
                  </button>

                  <div className="h-4 w-px bg-slate-200 mx-1" />

                  {/* Heavy Level Elements: Table Suite, Quotes, Images */}
                  <div className="flex items-center rounded-lg bg-blue-50/90 border border-blue-200/90 p-0.5 text-xs">
                    <button
                      type="button"
                      onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                      onClick={handleInsertTable}
                      className="flex items-center gap-1 rounded-md px-2 py-1 text-[#0066ff] hover:bg-blue-100 font-bold cursor-pointer"
                      title="Insert New Formatted Table at Cursor"
                    >
                      <TableIcon className="h-3.5 w-3.5" />
                      <span>Table</span>
                    </button>
                    <div className="h-3.5 w-px bg-blue-200 mx-0.5" />
                    <button
                      type="button"
                      onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                      onClick={handleAddTableRow}
                      className="rounded-md px-1.5 py-1 text-blue-900 hover:bg-blue-100 font-bold text-[11px] cursor-pointer"
                      title="Add Row to Current Table"
                    >
                      + Row
                    </button>
                    <button
                      type="button"
                      onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                      onClick={handleDeleteTableRow}
                      className="rounded-md px-1.5 py-1 text-rose-700 hover:bg-rose-100 font-bold text-[11px] cursor-pointer"
                      title="Delete Current Row"
                    >
                      − Row
                    </button>
                    <div className="h-3.5 w-px bg-blue-200 mx-0.5" />
                    <button
                      type="button"
                      onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                      onClick={handleAddTableColumn}
                      className="rounded-md px-1.5 py-1 text-blue-900 hover:bg-blue-100 font-bold text-[11px] cursor-pointer"
                      title="Add Column to Current Table"
                    >
                      + Col
                    </button>
                    <button
                      type="button"
                      onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                      onClick={handleDeleteTableColumn}
                      className="rounded-md px-1.5 py-1 text-rose-700 hover:bg-rose-100 font-bold text-[11px] cursor-pointer"
                      title="Delete Current Column"
                    >
                      − Col
                    </button>
                    <div className="h-3.5 w-px bg-blue-200 mx-0.5" />
                    <button
                      type="button"
                      onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                      onClick={handleDeleteEntireTable}
                      className="rounded-md p-1 text-rose-600 hover:bg-rose-100 hover:text-rose-800 cursor-pointer"
                      title="Delete Entire Table"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={() => {
                      saveCurrentSelection();
                      setImageModalOpen(true);
                    }}
                    className="flex items-center gap-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1.5 hover:bg-emerald-100 cursor-pointer"
                    title="Insert Image at Cursor Position"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>Image</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenAllImagesModal}
                    className="flex items-center gap-1 rounded-lg bg-blue-50 text-[#0066ff] border border-blue-200 px-2.5 py-1.5 hover:bg-blue-100 cursor-pointer text-xs font-bold"
                    title="Review & Edit Alt Text for All Images in Article"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#0066ff]" />
                    <span>Alt Texts</span>
                  </button>

                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={handleInsertCallout}
                    className="flex items-center gap-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1.5 hover:bg-amber-100 cursor-pointer"
                    title="Insert Callout Box at Cursor Position"
                  >
                    <Quote className="h-3.5 w-3.5" />
                    <span>Callout</span>
                  </button>

                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); saveCurrentSelection(); }}
                    onClick={() => execCmd("insertHorizontalRule")}
                    className="rounded-lg bg-white border border-slate-200 p-1.5 hover:bg-slate-100 text-slate-800 cursor-pointer"
                    title="Horizontal Divider"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>

                  <div className="h-4 w-px bg-slate-200 mx-1" />

                  {/* Dedicated Word / Google Docs Paste Button */}
                  <button
                    type="button"
                    onClick={() => setWordModalOpen(true)}
                    className="flex items-center gap-1.5 rounded-lg bg-blue-50 text-[#0066ff] border border-blue-200/80 px-2.5 py-1.5 hover:bg-blue-100 font-bold cursor-pointer"
                    title="Paste entire Microsoft Word or Google Doc with preserved tables and headings"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                    <span>Paste Word / Docs</span>
                  </button>

                  {/* Direct .docx Word File Upload Button */}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isImportingDocx}
                    className="flex items-center gap-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2.5 py-1.5 hover:bg-emerald-100 font-bold cursor-pointer"
                    title="Upload Microsoft Word (.docx) file directly from your computer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>{isImportingDocx ? "Importing Doc..." : "Upload .docx File"}</span>
                  </button>
                </div>

                {/* Right: Segmented Mode Switcher & Direct Paste Indicator */}
                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-md font-bold text-[10px]">
                    Direct Word Table &amp; Doc Paste Ready
                  </span>

                  <div className="flex items-center rounded-lg bg-slate-200/80 p-0.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        const cleaned = isHtmlString(contentHtml) ? cleanPastedWordHtml(contentHtml) : contentHtml;
                        setContentHtml(cleaned);
                        if (editorRef.current) {
                          editorRef.current.innerHTML = cleaned;
                        }
                        setIsCodeView(false);
                      }}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
                        !isCodeView
                          ? "bg-white text-slate-900 shadow-xs font-extrabold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                      title="Switch to Rich Visual Document Editor"
                    >
                      <FileText className="h-3 w-3 text-[#0066ff]" />
                      <span>Visual</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (editorRef.current) {
                          setContentHtml(editorRef.current.innerHTML);
                        }
                        setIsCodeView(true);
                      }}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all ${
                        isCodeView
                          ? "bg-[#0066ff] text-white shadow-xs font-extrabold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                      title="Switch to Raw HTML Source Code"
                    >
                      <Code className="h-3 w-3" />
                      <span>&lt;&gt; HTML</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Helpful Paste & Writing Banner */}
              <div className="bg-blue-50/50 px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#0066ff] shrink-0" />
                    <span>
                      <strong>Document Workspace:</strong> Type directly below, or copy any document from <strong>Microsoft Word / Google Docs</strong> and press <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-300 text-[10px] font-mono text-slate-800">Ctrl + V</kbd>.
                    </span>
                  </div>
                  <span className="hidden lg:inline-block text-[11px] font-bold text-slate-400">
                    Tables, bold headings, lists &amp; callouts format automatically
                  </span>
                </div>
              </div>

              {/* Editable Visual Canvas (contentEditable) & Persistent HTML Source */}
              <div className="p-6 sm:p-10 min-h-[550px] rounded-b-[28px]">
                {/* HTML Source Mode (Textarea) */}
                <div className={isCodeView ? "block space-y-2" : "hidden"}>
                  <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-1">
                    <span>Raw HTML Source Code Editor</span>
                    <span className="text-[11px] text-[#0066ff]">Paste raw HTML here, then click &quot;Visual&quot; above</span>
                  </div>
                  <textarea
                    value={contentHtml}
                    onChange={(e) => {
                      const val = e.target.value;
                      setContentHtml(val);
                      if (editorRef.current) {
                        editorRef.current.innerHTML = val;
                      }
                    }}
                    rows={22}
                    className="w-full font-mono text-xs text-slate-800 bg-slate-50 p-4 rounded-2xl border border-slate-200 outline-none leading-relaxed focus:bg-white focus:border-[#0066ff]"
                    placeholder="Enter or paste raw HTML code here..."
                  />
                </div>

                {/* Visual Canvas Mode (contentEditable) */}
                <div className={!isCodeView ? "block" : "hidden"}>
                  <div
                    ref={editorRef}
                    contentEditable
                    suppressContentEditableWarning
                    onClick={(e) => {
                      const target = e.target as HTMLElement;
                      if (target && target.tagName.toLowerCase() === "img") {
                        e.preventDefault();
                        e.stopPropagation();
                        handleOpenImageEdit(target as HTMLImageElement);
                      }
                    }}
                    onPaste={handleVisualPaste}
                    onMouseUp={saveCurrentSelection}
                    onKeyUp={saveCurrentSelection}
                    onSelect={saveCurrentSelection}
                    onPointerUp={saveCurrentSelection}
                    onBlur={saveCurrentSelection}
                    onKeyDown={(e) => {
                      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                        e.preventDefault();
                        saveCurrentSelection();
                        handleOpenLinkModal();
                      }
                    }}
                    onInput={() => {
                      saveCurrentSelection();
                      if (editorRef.current) {
                        setContentHtml(editorRef.current.innerHTML);
                      }
                    }}
                    data-placeholder="Start typing, or paste formatted content from Microsoft Word, Google Docs or HTML..."
                    className="admin-canvas text-base sm:text-[17px] leading-relaxed outline-none min-h-[500px]"
                  />
                </div>
              </div>

              {/* Key Takeaways Highlights Box */}
              <div className="p-6 sm:p-8 bg-slate-50/70 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                    <Sparkles className="h-4 w-4 text-[#0066ff]" />
                    <span>Key Takeaway Highlights (shown above the article)</span>
                  </div>
                  <button
                    type="button"
                    onClick={addTakeaway}
                    className="text-xs font-bold text-[#0066ff] hover:underline"
                  >
                    + Add Highlight Bullet
                  </button>
                </div>

                <div className="space-y-2">
                  {keyTakeaways.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-blue-100 text-[#0066ff] flex items-center justify-center text-[10px] font-black shrink-0">
                        {idx + 1}
                      </span>
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => updateTakeaway(idx, e.target.value)}
                        placeholder="Actionable takeaway bullet..."
                        className="flex-1 rounded-xl bg-white border border-slate-200 px-3 py-1.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-[#0066ff]"
                      />
                      <button
                        type="button"
                        onClick={() => removeTakeaway(idx)}
                        className="text-slate-400 hover:text-rose-500 p-1"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: LIVE ARTICLE PREVIEW */}
          {activeTab === "preview" && (
            <div className="rounded-[28px] bg-white border border-slate-100 p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0066ff] bg-blue-50 px-3 py-1 rounded-full inline-block mb-3">
                  {category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                  {title || "Untitled Article"}
                </h2>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-400 mt-3">
                  <span>{authorName}</span>
                  <span>•</span>
                  <span>{formatDate(publishedAt)}</span>
                  {readTime && <span>•</span>}
                  <span>{readTime}</span>
                </div>
              </div>

              {/* Cover Image Preview */}
              {image && (
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-100">
                  <img src={image} alt={title} className="w-full h-full object-cover" />
                </div>
              )}

              {/* Key Takeaways */}
              {keyTakeaways.length > 0 && (
                <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#0066ff]">
                    <Sparkles className="h-4 w-4" />
                    <span>Key Takeaways</span>
                  </div>
                  <ul className="space-y-2">
                    {keyTakeaways.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-slate-800">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Rich HTML Content Rendered Exactly As On Live Site */}
              <div
                className="admin-canvas text-base leading-relaxed"
                dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(contentHtml) }}
              />
            </div>
          )}

          {/* TAB 3: COMPLETE SEO CONTROL SUITE */}
          {activeTab === "seo" && (
            <div className="rounded-[28px] bg-white border border-slate-100 p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] space-y-6">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066ff] block mb-1">
                  On-Page SEO Optimization Suite
                </span>
                <h3 className="text-xl font-black text-slate-900">
                  Full Search Engine Metadata Control
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Control exact titles, metadata, snippets, and open-graph tags for Google &amp; Bing crawler bots.
                </p>
              </div>

              {/* Focus Keyword */}
              <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Target Focus Keyword
                </label>
                <input
                  type="text"
                  value={focusKeyword}
                  onChange={(e) => setFocusKeyword(e.target.value)}
                  placeholder="e.g. AI agents for customer support"
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#0066ff]"
                />
              </div>

              {/* SEO Meta Title */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    SEO Meta Title (Title Tag)
                  </label>
                  <span
                    className={`text-[11px] font-bold ${
                      metaTitle.length >= 50 && metaTitle.length <= 60
                        ? "text-emerald-600"
                        : metaTitle.length > 60
                        ? "text-amber-600"
                        : "text-slate-400"
                    }`}
                  >
                    {metaTitle.length}/60 chars (Recommended: 50–60)
                  </span>
                </div>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder="e.g. Where AI Agents Create Real Value | BSi Innovation"
                  className="w-full text-xs font-semibold text-slate-900 border border-slate-200 rounded-xl p-3 focus:border-[#0066ff] focus:outline-none"
                />
              </div>

              {/* SEO Meta Description */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    SEO Meta Description
                  </label>
                  <span
                    className={`text-[11px] font-bold ${
                      metaDescription.length >= 140 && metaDescription.length <= 160
                        ? "text-emerald-600"
                        : metaDescription.length > 160
                        ? "text-amber-600"
                        : "text-slate-400"
                    }`}
                  >
                    {metaDescription.length}/160 chars (Recommended: 140–160)
                  </span>
                </div>
                <textarea
                  rows={4}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="Compelling 150-160 character description designed to increase click-through rate on Google search results."
                  className="w-full text-xs text-slate-800 border border-slate-200 rounded-xl p-3 focus:border-[#0066ff] focus:outline-none leading-relaxed"
                />
              </div>

              {/* Canonical Slug Preview */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Canonical URL Slug
                </label>
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600 font-mono">
                  <Globe className="h-4 w-4 text-[#0066ff] shrink-0" />
                  <span>{siteConfig.url}/blog/</span>
                  <strong className="text-slate-900">{slug || "article-slug"}</strong>
                </div>
              </div>

              {/* Live Google Search Preview Card */}
              <div className="rounded-2xl border border-slate-200 bg-[#f8f9fa] p-6 text-left">
                <div className="flex items-center gap-2 text-xs text-[#202124]">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[10px] text-white font-bold">
                    BSi
                  </div>
                  <div>
                    <p className="font-semibold text-xs leading-none">{siteConfig.name}</p>
                    <p className="text-[11px] text-[#5f6368] leading-none mt-0.5">
                      {siteConfig.url} &gt; blog &gt; {slug || "your-slug"}
                    </p>
                  </div>
                </div>

                <h4 className="mt-2 text-base sm:text-lg font-medium text-[#1a0dab] hover:underline cursor-pointer leading-snug">
                  {metaTitle || (title ? `${title} | BSi Innovation` : "Article Headline | BSi Innovation")}
                </h4>

                <p className="mt-1 text-xs sm:text-sm text-[#4d5156] leading-relaxed line-clamp-3">
                  {metaDescription || excerpt || siteConfig.description}
                </p>
              </div>

              {/* Schema.org Structured Data (JSON-LD) Generator */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800">
                    <Sparkles className="h-4 w-4 text-[#0066ff]" />
                    <span>Schema.org Structured Data (JSON-LD for Google)</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-md">
                    Auto-Applied to HTML
                  </span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  Configures rich snippets on Google Search (Article headline, author bio, publisher brand, publication timestamp, and thumbnail).
                </p>

                {/* Schema Type Dropdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Schema Type
                    </label>
                    <select
                      value={schemaType || "BlogPosting"}
                      onChange={(e) => setSchemaType(e.target.value as ManagedPost["schemaType"])}
                      className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-[#0066ff]"
                    >
                      <option value="BlogPosting">BlogPosting (Standard Blog Article)</option>
                      <option value="Article">Article (General Editorial &amp; Longform)</option>
                      <option value="TechArticle">TechArticle (Technical Guide)</option>
                      <option value="NewsArticle">NewsArticle (News &amp; Announcements)</option>
                      <option value="HowTo">HowTo (Step-by-Step Guide)</option>
                      <option value="FAQPage">FAQPage (Questions &amp; Answers)</option>
                    </select>
                  </div>

                  <div className="flex flex-col justify-end">
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-800 pb-2">
                      <input
                        type="checkbox"
                        checked={isCustomSchemaActive}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setIsCustomSchemaActive(checked);
                          if (checked && !customSchema.trim()) {
                            setCustomSchema(schemaJson());
                          }
                        }}
                        className="rounded border-slate-300 text-[#0066ff] focus:ring-[#0066ff] h-4 w-4"
                      />
                      <span>Enable Custom JSON-LD Override</span>
                    </label>
                  </div>
                </div>

                {/* Custom Schema Editor */}
                {isCustomSchemaActive ? (
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                      <span>Custom JSON-LD Code</span>
                      <button
                        type="button"
                        onClick={() => setCustomSchema(schemaJson())}
                        className="text-[#0066ff] hover:underline"
                      >
                        Reset to Auto-Generated Schema
                      </button>
                    </div>
                    <textarea
                      rows={10}
                      value={customSchema}
                      onChange={(e) => setCustomSchema(e.target.value)}
                      placeholder='{"@context": "https://schema.org", "@type": "BlogPosting", ...}'
                      className="w-full font-mono text-[11px] text-slate-800 bg-white border border-slate-300 rounded-xl p-3 focus:border-[#0066ff] focus:outline-none"
                    />
                  </div>
                ) : (
                  /* Auto-Generated JSON-LD Live Preview */
                  <div className="pt-2">
                    <span className="block text-[11px] font-bold text-slate-600 mb-1">
                      Auto-Generated JSON-LD Schema (Rendered on Live HTML Page):
                    </span>
                    <pre className="rounded-xl bg-slate-900 p-4 text-[11px] font-mono text-emerald-400 overflow-x-auto max-h-52">
                      {schemaJson()}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Right 4 Columns: Publishing Sidebar */}
        <div className="lg:col-span-4 space-y-6">

          {/* Publishing Settings Box */}
          <div className="rounded-[28px] bg-white border border-slate-100 p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] space-y-5">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Publishing Settings
            </h3>

            {/* Category */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ManagedPost["category"])}
                className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#0066ff]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Read Time */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Read Time
              </label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="Calculated automatically if empty"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#0066ff]"
              />
            </div>

            {/* Published Date */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Publication Date
              </label>
              <input
                type="date"
                value={publishedAt}
                onChange={(e) => setPublishedAt(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#0066ff]"
              />
            </div>

            {/* Featured Checkbox */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900">Featured Article</p>
                <p className="text-[11px] text-slate-500">Shown first on the blog page</p>
              </div>
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-5 w-5 rounded-md accent-[#0066ff] cursor-pointer"
              />
            </div>
          </div>

          {/* Author Profile Box */}
          <div className="rounded-[28px] bg-white border border-slate-100 p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <User className="h-4 w-4 text-[#0066ff]" />
              Author Credentials
            </h3>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Author Name
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. BSi Innovation"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#0066ff]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Author Title / Role
              </label>
              <input
                type="text"
                value={authorRole}
                onChange={(e) => setAuthorRole(e.target.value)}
                placeholder="Optional, e.g. Head of Engineering"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-700 focus:outline-none focus:border-[#0066ff]"
              />
            </div>
          </div>

          {/* Featured / Cover Image Box */}
          <div className="rounded-[28px] bg-white border border-slate-100 p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-[#0066ff]" />
                Cover Image
              </h3>
              <button
                type="button"
                onClick={() => {
                  setImage("");
                  setImageInputText("");
                  setImageLoadError(false);
                }}
                className="text-[11px] text-slate-400 hover:text-[#0066ff] font-medium transition-colors cursor-pointer"
              >
                Remove
              </button>
            </div>

            {/* Image Preview with Interactive Dropzone / Upload overlay */}
            <div
              onClick={() => coverImageFileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files?.[0];
                if (file) handleCoverImageUpload(file);
              }}
              className="group relative aspect-video w-full rounded-2xl overflow-hidden border-2 border-dashed border-slate-200 hover:border-[#0066ff] bg-slate-900 cursor-pointer transition-all flex flex-col items-center justify-center text-center"
            >
              {image && !imageLoadError ? (
                <>
                  <img
                    src={image}
                    alt="Cover preview"
                    onError={() => setImageLoadError(true)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-3">
                    <UploadCloud className="h-6 w-6 mb-1 drop-shadow" />
                    <span className="text-xs font-bold drop-shadow">Click or Drag to Replace Image</span>
                    <span className="text-[10px] text-slate-200">from Computer / Drive</span>
                  </div>
                </>
              ) : (
                <div className="p-4 text-center">
                  <UploadCloud className="h-8 w-8 text-[#0066ff] mx-auto mb-2" />
                  <p className="text-xs font-bold text-white">
                    {imageLoadError ? "Custom Image Active" : "Upload from Computer / Drive"}
                  </p>
                  <p className="text-[10px] text-slate-300 mt-0.5">
                    {imageLoadError ? "URL or filename specified below" : "Click or drag & drop PNG, JPG, WebP"}
                  </p>
                </div>
              )}

              {isUploadingCoverImage && (
                <div className="absolute inset-0 bg-white/85 backdrop-blur-xs flex items-center justify-center">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0066ff]">
                    <div className="h-4 w-4 border-2 border-[#0066ff] border-t-transparent rounded-full animate-spin" />
                    Uploading image...
                  </div>
                </div>
              )}
            </div>

            {/* Direct Hidden File Input */}
            <input
              ref={coverImageFileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleCoverImageUpload(file);
                e.target.value = "";
              }}
            />

            {/* Direct Upload Button */}
            <button
              type="button"
              disabled={isUploadingCoverImage}
              onClick={() => coverImageFileInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0066ff]/10 to-[#0066ff]/5 hover:from-[#0066ff]/20 hover:to-[#0066ff]/10 text-[#0066ff] font-bold text-xs py-2.5 px-3 border border-[#0066ff]/20 transition-all shadow-xs cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              {isUploadingCoverImage ? "Uploading from Drive..." : "Upload Image from Drive / Computer"}
            </button>

            {/* Preset Selector */}
            <div className="pt-2 border-t border-slate-100">
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Or Choose a Site Image:
              </label>
              <select
                value={isPresetImage ? image : "custom"}
                onChange={(e) => {
                  if (e.target.value !== "custom") {
                    setImage(e.target.value);
                    setImageInputText(e.target.value);
                    setImageLoadError(false);
                  }
                }}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#0066ff]"
              >
                {!isPresetImage && (
                  <option value="custom">★ Custom Image URL / Uploaded Photo</option>
                )}
                {PRESET_IMAGES.map((img) => (
                  <option key={img.url} value={img.url}>
                    {img.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-bold text-slate-700">
                  Custom SEO Image Filename / URL:
                </label>
                {slug && (
                  <button
                    type="button"
                    onClick={() => handleApplyCustomImageName(slug)}
                    className="text-[10px] font-bold text-[#0066ff] hover:underline cursor-pointer"
                    title="Rename the uploaded image to match the post slug for Google SEO"
                  >
                    ⚡ Rename to Blog Slug
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={imageInputText}
                  onChange={(e) => setImageInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleApplyCustomImageName(imageInputText);
                    }
                  }}
                  onBlur={() => {
                    if (imageInputText.trim() && imageInputText.trim() !== image) {
                      handleApplyCustomImageName(imageInputText);
                    }
                  }}
                  placeholder="e.g. custom-image-name, or https://..."
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-800 font-mono focus:bg-white focus:outline-none focus:border-[#0066ff]"
                />
                <button
                  type="button"
                  disabled={isRenamingImage || !imageInputText.trim() || imageInputText.trim() === image}
                  onClick={() => handleApplyCustomImageName(imageInputText)}
                  className="rounded-xl bg-[#0066ff] hover:bg-[#0052cc] disabled:opacity-40 text-white px-3 py-2.5 text-xs font-bold shadow-xs cursor-pointer shrink-0 transition-all"
                >
                  {isRenamingImage ? "..." : "Apply"}
                </button>
              </div>

              {renameSuccessMsg && (
                <p className="text-[11px] font-bold text-emerald-600 mt-1">
                  {renameSuccessMsg}
                </p>
              )}

              <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                Type a new name and click <strong>Apply</strong> or press <kbd className="px-1 py-0.5 rounded bg-slate-100 border text-[9px]">Enter</kbd> to rename an image uploaded in this session, or paste an image URL to link it.
              </p>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Image Alt Text:
              </label>
              <input
                type="text"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="Describe the image (SEO & accessibility)..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-700 focus:outline-none focus:border-[#0066ff]"
              />
              <p className="text-[10px] text-slate-400 mt-1">
                Configures the HTML <code className="text-slate-600">&lt;img alt=&quot;...&quot;&gt;</code> attribute on the frontend.
              </p>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Thumbnail Fit on Blog Cards:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setImageFit("cover")}
                  className={`rounded-xl border p-2 text-xs font-bold transition-all cursor-pointer ${
                    imageFit === "cover"
                      ? "border-[#0066ff] bg-blue-50/80 text-[#0066ff] shadow-xs"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  Cover (Full-Bleed)
                </button>
                <button
                  type="button"
                  onClick={() => setImageFit("contain")}
                  className={`rounded-xl border p-2 text-xs font-bold transition-all cursor-pointer ${
                    imageFit === "contain"
                      ? "border-[#0066ff] bg-blue-50/80 text-[#0066ff] shadow-xs"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  Contain (Show Entire Graphic)
                </button>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                Choose <strong>Contain</strong> if your thumbnail has text or diagrams that shouldn&apos;t get cropped.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Embedded Image Inserter Modal */}
      {imageModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-lg rounded-[28px] bg-white p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-[#0066ff]" />
                Insert Image into Document
              </h3>
              <button
                type="button"
                onClick={() => setImageModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Segmented Tabs */}
            <div className="flex rounded-xl bg-slate-100 p-1 gap-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setImageModalTab("upload")}
                className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  imageModalTab === "upload" ? "bg-white text-[#0066ff] shadow-xs" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Upload className="h-3.5 w-3.5" />
                From Drive / PC
              </button>
              <button
                type="button"
                onClick={() => setImageModalTab("presets")}
                className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  imageModalTab === "presets" ? "bg-white text-[#0066ff] shadow-xs" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                Site Images
              </button>
              <button
                type="button"
                onClick={() => setImageModalTab("url")}
                className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  imageModalTab === "url" ? "bg-white text-[#0066ff] shadow-xs" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Link2 className="h-3.5 w-3.5" />
                Image URL
              </button>
            </div>

            {/* TAB 1: Upload from Computer/Drive */}
            {imageModalTab === "upload" && (
              <div className="space-y-4 pt-1">
                <input
                  ref={modalImageFileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleModalImageUpload(file, customInsertAlt, customInsertCaption);
                    e.target.value = "";
                  }}
                />

                <div
                  onClick={() => modalImageFileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file) handleModalImageUpload(file, customInsertAlt, customInsertCaption);
                  }}
                  className="group cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#0066ff] hover:bg-slate-50/50 p-8 text-center transition-all"
                >
                  <div className="h-12 w-12 rounded-2xl bg-[#0066ff]/10 text-[#0066ff] flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <UploadCloud className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-bold text-slate-800">
                    Click or Drag &amp; Drop Image File
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Select any photo from your computer, hard drive, or Google Drive folder (PNG, JPG, WebP)
                  </p>
                </div>

                {isUploadingModalImage && (
                  <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#0066ff] py-2">
                    <div className="h-4 w-4 border-2 border-[#0066ff] border-t-transparent rounded-full animate-spin" />
                    Uploading and embedding image...
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Image Alt Text (SEO &amp; Accessibility):
                  </label>
                  <input
                    type="text"
                    value={customInsertAlt}
                    onChange={(e) => setCustomInsertAlt(e.target.value)}
                    placeholder="Describe what this image shows for Google SEO..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-800 focus:outline-none focus:border-[#0066ff]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Optional Caption:
                  </label>
                  <input
                    type="text"
                    value={customInsertCaption}
                    onChange={(e) => setCustomInsertCaption(e.target.value)}
                    placeholder="Describe the image caption underneath"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-800 focus:outline-none focus:border-[#0066ff]"
                  />
                </div>
              </div>
            )}

            {/* TAB 2: Presets */}
            {imageModalTab === "presets" && (
              <div className="space-y-3 pt-1">
                <p className="text-xs text-slate-500">
                  Select an image from the website to embed inside your article:
                </p>
                <div className="grid grid-cols-2 gap-3 max-h-[280px] overflow-y-auto pr-1">
                  {PRESET_IMAGES.map((img) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => handleInsertImage(img.url, img.label)}
                      className="rounded-2xl border border-slate-200 p-2 text-left hover:border-[#0066ff] hover:shadow-xs transition-all group cursor-pointer"
                    >
                      <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-100 mb-2">
                        <img src={img.url} alt={img.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <p className="text-[11px] font-bold text-slate-800 truncate">{img.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: Custom URL */}
            {imageModalTab === "url" && (
              <div className="space-y-3 pt-1">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Direct Image URL:
                  </label>
                  <input
                    type="url"
                    value={customInsertUrl}
                    onChange={(e) => setCustomInsertUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-800 focus:outline-none focus:border-[#0066ff]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Image Alt Text (SEO &amp; Accessibility):
                  </label>
                  <input
                    type="text"
                    value={customInsertAlt}
                    onChange={(e) => setCustomInsertAlt(e.target.value)}
                    placeholder="Describe what this image shows..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-800 focus:outline-none focus:border-[#0066ff]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Caption (Optional):
                  </label>
                  <input
                    type="text"
                    value={customInsertCaption}
                    onChange={(e) => setCustomInsertCaption(e.target.value)}
                    placeholder="Describe the image caption underneath"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-800 focus:outline-none focus:border-[#0066ff]"
                  />
                </div>
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    disabled={!customInsertUrl.trim()}
                    onClick={() => {
                      if (customInsertUrl.trim()) {
                        handleInsertImage(customInsertUrl.trim(), customInsertAlt.trim(), customInsertCaption.trim());
                        setCustomInsertUrl("");
                        setCustomInsertAlt("");
                        setCustomInsertCaption("");
                      }
                    }}
                    className="rounded-xl bg-[#0066ff] text-white px-5 py-2 text-xs font-bold shadow-xs disabled:opacity-50 cursor-pointer"
                  >
                    Insert Image
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Edit In-Content Image Alt Text & Caption Modal */}
      {editImageModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-lg rounded-[28px] bg-white p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-[#0066ff]" />
                Edit Image Alt Text &amp; Caption
              </h3>
              <button
                type="button"
                onClick={() => setEditImageModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Image Preview */}
            {editImageSrc && (
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 max-h-52 flex items-center justify-center border border-slate-200">
                <img
                  src={editImageSrc}
                  alt={editImageAlt || "Article image preview"}
                  className="max-h-52 w-auto object-contain mx-auto"
                />
              </div>
            )}

            <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3 text-xs text-blue-900 flex items-start gap-2">
              <Sparkles className="h-4 w-4 text-[#0066ff] shrink-0 mt-0.5" />
              <div>
                <strong>Google Image SEO &amp; Accessibility:</strong>
                <p className="text-[11px] text-blue-700 mt-0.5 leading-relaxed">
                  Alt text tells Google, AI search engines, and screen-reader users what this graphic shows.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Image Alt Text: <span className="text-[#0066ff]">*</span>
                </label>
                <input
                  type="text"
                  value={editImageAlt}
                  onChange={(e) => setEditImageAlt(e.target.value)}
                  placeholder="e.g. Multi-agent coordination architecture diagram"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3 text-xs text-slate-800 font-medium focus:bg-white focus:outline-none focus:border-[#0066ff] focus:ring-2 focus:ring-[#0066ff]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Visible Caption (Optional):
                </label>
                <input
                  type="text"
                  value={editImageCaption}
                  onChange={(e) => setEditImageCaption(e.target.value)}
                  placeholder="e.g. Figure 1: Three-stage multi-agent coordination pipeline"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3 text-xs text-slate-800 focus:bg-white focus:outline-none focus:border-[#0066ff]"
                />
              </div>
            </div>

            {editImageSuccessMsg && (
              <p className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-xl p-2 text-center">
                {editImageSuccessMsg}
              </p>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleDeleteSelectedImage}
                className="flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-3 py-2 rounded-xl transition-all cursor-pointer"
                title="Remove this image from document"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Remove Image</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditImageModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveImageAlt}
                  className="rounded-xl bg-[#0066ff] hover:bg-[#0052cc] text-white px-5 py-2 text-xs font-bold shadow-xs cursor-pointer"
                >
                  Save Alt Text
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Review All Article Images Alt Text Modal */}
      {allImagesModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-2xl rounded-[28px] bg-white p-6 sm:p-7 shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    Article Images Alt Text Manager
                  </h3>
                  <p className="text-xs text-slate-500">
                    Audit and optimize alt text for all images in this article
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAllImagesModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto py-4 flex-1 space-y-4 pr-1">
              {articleImagesList.length === 0 ? (
                <div className="text-center py-12 text-slate-500 space-y-2">
                  <ImageIcon className="h-10 w-10 text-slate-300 mx-auto" />
                  <p className="text-sm font-bold text-slate-700">No images found in article</p>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    Insert an image from the toolbar, upload a .docx file, or paste content to add graphics with SEO alt text.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
                    <span className="font-bold text-slate-700">
                      Total Images: <strong className="text-[#0066ff]">{articleImagesList.length}</strong>
                    </span>
                    {articleImagesList.filter((item) => !item.alt.trim()).length > 0 ? (
                      <span className="font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md text-[11px]">
                        ⚠️ {articleImagesList.filter((item) => !item.alt.trim()).length} image(s) missing Alt Text
                      </span>
                    ) : (
                      <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md text-[11px]">
                        ✓ All images have Alt Text
                      </span>
                    )}
                  </div>

                  <div className="space-y-3">
                    {articleImagesList.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3.5 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 transition-colors"
                      >
                        <div className="h-16 w-20 shrink-0 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 flex items-center justify-center">
                          {item.src ? (
                            <img
                              src={item.src}
                              alt={item.alt || `Image ${idx + 1}`}
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <ImageIcon className="h-6 w-6 text-slate-400" />
                          )}
                        </div>

                        <div className="flex-1 w-full space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-800">
                              Image #{idx + 1}
                            </span>
                            {!item.alt.trim() && (
                              <span className="text-[10px] font-bold text-amber-600 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                                Missing Alt Text
                              </span>
                            )}
                          </div>
                          <input
                            type="text"
                            value={item.alt}
                            onChange={(e) => {
                              const newAlt = e.target.value;
                              setArticleImagesList((prev) =>
                                prev.map((img, i) => (i === idx ? { ...img, alt: newAlt } : img))
                              );
                            }}
                            placeholder="Enter descriptive alt text for this image..."
                            className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-2 text-xs text-slate-800 font-medium focus:bg-white focus:outline-none focus:border-[#0066ff]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setAllImagesModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveAllImagesAlt}
                className="rounded-xl bg-[#0066ff] hover:bg-[#0052cc] text-white px-5 py-2 text-xs font-bold shadow-xs cursor-pointer"
              >
                Save All Alt Texts
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Link Inserter / Text to Link Modal */}
      {linkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-md rounded-[24px] bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Link2 className="h-4 w-4 text-[#0066ff]" />
                Convert Text to Link / Edit Link
              </h3>
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Text to Display:
                </label>
                <input
                  type="text"
                  value={selectedLinkText}
                  onChange={(e) => setSelectedLinkText(e.target.value)}
                  placeholder="Link text"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-[#0066ff]"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  This text will be turned into a clickable hyperlink in your article.
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Web Address (URL):
                </label>
                <input
                  type="text"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://example.com/guide"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleInsertLink();
                    }
                  }}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:border-[#0066ff]"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="linkNewTab"
                  checked={linkOpenInNewTab}
                  onChange={(e) => setLinkOpenInNewTab(e.target.checked)}
                  className="rounded border-slate-300 text-[#0066ff] focus:ring-[#0066ff]"
                />
                <label htmlFor="linkNewTab" className="text-xs text-slate-600 cursor-pointer font-medium">
                  Open link in a new tab (recommended)
                </label>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              {linkUrl ? (
                <button
                  type="button"
                  onClick={handleUnlink}
                  className="text-xs text-rose-600 hover:text-rose-800 font-bold hover:underline cursor-pointer"
                >
                  Remove Link
                </button>
              ) : (
                <div />
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLinkModalOpen(false)}
                  className="rounded-xl px-3.5 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!linkUrl.trim()}
                  onClick={handleInsertLink}
                  className="rounded-xl bg-[#0066ff] hover:bg-[#0052cc] text-white px-5 py-2 text-xs font-bold shadow-xs disabled:opacity-50 cursor-pointer transition-all"
                >
                  Insert Link
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dedicated Word / Google Docs Paste Modal */}
      {wordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-2xl rounded-[28px] bg-white p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-xl bg-blue-50 text-[#0066ff] flex items-center justify-center">
                  <FileSpreadsheet className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">Paste Word / Google Docs</h3>
                  <p className="text-xs text-slate-500">
                    Tables, bold headers, and lists will be formatted cleanly into your article.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setWordModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              {/* Click-to-upload or Dropzone Box for .docx files */}
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file && file.name.toLowerCase().endsWith(".docx")) {
                    handleDocxFileUpload(file);
                  }
                }}
                className="rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 hover:bg-blue-50 p-4 text-center cursor-pointer transition-all space-y-1.5 group"
              >
                <div className="mx-auto h-9 w-9 rounded-xl bg-white text-[#0066ff] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <Upload className="h-4 w-4" />
                </div>
                <p className="text-xs font-bold text-slate-800">
                  Click to select a <span className="text-[#0066ff]">.docx Word Document</span> from your computer
                </p>
                <p className="text-[11px] text-slate-500">
                  Or drag and drop your file here to automatically convert all tables, headings, and lists.
                </p>
              </div>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-slate-200"></div>
                <span className="flex-shrink mx-3 text-[11px] text-slate-400 font-bold uppercase">Or paste clipboard text below</span>
                <div className="flex-grow border-t border-slate-200"></div>
              </div>

              <div
                ref={wordPasteAreaRef}
                contentEditable
                suppressContentEditableWarning
                onPaste={(e) => {
                  const html = e.clipboardData.getData("text/html");
                  const plain = e.clipboardData.getData("text/plain");
                  if (html && html.trim().length > 0) {
                    e.preventDefault();
                    const cleaned = cleanPastedWordHtml(html);
                    if (wordPasteAreaRef.current) {
                      wordPasteAreaRef.current.innerHTML = cleaned;
                    }
                  } else if (plain) {
                    setWordInputHtml(plain);
                  }
                }}
                className="min-h-[160px] max-h-[260px] overflow-y-auto p-4 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#0066ff] focus:outline-none text-xs text-slate-800 leading-relaxed"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-[11px] text-slate-400 font-medium">
                Word styles, tables, and lists are automatically converted.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setWordModalOpen(false);
                    if (wordPasteAreaRef.current) wordPasteAreaRef.current.innerHTML = "";
                  }}
                  className="rounded-xl px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleInsertWordFromModal}
                  className="rounded-xl bg-[#0066ff] hover:bg-[#0052cc] text-white px-5 py-2 text-xs font-bold shadow-xs transition-colors"
                >
                  Insert Into Article Canvas
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
