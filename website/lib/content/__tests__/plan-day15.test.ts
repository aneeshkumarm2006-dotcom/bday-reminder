import { describe, expect, it } from "vitest";

import { faqFromPostHtml } from "@/lib/blog/faq";
import { sanitizePostHtml } from "@/lib/blog/sanitize";
import { buildPostTitle, wordCount } from "@/lib/blog/seo-meta";

import { DEFAULT_NAV } from "../defaults";
import { IOS_PATH } from "../ios-page";
import {
  DAY15_AUTHOR,
  DAY15_BODY,
  DAY15_EXCERPT,
  DAY15_FAQ,
  DAY15_H1,
  DAY15_LINK_TEXT,
  DAY15_PATH,
  DAY15_SLUG,
  DAY15_TITLE,
  addIphoneCalendarPostToFooter,
  buildDay15Post,
} from "../migrations/plan-day15";
import type { NavigationConfig } from "../types";

const NOW = new Date("2026-12-10T12:00:00Z");
const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const text = plain(DAY15_BODY);

/** The written copy the recipe's 400 to 800 words applies to: no table, no FAQ, no closing line. */
const writtenCopy = plain(
  DAY15_BODY.replace(/<table>[\s\S]*<\/table>/, "").replace(/<h2>[^<]*FAQ<\/h2>[\s\S]*$/, ""),
);

