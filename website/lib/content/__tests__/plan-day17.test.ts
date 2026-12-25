import { describe, expect, it } from "vitest";

import { faqFromPostHtml } from "@/lib/blog/faq";
import { sanitizePostHtml } from "@/lib/blog/sanitize";
import { buildPostTitle } from "@/lib/blog/seo-meta";

import { DEFAULT_NAV } from "../defaults";
import {
  DAY17_BODY,
  DAY17_EXCERPT,
  DAY17_FAQ,
  DAY17_H1,
  DAY17_PATH,
  DAY17_TITLE,
  addFacebookPostToFooter,
  buildDay17Post,
} from "../migrations/plan-day17";
import { DAY16_PATH } from "../migrations/plan-day16";

const NOW = new Date("2026-12-25T12:00:00Z");
const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

describe("Day 17: birthday reminder in Facebook post", () => {
  it("renders the plan's title tag word for word", () => {
    expect(DAY17_PATH).toBe("/blog/facebook-birthday-reminders");
    expect(buildPostTitle({ title: DAY17_H1, metaTitle: DAY17_TITLE })).toEqual({ absolute: DAY17_TITLE });
  });

  it("follows the recipe", () => {
    const copy = plain(DAY17_BODY.replace(/<table>[\s\S]*<\/table>/, "").replace(/<h2>[^<]*FAQ<\/h2>[\s\S]*$/, ""));
    const words = copy.split(" ").length;
    console.log(`Day 17 written copy: ${words} words`);
    expect(words).toBeGreaterThanOrEqual(400);
    expect(words).toBeLessThanOrEqual(800);
    expect(DAY17_BODY).toContain("<table>");
    expect(DAY17_BODY + DAY17_EXCERPT).not.toMatch(/[—–]/);
    expect(DAY17_EXCERPT.length).toBeGreaterThanOrEqual(140);
    expect(DAY17_EXCERPT.length).toBeLessThanOrEqual(160);
    for (const kw of ["birthday list facebook", "birthday reminder facebook"]) expect(DAY17_BODY.toLowerCase()).toContain(kw);
    expect(DAY17_BODY).not.toContain("connect.facebook.net");
  });

  it("turns the visible FAQ into the FAQ schema, and survives the sanitizer", () => {
    expect(faqFromPostHtml(DAY17_BODY)).toEqual(DAY17_FAQ);
    expect(plain(sanitizePostHtml(DAY17_BODY))).toBe(plain(DAY17_BODY));
  });

  it("creates the post once and adds the footer link after the Day 16 post", () => {
    const { next, changes } = buildDay17Post(null, NOW);
    expect(changes).toHaveLength(1);
    expect(buildDay17Post(next, NOW).changes).toEqual([]);
    // An existing draft is updated and published, not duplicated.
    expect(buildDay17Post({ ...next, status: "draft", body: "" }, NOW).changes).toEqual([`Update ${DAY17_PATH}`]);
    const hrefs = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!.links.map((l) => l.href);
    expect(hrefs.indexOf(DAY17_PATH)).toBe(hrefs.indexOf(DAY16_PATH) + 1);
    const saved = { footer: { groups: [{ id: "footer-explore", title: "Explore", links: [] }] } } as never;
    const once = addFacebookPostToFooter(saved);
    expect(once.changes).toHaveLength(1);
    expect(addFacebookPostToFooter(once.next).changes).toHaveLength(0);
  });
});
