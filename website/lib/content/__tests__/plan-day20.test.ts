import { describe, expect, it } from "vitest";

import { faqFromPostHtml } from "@/lib/blog/faq";
import { sanitizePostHtml } from "@/lib/blog/sanitize";
import { buildPostTitle } from "@/lib/blog/seo-meta";

import { EMAIL_SECTIONS } from "../birthday-email-reminders-page";
import { DEFAULT_NAV } from "../defaults";
import { DAY18_PATH } from "../migrations/plan-day18";
import {
  DAY20_BODY,
  DAY20_EXCERPT,
  DAY20_FAQ,
  DAY20_H1,
  DAY20_PATH,
  DAY20_TITLE,
  addReminderMessagePostToFooter,
  buildDay20Post,
} from "../migrations/plan-day20";

const NOW = new Date("2026-12-28T12:00:00Z");
const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

describe("Day 20: birthday reminder message post", () => {
  it("renders the plan's title tag word for word", () => {
    expect(DAY20_PATH).toBe("/blog/birthday-reminder-message-ideas");
    expect(buildPostTitle({ title: DAY20_H1, metaTitle: DAY20_TITLE })).toEqual({ absolute: DAY20_TITLE });
  });

  it("has exactly 40 numbered messages, 13 of them emails with a subject", () => {
    const numbers = [...DAY20_BODY.matchAll(/<p><strong>(\d+)\. /g)].map((m) => Number(m[1]));
    expect(numbers).toEqual(Array.from({ length: 40 }, (_, i) => i + 1));
    expect(DAY20_BODY.match(/<strong>Subject:<\/strong>/g)).toHaveLength(13);
    expect(DAY20_BODY.match(/<strong>\d+\. Email:/g)).toHaveLength(13);
  });

  it("follows the recipe", () => {
    expect(DAY20_BODY).toContain("<table>");
    expect(DAY20_BODY + DAY20_EXCERPT).not.toMatch(/[\u2013\u2014]/);
    expect(DAY20_EXCERPT.length).toBeGreaterThanOrEqual(140);
    expect(DAY20_EXCERPT.length).toBeLessThanOrEqual(160);
    for (const kw of ["birthday reminder message", "reminder birthday message", "birthday reminder text"]) expect(DAY20_BODY.toLowerCase()).toContain(kw);
    expect(DAY20_BODY).not.toContain("connect.facebook.net");
    // Long-list title, so the 800 word limit does not apply.
    expect(plain(DAY20_BODY).split(" ").length).toBeLessThanOrEqual(3200);
  });

  it("turns the visible FAQ into the FAQ schema, and survives the sanitizer", () => {
    expect(faqFromPostHtml(DAY20_BODY)).toEqual(DAY20_FAQ);
    expect(plain(sanitizePostHtml(DAY20_BODY))).toBe(plain(DAY20_BODY));
    expect(sanitizePostHtml(DAY20_BODY).match(/<blockquote>/g)).toHaveLength(40);
  });

  it("creates the post once and adds the links", () => {
    const { next, changes } = buildDay20Post(null, NOW);
    expect(changes).toHaveLength(1);
    expect(buildDay20Post(next, NOW).changes).toEqual([]);
    expect(buildDay20Post({ ...next, status: "draft", body: "" }, NOW).changes).toEqual([`Update ${DAY20_PATH}`]);
    const hrefs = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!.links.map((l) => l.href);
    expect(hrefs.indexOf(DAY20_PATH)).toBeGreaterThan(hrefs.indexOf(DAY18_PATH));
    expect(JSON.stringify(EMAIL_SECTIONS)).toContain(DAY20_PATH);
    const saved = { footer: { groups: [{ id: "footer-explore", title: "Explore", links: [] }] } } as never;
    const once = addReminderMessagePostToFooter(saved);
    expect(once.changes).toHaveLength(1);
    expect(addReminderMessagePostToFooter(once.next).changes).toHaveLength(0);
  });
});
