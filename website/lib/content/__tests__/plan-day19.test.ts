import { describe, expect, it } from "vitest";

import { faqFromPostHtml } from "@/lib/blog/faq";
import { sanitizePostHtml } from "@/lib/blog/sanitize";
import { buildPostTitle } from "@/lib/blog/seo-meta";

import nextConfig from "../../../next.config";
import { DEFAULT_NAV } from "../defaults";
import { DAY18_PATH } from "../migrations/plan-day18";
import {
  DAY19_BODY,
  DAY19_EXCERPT,
  DAY19_FAQ,
  DAY19_H1,
  DAY19_OLD_SLUGS,
  DAY19_PATH,
  DAY19_TITLE,
  addCountdownIdeasToFooter,
  buildDay19Post,
  relinkToCountdownIdeas,
} from "../migrations/plan-day19";

const NOW = new Date("2026-12-27T12:00:00Z");
const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

describe("Day 19: birthday countdown ideas post", () => {
  it("renders the plan's title tag word for word", () => {
    expect(DAY19_PATH).toBe("/blog/birthday-countdown-ideas");
    expect(buildPostTitle({ title: DAY19_H1, metaTitle: DAY19_TITLE })).toEqual({ absolute: DAY19_TITLE });
  });

  it("has exactly 25 numbered ideas and follows the recipe", () => {
    const numbers = [...DAY19_BODY.matchAll(/<h3>(\d+)\. /g)].map((m) => Number(m[1]));
    expect(numbers).toEqual(Array.from({ length: 25 }, (_, i) => i + 1));
    const copy = plain(DAY19_BODY.replace(/<table>[\s\S]*<\/table>/, "").replace(/<h2>[^<]*FAQ<\/h2>[\s\S]*$/, ""));
    const words = copy.split(" ").length;
    console.log(`Day 19 written copy: ${words} words`);
    expect(words).toBeGreaterThanOrEqual(400);
    // A 25-item list, so above the usual 800.
    expect(words).toBeLessThanOrEqual(2400);
    expect(DAY19_BODY).toContain("<table>");
    expect(DAY19_BODY + DAY19_EXCERPT).not.toMatch(/[\u2013\u2014]/);
    expect(DAY19_EXCERPT.length).toBeGreaterThanOrEqual(140);
    expect(DAY19_EXCERPT.length).toBeLessThanOrEqual(160);
    for (const kw of ["birthday countdown ideas", "ideas for birthday countdown"]) expect(DAY19_BODY.toLowerCase()).toContain(kw);
    for (const href of ["/birthday-countdown", "/birthday-countdown-app", "/free", DAY18_PATH]) expect(DAY19_BODY).toContain(`href="${href}"`);
  });

  it("turns the visible FAQ into the FAQ schema, and survives the sanitizer", () => {
    expect(faqFromPostHtml(DAY19_BODY)).toEqual(DAY19_FAQ);
    expect(plain(sanitizePostHtml(DAY19_BODY))).toBe(plain(DAY19_BODY));
  });

  it("creates the post once and leaves an edited body alone", () => {
    const { next, changes } = buildDay19Post(null, NOW);
    expect(changes).toHaveLength(1);
    expect(buildDay19Post(next, NOW).changes).toEqual([]);
    const edited = { ...next, body: next.body + "<p>Editor's note.</p>" };
    expect(buildDay19Post(edited, NOW).changes).toEqual([]);
    expect(buildDay19Post({ ...next, status: "draft", body: "" }, NOW).changes).toEqual([`Update ${DAY19_PATH}`]);
  });

  it("301s both old posts and repoints only exact links to them", async () => {
    const rules = await nextConfig.redirects!();
    for (const slug of DAY19_OLD_SLUGS) {
      expect(rules).toContainEqual({ source: `/blog/${slug}`, destination: DAY19_PATH, statusCode: 301 });
      expect(relinkToCountdownIdeas(`<a href="/blog/${slug}">x</a>`)).toBe(`<a href="${DAY19_PATH}">x</a>`);
      expect(relinkToCountdownIdeas(`https://www.birthdayreminders.us/blog/${slug}#a`)).toBe(
        `https://www.birthdayreminders.us${DAY19_PATH}#a`,
      );
      expect(relinkToCountdownIdeas(`/blog/${slug}-2`)).toBe(`/blog/${slug}-2`);
    }
  });

  it("adds the footer link after the Day 18 post, once, also to a saved navigation", () => {
    const hrefs = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!.links.map((l) => l.href);
    expect(hrefs.indexOf(DAY19_PATH)).toBe(hrefs.indexOf(DAY18_PATH) + 1);
    const saved = { footer: { groups: [{ id: "footer-explore", title: "Explore", links: [] }] } } as never;
    const once = addCountdownIdeasToFooter(saved);
    expect(once.changes).toHaveLength(1);
    expect(addCountdownIdeasToFooter(once.next).changes).toHaveLength(0);
  });
});
