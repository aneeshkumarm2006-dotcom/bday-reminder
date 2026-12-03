import { parse, type HTMLElement } from "node-html-parser";

/**
 * FAQ pairs written into a post body, for FAQ schema.
 *
 * A post's FAQ is an ordinary section of its HTML: an H2 that says "FAQ" (or
 * "Frequently asked questions"), then each question as an H3 ending in "?" and
 * its answer in the first paragraph (or list) under it. Only that first block
 * counts, so a closing line after the last question isn't swallowed into its
 * answer. Reading the schema from the visible body means the markup can't
 * describe questions the page no longer shows. Pure: no DB, no Next imports.
 */
const FAQ_HEADING = /\bfaqs?\b|frequently asked questions/i;

const text = (el: HTMLElement) => el.text.replace(/[\s\u00a0]+/g, " ").trim();

export function faqFromPostHtml(html: string): { q: string; a: string }[] {
  if (!html || !/<h2/i.test(html)) return [];
  let root: HTMLElement;
  try {
    root = parse(html);
  } catch {
    return [];
  }

  const items: { q: string; a: string }[] = [];
  let inFaq = false;
  let current: { q: string; a: string[] } | null = null;
  const flush = () => {
    if (current && current.a.length > 0) items.push({ q: current.q, a: current.a.join(" ") });
    current = null;
  };

  for (const el of root.childNodes) {
    if (!("tagName" in el) || !(el as HTMLElement).tagName) continue;
    const node = el as HTMLElement;
    const tag = node.tagName.toLowerCase();
    if (tag === "h2") {
      flush();
      inFaq = FAQ_HEADING.test(text(node));
      continue;
    }
    if (!inFaq) continue;
    if (tag === "h3") {
      flush();
      const q = text(node);
      if (q.endsWith("?")) current = { q, a: [] };
    } else if (current && (tag === "p" || tag === "ul" || tag === "ol")) {
      const a = text(node);
      if (a) (current as { a: string[] }).a.push(a);
      flush();
    }
  }
  flush();
  return items;
}
