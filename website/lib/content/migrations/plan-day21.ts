/**
 * 30-day plan, Day 21: the /anniversary-reminder-app page.
 *
 * The new copy ships in lib/content/seo-pages/anniversary-reminder-app.ts, but
 * the live title and the copy saved in /seoteam live in Mongo and win over the
 * code. The saved lists still promise WhatsApp, SMS and a one-tap greeting, so
 * each section is replaced whole rather than merged by id. Idempotent; the
 * build writes the live copy (published and draft).
 */
import {
  ANNIVERSARY_EXAMPLES_GROUP,
  ANNIVERSARY_GLANCE_GROUP,
  ANNIVERSARY_IPHONE_GROUP,
  anniversaryReminderAppPage as page,
} from "../seo-pages/anniversary-reminder-app";

type Plain = Record<string, unknown>;
type Result = { next: Plain; changes: string[] };

const isPlain = (v: unknown): v is Plain =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const clone = <T>(v: T): T => (v === undefined ? v : (JSON.parse(JSON.stringify(v)) as T));

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export const DAY21_PATH = "/anniversary-reminder-app";
export const DAY21_SLUG = "anniversary-reminder-app";
export const DAY21_LINK_TEXT = "anniversary reminder app";

export const DAY21_META = {
  title: page.title,
  description: page.description,
  keywords: [...page.keywords],
};

/** The /seoteam/meta override for the page. */
export function migrateDay21Meta(doc: Plain): Result {
  const next = clone(doc);
  const changes: string[] = [];
  if (next.title !== DAY21_META.title) {
    changes.push(`Title: "${String(next.title ?? "")}" -> "${DAY21_META.title}"`);
    next.title = DAY21_META.title;
  }
  if (next.description !== DAY21_META.description) {
    changes.push("Meta description rewritten");
    next.description = DAY21_META.description;
  }
  if (!same(next.keywords, DAY21_META.keywords)) {
    changes.push("Keywords updated");
    next.keywords = [...DAY21_META.keywords];
  }
  return { next, changes };
}

/** One stored /seoteam/seo-pages override (published or draft). */
export function migrateDay21PageContent(content: Plain): Result {
  const next = clone(content);
  const changes: string[] = [];
  // A key that isn't saved already falls back to the new code copy.
  const set = (target: Plain, key: string, value: unknown, label: string, always = false) => {
    if ((always || key in target) && !same(target[key], value)) {
      target[key] = clone(value);
      changes.push(label);
    }
  };

  set(next, "title", page.title, "Title tag");
  set(next, "description", page.description, "Meta description");
  set(next, "keywords", page.keywords, "Keywords");
  if (isPlain(next.hero)) {
    set(next.hero, "heading", page.hero.heading, `H1: "${page.hero.heading}"`);
    set(next.hero, "tagline", page.hero.tagline, "Line under the H1", true);
    set(next.hero, "subheading", page.hero.subheading, "First sentence with the keyword");
  }
  set(next, "contrast", page.contrast, "Contrast band");
  set(next, "features", page.features, "Features (greeting card removed)");
  set(next, "howItWorks", page.howItWorks, "How it works (greeting step removed)");
  set(next, "faq", page.faq, "FAQ");
  if (isPlain(next.cta)) {
    set(next.cta, "heading", page.cta.heading, "Closing heading");
    set(next.cta, "body", page.cta.body, "Closing text");
  }

  // The table goes under the hero, the two text H2s after the features.
  if (Array.isArray(next.layout) && next.layout.length > 0) {
    const layout = next.layout as unknown[];
    const find = (test: (it: Plain) => boolean) => layout.findIndex((it) => isPlain(it) && test(it));
    const insert = (group: { id: string; heading: string }, at: number) => {
      const has = find(
        (it) =>
          it.id === group.id ||
          (typeof it.heading === "string" && it.heading.trim().toLowerCase() === group.heading.toLowerCase()),
      );
      if (has !== -1) return;
      layout.splice(at, 0, clone(group));
      changes.push(`Added H2 "${group.heading}"`);
    };
    insert(ANNIVERSARY_GLANCE_GROUP, find((it) => it.section === "hero") + 1);
    const features = find((it) => it.section === "features");
    const faq = find((it) => it.section === "faq");
    const after = features !== -1 ? features + 1 : faq !== -1 ? faq : layout.length;
    insert(ANNIVERSARY_IPHONE_GROUP, after);
    insert(ANNIVERSARY_EXAMPLES_GROUP, find((it) => it.id === ANNIVERSARY_IPHONE_GROUP.id) + 1 || after);
  }

  return { next, changes };
}
