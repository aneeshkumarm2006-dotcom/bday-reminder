/**
 * 30-day plan, Day 9: the new "what is a half birthday" post.
 *
 * Posts live in Mongo, so the build creates it (scripts/apply-plan-content.ts,
 * step plan-day9-half-birthday-post): published at /blog/what-is-a-half-birthday,
 * or, if a post already sits at that slug, brought in line with the plan. The
 * URL, title tag and H1 are the plan's, word for word. House rule for blog
 * posts: 300 to 400 words, no em dashes. The FAQ is a normal section of the
 * body (an H2 with H3 questions), which the post page turns into FAQ schema.
 * Every function here is pure and idempotent.
 */
import { HALF_LINK_TEXT, HALF_PATH } from "../half-birthday-page";

export const DAY9_SLUG = "what-is-a-half-birthday";
export const DAY9_PATH = `/blog/${DAY9_SLUG}`;

/** The plan's title tag (stored as the post's SEO title). */
export const DAY9_TITLE = "What Is a Half Birthday? Meaning, How to Find It + 20 Ideas";

/** The keyword-led H1 (the post's title). */
export const DAY9_H1 = "What is a half birthday?";

/** Meta description (the post excerpt): 140 to 160 characters, contains the keyword. */
export const DAY9_EXCERPT =
  "What is a half birthday? It's the day six months after your birthday. See what it means, how to find yours and 20 easy half birthday ideas to try.";

/** Same byline as the plan's other post (Day 6, best birthday reminder apps). */
export const DAY9_AUTHOR = "Birthday Reminders Editorial Team";

/** Link text used when other pages point here. */
export const DAY9_LINK_TEXT = "what is a half birthday";

/** Exactly 20, as the title promises. Kept to a few words each. */
export const DAY9_IDEAS = [
  "Bake half a cake.",
  "Order a half and half pizza.",
  "Sing half of Happy Birthday.",
  "Make half moon cookies.",
  "Top a cupcake with a ½ candle.",
  "Give summer birthdays a turn at school.",
  "Throw a summer party for a winter birthday.",
  "Take your baby's six month photos.",
  "Open one small gift.",
  "Send a half birthday card.",
  "Donate half your age in dollars.",
  "Run a half marathon, or half a mile.",
  "Book a half hour massage.",
  "Take a half day off.",
  "Check in on this year's goals.",
  "Write a letter to your future self.",
  "Fill a time capsule.",
  "Eat dessert first.",
  "Host a game night.",
  "Plan a mini road trip.",
];

/** Four questions that use the keywords; the page emits FAQ schema for them. */
export const DAY9_FAQ = [
  {
    q: "What does half birthday mean?",
    a: "It's the date six months after your birthday, when you're exactly half a year older.",
  },
  {
    q: "How do I find my half birthday?",
    a: "Add six months to your birthday and keep the same day number. The table above shows the tricky dates.",
  },
  {
    q: "What are some good half birthday ideas?",
    a: "Half a cake, a ½ candle, one small gift or a summer party for a winter birthday.",
  },
  {
    q: "Do adults celebrate half birthdays?",
    a: "Some do, mostly couples and friends who like an extra excuse for dinner or a day out.",
  },
];

const row = (cells: string[]) => `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;

/** The full post body. Marker sentence below makes the migration idempotent. */
export const DAY9_BODY = [
  // Recipe item 3: the first two sentences answer the search.
  "<p>A half birthday is the day exactly six months after your birthday, the halfway point to your next one. If you were born on March 12, your half birthday is September 12.</p>",
  "<h2>Half birthday meaning</h2>",
  "<p>It isn't an official holiday, just a fun excuse to celebrate being half a year older, so seven becomes seven and a half. Schools made it popular: kids with summer birthdays miss the classroom party, so teachers mark their half birthday instead. It's also a baby's six month milestone, and a day of their own for anyone born near Christmas.</p>",
  "<h2>How to find your half birthday</h2>",
  "<p>Count forward six months and keep the same day number. If that day doesn't exist, use the last day of the month.</p>",
  "<table><thead><tr><th>Birthday</th><th>Half birthday</th></tr></thead><tbody>",
  row(["March 12", "September 12"]),
  row(["December 25", "June 25"]),
  row(["August 31", "February 28 (29 in a leap year)"]),
  row(["February 29", "August 29"]),
  "</tbody></table>",
  `<p>Rather skip the math? Our <a href="${HALF_PATH}">${HALF_LINK_TEXT}</a> finds the date and counts the days until it.</p>`,
  "<h2>20 half birthday ideas</h2>",
  `<ol>${DAY9_IDEAS.map((idea) => `<li>${idea}</li>`).join("")}</ol>`,
  "<h2>Half birthday FAQ</h2>",
  ...DAY9_FAQ.map((item) => `<h3>${item.q}</h3><p>${item.a}</p>`),
  '<p>So the real one never slips by, <a href="/signup">set up free birthday reminders</a> for everyone you love.</p>',
].join("");

const MARKER = "the halfway point to your next one";

export type Day9Post = {
  title?: string;
  slug?: string;
  metaTitle?: string;
  excerpt?: string;
  body?: string;
  status?: string;
  author?: string;
  template?: string;
  publishedAt?: Date | string | null;
};

export type Day9Next = {
  title: string;
  slug: string;
  metaTitle: string;
  excerpt: string;
  body: string;
  status: "published";
  author: string;
  template: string;
  publishedAt: Date;
};

/**
 * The post as the plan wants it. Pass the post already at the slug (or null to
 * create one); `now` becomes `publishedAt` when the post has none, or when it
 * was scheduled for later. An existing byline or template is kept.
 */
export function buildDay9Post(existing: Day9Post | null, now: Date): { next: Day9Next; changes: string[] } {
  const changes: string[] = [];
  const base = existing ?? {};
  if (!existing) changes.push(`New post at ${DAY9_PATH}`);

  const next: Day9Next = {
    title: base.title ?? "",
    slug: DAY9_SLUG,
    metaTitle: base.metaTitle ?? "",
    excerpt: base.excerpt ?? "",
    body: base.body ?? "",
    status: "published",
    author: base.author ?? "",
    template: base.template || "listicle",
    publishedAt: base.publishedAt ? new Date(base.publishedAt) : now,
  };

  if (next.title !== DAY9_H1) {
    next.title = DAY9_H1;
    changes.push(`H1: "${DAY9_H1}"`);
  }
  if (next.metaTitle !== DAY9_TITLE) {
    next.metaTitle = DAY9_TITLE;
    changes.push(`Title tag: "${DAY9_TITLE}"`);
  }
  if (next.excerpt !== DAY9_EXCERPT) {
    next.excerpt = DAY9_EXCERPT;
    changes.push("Meta description (excerpt)");
  }
  if (!next.body.includes(MARKER)) {
    next.body = DAY9_BODY;
    changes.push("Body: meaning, how to find yours, table, 20 ideas, FAQ, 300 to 400 words");
  }
  if (!next.author.trim()) {
    next.author = DAY9_AUTHOR;
    if (existing) changes.push(`Author: ${DAY9_AUTHOR}`);
  }
  if (existing && existing.status !== "published") changes.push("Published");
  if (existing && (!existing.publishedAt || next.publishedAt.getTime() > now.getTime())) {
    next.publishedAt = now;
    changes.push("Publish date: now");
  }
  return { next, changes };
}