describe("Day 15: how to add birthdays on iPhone calendar post", () => {
  it("uses the plan's URL, title tag and keyword H1", () => {
    expect(DAY15_PATH).toBe("/blog/how-to-add-birthdays-to-iphone-calendar");
    expect(DAY15_TITLE).toBe("How to Add Birthdays to iPhone Calendar (and Get Reminders)");
    expect(DAY15_TITLE.length).toBeLessThanOrEqual(60);
    expect(DAY15_H1.toLowerCase()).toBe("how to add birthdays on iphone calendar");
    expect(DAY15_BODY).not.toContain("<h1");
  });

  it("renders the title tag word for word, without the sitewide suffix", () => {
    expect(buildPostTitle({ title: DAY15_H1, metaTitle: DAY15_TITLE })).toEqual({ absolute: DAY15_TITLE });
  });

  it("answers the search in the first two sentences", () => {
    const [first, second] = text.split(/(?<=\.)\s/);
    expect(first).toContain("save each birthday on the person's contact card");
    expect(first).toContain("Birthdays calendar");
    expect(second).toContain("alert time for birthdays");
    expect(second).toContain("Reminders app");
  });

  it("keeps the written copy between 400 and 800 words", () => {
    const words = writtenCopy.split(" ").length;
    console.log(`Day 15 written copy: ${words} words (whole body: ${wordCount(DAY15_BODY)})`);
    expect(words).toBeGreaterThanOrEqual(400);
    expect(words).toBeLessThanOrEqual(800);
  });

  it("has no em or en dashes anywhere", () => {
    expect(DAY15_BODY + DAY15_EXCERPT + DAY15_TITLE + DAY15_H1).not.toMatch(/[—–]/);
  });

  it("has a table", () => {
    expect(DAY15_BODY).toContain("<th>Step</th><th>Where on iPhone</th><th>What you get</th>");
    expect((DAY15_BODY.match(/<tr>/g) ?? []).length).toBe(6);
  });

  it("puts the also-target keywords in H2s", () => {
    const h2s = (DAY15_BODY.match(/<h2>[^<]*<\/h2>/g) ?? []).join(" | ").toLowerCase();
    expect(h2s).toContain("birthday reminder in iphone");
    expect(h2s).toContain("iphone birthday reminder");
    expect(h2s).toContain("how to set reminders for birthdays on iphone");
  });

  it("has 4 FAQ questions with the keywords that become FAQ schema", () => {
    expect(DAY15_FAQ).toHaveLength(4);
    expect(faqFromPostHtml(DAY15_BODY)).toEqual(DAY15_FAQ);
    const questions = DAY15_FAQ.map((f) => f.q.toLowerCase()).join(" | ");
    expect(questions).toContain("add birthdays on iphone calendar");
    expect(questions).toContain("birthday reminder in iphone");
    expect(questions).toContain("set reminders for birthdays on iphone");
    expect(questions).toContain("iphone birthday reminder");
  });

  it("uses Apple's own labels for the steps", () => {
    for (const label of [
      "Contacts app",
      "tap Edit",
      "tap Done",
      "My Card",
      "Calendars button",
      "Tap Birthdays to include birthdays from Contacts with your events.",
      "Tap Default Alert Times.",
      "Open Settings, tap Apps, then tap Calendar.",
      "New Reminder",
      "Edit Details",
      "tap Repeat and choose the frequency",
      "Early Reminder",
      "2 days before",
      "Scheduled Reminders",
    ]) {
      expect(text).toContain(label);
    }
  });

  it("links to the app page, /free, /birthday-calendar and /signup", () => {
    expect(DAY15_BODY).toContain(`<a href="${IOS_PATH}">birthday app for iPhone</a>`);
    expect(DAY15_BODY).toContain('<a href="/free">free birthday reminder app</a>');
    expect(DAY15_BODY).toContain('<a href="/birthday-calendar">online birthday calendar</a>');
    expect(DAY15_BODY).toContain('href="/signup"');
  });

  it("has a 140 to 160 character meta description with the keyword", () => {
    expect(DAY15_EXCERPT.length).toBeGreaterThanOrEqual(140);
    expect(DAY15_EXCERPT.length).toBeLessThanOrEqual(160);
    expect(DAY15_EXCERPT.toLowerCase()).toContain("how to add birthdays on iphone calendar");
  });

  it("survives the sanitizer unchanged", () => {
    expect(sanitizePostHtml(DAY15_BODY)).toBe(DAY15_BODY);
  });

  it("creates a published how-to post when the slug is free", () => {
    const { next, changes } = buildDay15Post(null, NOW);
    expect(next).toMatchObject({
      slug: DAY15_SLUG,
      title: DAY15_H1,
      metaTitle: DAY15_TITLE,
      excerpt: DAY15_EXCERPT,
      body: DAY15_BODY,
      status: "published",
      author: DAY15_AUTHOR,
      template: "how-to",
      publishedAt: NOW,
    });
    expect(changes[0]).toContain("New post");
    expect(buildDay15Post(next, NOW).changes).toEqual([]);
  });

  it("updates a post already at the slug, keeping its byline and date", () => {
    const old = new Date("2026-01-01T00:00:00Z");
    const { next, changes } = buildDay15Post(
      { slug: DAY15_SLUG, title: "Old", body: "<p>Old</p>", status: "draft", author: "Sam", publishedAt: old },
      NOW,
    );
    expect(next.body).toBe(DAY15_BODY);
    expect(next.author).toBe("Sam");
    expect(next.status).toBe("published");
    expect(next.publishedAt).toEqual(old);
    expect(changes).toContain("Published");
    expect(buildDay15Post(next, NOW).changes).toEqual([]);
  });

  it("has the keyword as the link text others use, and a footer link after /ios", () => {
    expect(DAY15_LINK_TEXT.toLowerCase()).toBe(DAY15_H1.toLowerCase());
    const explore = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!;
    const hrefs = explore.links.map((l) => l.href);
    expect(hrefs.indexOf(DAY15_PATH)).toBe(hrefs.indexOf(IOS_PATH) + 1);
  });

  it("adds the footer link to a saved navigation once, after the iPhone app page", () => {
    const link = (id: string, href: string, order: number) => ({ id, label: id, href, order, visible: true, external: false });
    const saved = {
      footer: {
        groups: [{ id: "footer-explore", title: "Explore", links: [link("a", IOS_PATH, 0), link("b", "/free", 1)] }],
      },
    } as unknown as Partial<NavigationConfig>;
    const { next, changes } = addIphoneCalendarPostToFooter(saved);
    expect(changes).toHaveLength(1);
    expect(next.footer!.groups[0].links.map((l) => l.href)).toEqual([IOS_PATH, DAY15_PATH, "/free"]);
    expect(addIphoneCalendarPostToFooter(next).changes).toHaveLength(0);
    expect(addIphoneCalendarPostToFooter({}).changes).toHaveLength(0);
  });
});
