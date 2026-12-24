import { describe, expect, it } from "vitest";

import { faqFromPostHtml } from "@/lib/blog/faq";
import { sanitizePostHtml } from "@/lib/blog/sanitize";
import { buildPostTitle } from "@/lib/blog/seo-meta";

import { DEFAULT_NAV } from "../defaults";
import {
  DAY16_BODY,
  DAY16_EXCERPT,
  DAY16_FAQ,
  DAY16_H1,
  DAY16_PATH,
  DAY16_TITLE,
  addGoogleCalendarPostToFooter,
  buildDay16Post,
} from "../migrations/plan-day16";
import { DAY15_PATH } from "../migrations/plan-day15";

const NOW = new Date("2026-12-24T12:00:00Z");
const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

describe("Day 16: birthday reminder in Google Calendar post", () => {
  it("renders the plan's title tag word for word", () => {
    expect(DAY16_PATH).toBe("/blog/google-calendar-birthday-reminders");
    expect(buildPostTitle({ title: DAY16_H1, metaTitle: DAY16_TITLE })).toEqual({ absolute: DAY16_TITLE });
  });

  it("follows the recipe", () => {
    const copy = plain(DAY16_BODY.replace(/<table>[\s\S]*<\/table>/, "").replace(/<h2>[^<]*FAQ<\/h2>[\s\S]*$/, ""));
    const words = copy.split(" ").length;
    console.log(`Day 16 written copy: ${words} words`);
    expect(words).toBeGreaterThanOrEqual(400);
    expect(words).toBeLessThanOrEqual(800);
    expect(DAY16_BODY).toContain("<table>");
    expect(DAY16_BODY + DAY16_EXCERPT).not.toMatch(/[—–]/);
    expect(DAY16_EXCERPT.length).toBeGreaterThanOrEqual(140);
    expect(DAY16_EXCERPT.length).toBeLessThanOrEqual(160);
    expect(DAY16_BODY.toLowerCase()).toContain("google calendar for birthday reminder");
  });

  it("turns the visible FAQ into the FAQ schema, and survives the sanitizer", () => {
    expect(faqFromPostHtml(DAY16_BODY)).toEqual(DAY16_FAQ);
    expect(plain(sanitizePostHtml(DAY16_BODY))).toBe(plain(DAY16_BODY));
  });

  it("creates the post once and adds the footer link after the Day 15 post", () => {
    const { next, changes } = buildDay16Post(null, NOW);
    expect(changes).toHaveLength(1);
    expect(buildDay16Post(next, NOW).changes).toEqual([]);
    const hrefs = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!.links.map((l) => l.href);
    expect(hrefs.indexOf(DAY16_PATH)).toBe(hrefs.indexOf(DAY15_PATH) + 1);
    const saved = { footer: { groups: [{ id: "footer-explore", title: "Explore", links: [] }] } } as never;
    const once = addGoogleCalendarPostToFooter(saved);
    expect(once.changes).toHaveLength(1);
    expect(addGoogleCalendarPostToFooter(once.next).changes).toHaveLength(0);
  });
});
