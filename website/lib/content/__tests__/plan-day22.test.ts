import { describe, expect, it } from "vitest";

import { faqFromPostHtml } from "@/lib/blog/faq";
import { sanitizePostHtml } from "@/lib/blog/sanitize";
import { buildPostTitle } from "@/lib/blog/seo-meta";

import nextConfig from "../../../next.config";
import { calendarTemplateBodyText } from "../birthday-calendar-template-page";
import { listTemplateBodyText } from "../birthday-list-template-page";
import { DEFAULT_NAV } from "../defaults";
import { DAY19_PATH } from "../migrations/plan-day19";
import {
  DAY22_BODY,
  DAY22_COVER_ALT,
  DAY22_EXCERPT,
  DAY22_FAQ,
  DAY22_H1,
  DAY22_OLD_SLUGS,
  DAY22_PATH,
  DAY22_TITLE,
  addRememberPostToFooter,
  buildDay22Post,
  relinkToRememberPost,
} from "../migrations/plan-day22";

const NOW = new Date("2026-12-30T12:00:00Z");
const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

describe("Day 22: merged how to remember birthdays post", () => {
  it("renders the plan's title tag word for word", () => {
    expect(DAY22_PATH).toBe("/blog/how-to-never-forget-a-birthday-again");
    expect(buildPostTitle({ title: DAY22_H1, metaTitle: DAY22_TITLE })).toEqual({ absolute: DAY22_TITLE });
  });

  it("has exactly 7 numbered methods and follows the recipe", () => {
    const numbers = [...DAY22_BODY.matchAll(/<h3>(\d+)\. /g)].map((m) => Number(m[1]));
    expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 7]);
    const copy = plain(DAY22_BODY.replace(/<table>[\s\S]*<\/table>/, "").replace(/<h2>[^<]*FAQ<\/h2>[\s\S]*$/, ""));
    const words = copy.split(" ").length;
    console.log(`Day 22 written copy: ${words} words`);
    expect(words).toBeGreaterThanOrEqual(400);
    // Seven methods and two worked examples, so above the usual 800.
    expect(words).toBeLessThanOrEqual(1450);
    expect(DAY22_BODY).toContain("<table>");
    expect(DAY22_BODY + DAY22_EXCERPT + DAY22_COVER_ALT).not.toMatch(/[\u2013\u2014]/);
    expect(DAY22_EXCERPT.length).toBeGreaterThanOrEqual(140);
    expect(DAY22_EXCERPT.length).toBeLessThanOrEqual(160);
    for (const kw of ["how to remember birthdays", "remember birthdays"]) expect(DAY22_BODY.toLowerCase()).toContain(kw);
    for (const href of ["/free", "/birthday-countdown-app", "/signup"]) expect(DAY22_BODY).toContain(`href="${href}"`);
  });

  it("turns the visible FAQ into the FAQ schema, and survives the sanitizer", () => {
    expect(faqFromPostHtml(DAY22_BODY)).toEqual(DAY22_FAQ);
    expect(plain(sanitizePostHtml(DAY22_BODY))).toBe(plain(DAY22_BODY));
  });

  it("replaces the live post's copy once, keeping its date and byline", () => {
    const live = {
      title: "How to Never Forget a Birthday Again",
      slug: "how-to-never-forget-a-birthday-again",
      body: "<p>Old copy.</p>",
      status: "published" as const,
      author: "Jane",
      template: "generic",
      publishedAt: new Date("2026-07-01T00:00:00Z"),
      keywords: [{ keyword: "birthday reminder app", url: "/" }],
      coverImageAlt: "Party hat \u2014 celebration",
    };
    const { next, changes } = buildDay22Post(live, NOW);
    expect(changes).toEqual([`Update ${DAY22_PATH}`]);
    expect(next).toMatchObject({ author: "Jane", publishedAt: live.publishedAt, keywords: [], coverImageAlt: DAY22_COVER_ALT });
    expect(next).not.toHaveProperty("coverImage");
    expect(buildDay22Post(next, NOW).changes).toEqual([]);
    expect(buildDay22Post({ ...next, body: next.body + "<p>Editor's note.</p>" }, NOW).changes).toEqual([]);
    expect(buildDay22Post({ ...live, coverImageAlt: "An editor's alt" }, NOW).next).not.toHaveProperty("coverImageAlt");
    expect(buildDay22Post(null, NOW).changes).toEqual([`New post at ${DAY22_PATH}`]);
  });

  it("301s the three old posts and repoints only exact links to them", async () => {
    const rules = await nextConfig.redirects!();
    for (const slug of DAY22_OLD_SLUGS) {
      expect(rules).toContainEqual({ source: `/blog/${slug}`, destination: DAY22_PATH, statusCode: 301 });
      expect(relinkToRememberPost(`<a href="/blog/${slug}">x</a>`)).toBe(`<a href="${DAY22_PATH}">x</a>`);
      expect(relinkToRememberPost(`/blog/${slug}-2`)).toBe(`/blog/${slug}-2`);
    }
  });

  it("links in from the two template pages, inside their word limit", () => {
    for (const text of [listTemplateBodyText(), calendarTemplateBodyText()]) {
      expect(text).toContain("how to remember birthdays");
      expect(text.split(/\s+/).filter(Boolean).length).toBeLessThanOrEqual(400);
    }
  });

  it("adds the footer link after the Day 19 post, once, also to a saved navigation", () => {
    const hrefs = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!.links.map((l) => l.href);
    expect(hrefs.indexOf(DAY22_PATH)).toBeGreaterThan(hrefs.indexOf(DAY19_PATH));
    const saved = { footer: { groups: [{ id: "footer-explore", title: "Explore", links: [] }] } } as never;
    const once = addRememberPostToFooter(saved);
    expect(once.changes).toHaveLength(1);
    expect(addRememberPostToFooter(once.next).changes).toHaveLength(0);
  });
});
