import { describe, expect, it } from "vitest";

import { faqFromPostHtml } from "@/lib/blog/faq";
import { sanitizePostHtml } from "@/lib/blog/sanitize";
import { buildPostTitle } from "@/lib/blog/seo-meta";

import { DEFAULT_NAV } from "../defaults";
import {
  DAY18_BODY,
  DAY18_EXCERPT,
  DAY18_FAQ,
  DAY18_H1,
  DAY18_PATH,
  DAY18_TITLE,
  addCountdownPostToFooter,
  buildDay18Post,
} from "../migrations/plan-day18";
import { DAY17_PATH } from "../migrations/plan-day17";

const NOW = new Date("2026-12-26T12:00:00Z");
const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

describe("Day 18: Snapchat birthday countdown post", () => {
  it("renders the plan's title tag word for word", () => {
    expect(DAY18_PATH).toBe("/blog/birthday-countdown-instagram-snapchat");
    expect(buildPostTitle({ title: DAY18_H1, metaTitle: DAY18_TITLE })).toEqual({ absolute: DAY18_TITLE });
  });

  it("follows the recipe", () => {
    const copy = plain(DAY18_BODY.replace(/<table>[\s\S]*<\/table>/, "").replace(/<h2>[^<]*FAQ<\/h2>[\s\S]*$/, ""));
    const words = copy.split(" ").length;
    console.log(`Day 18 written copy: ${words} words`);
    expect(words).toBeGreaterThanOrEqual(400);
    expect(words).toBeLessThanOrEqual(800);
    expect(DAY18_BODY).toContain("<table>");
    expect(DAY18_BODY + DAY18_EXCERPT).not.toMatch(/[—–]/);
    expect(DAY18_EXCERPT.length).toBeGreaterThanOrEqual(140);
    expect(DAY18_EXCERPT.length).toBeLessThanOrEqual(160);
    for (const kw of ["snapchat birthday countdown", "birthday countdown on snapchat", "birthday countdown for instagram", "how to do birthday countdown on instagram"]) expect(DAY18_BODY.toLowerCase()).toContain(kw);
    expect(DAY18_BODY).not.toContain("connect.facebook.net");
  });

  it("turns the visible FAQ into the FAQ schema, and survives the sanitizer", () => {
    expect(faqFromPostHtml(DAY18_BODY)).toEqual(DAY18_FAQ);
    expect(plain(sanitizePostHtml(DAY18_BODY))).toBe(plain(DAY18_BODY));
  });

  it("creates the post once and adds the footer link after the Day 17 post", () => {
    const { next, changes } = buildDay18Post(null, NOW);
    expect(changes).toHaveLength(1);
    expect(buildDay18Post(next, NOW).changes).toEqual([]);
    // An existing draft is updated and published, not duplicated.
    expect(buildDay18Post({ ...next, status: "draft", body: "" }, NOW).changes).toEqual([`Update ${DAY18_PATH}`]);
    const hrefs = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!.links.map((l) => l.href);
    expect(hrefs.indexOf(DAY18_PATH)).toBe(hrefs.indexOf(DAY17_PATH) + 1);
    const saved = { footer: { groups: [{ id: "footer-explore", title: "Explore", links: [] }] } } as never;
    const once = addCountdownPostToFooter(saved);
    expect(once.changes).toHaveLength(1);
    expect(addCountdownPostToFooter(once.next).changes).toHaveLength(0);
  });
});
