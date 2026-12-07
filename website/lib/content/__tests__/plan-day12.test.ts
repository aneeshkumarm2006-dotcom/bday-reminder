import { describe, expect, it } from "vitest";

import { CAL_PATH } from "../birthday-calendar-template-page";
import {
  EMAIL_CTA_HREF,
  EMAIL_DESCRIPTION,
  EMAIL_FAQ,
  EMAIL_H1,
  EMAIL_LEAD,
  EMAIL_PATH,
  EMAIL_SECTIONS,
  EMAIL_TABLE,
  EMAIL_TITLE,
  emailRemindersBodyText,
} from "../birthday-email-reminders-page";
import { DEFAULT_NAV, DEFAULT_PAGE_META } from "../defaults";
import { addEmailRemindersToFooter } from "../migrations/plan-day12";
import { isReservedSlug } from "../reserved-slugs";
import { STATIC_ROUTES } from "../routes";
import type { NavigationConfig } from "../types";

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

describe("Day 12: /birthday-email-reminders", () => {
  it("uses the plan's URL, title tag and keyword H1", () => {
    expect(EMAIL_PATH).toBe("/birthday-email-reminders");
    expect(EMAIL_TITLE).toBe("Birthday Email Reminders: Free Email Alerts Before Every Birthday");
    expect(EMAIL_H1.toLowerCase()).toBe("birthday email reminders");
    expect(EMAIL_CTA_HREF).toBe("/signup");
  });

  it("has a 140 to 160 character meta description with the keyword", () => {
    expect(EMAIL_DESCRIPTION.length).toBeGreaterThanOrEqual(140);
    expect(EMAIL_DESCRIPTION.length).toBeLessThanOrEqual(160);
    expect(EMAIL_DESCRIPTION.toLowerCase()).toContain("birthday email reminders");
  });

  it("answers the search in the first two sentences", () => {
    expect(EMAIL_LEAD).toHaveLength(2);
    expect(EMAIL_LEAD[0].toLowerCase()).toContain("birthday email reminders");
  });

  it("keeps the written copy between 400 and 800 words", () => {
    const count = words(emailRemindersBodyText());
    expect(count).toBeGreaterThanOrEqual(400);
    expect(count).toBeLessThanOrEqual(800);
  });

  it("has no em or en dashes anywhere", () => {
    const all = JSON.stringify({ EMAIL_LEAD, EMAIL_TABLE, EMAIL_SECTIONS, EMAIL_FAQ, EMAIL_DESCRIPTION, EMAIL_TITLE });
    expect(all).not.toMatch(/[—–]/);
  });

  it("puts the also-target keywords in the copy and has 4 FAQ questions with the keyword", () => {
    const copy = emailRemindersBodyText().toLowerCase();
    expect(copy).toContain("birthday reminder email");
    expect(copy).toContain("birthday alerts");
    const h2s = [EMAIL_TABLE.heading, ...EMAIL_SECTIONS.map((s) => s.heading)].join(" | ").toLowerCase();
    expect(h2s).toContain("birthday reminder email");
    expect(h2s).toContain("birthday alerts");
    expect(EMAIL_FAQ.items).toHaveLength(4);
    const questions = EMAIL_FAQ.items.map((i) => i.q.toLowerCase());
    expect(questions.some((q) => q.includes("birthday email reminders"))).toBe(true);
    expect(questions.some((q) => q.includes("birthday alerts"))).toBe(true);
  });

  it("links out to the app page", () => {
    const hrefs = EMAIL_SECTIONS.flatMap((s) => s.paragraphs.flat())
      .filter((p) => typeof p !== "string")
      .map((p) => (p as { href: string }).href);
    expect(hrefs).toContain("/free");
  });

  it("is registered: route, sitemap, metadata, reserved slug and footer", () => {
    expect(STATIC_ROUTES.some((r) => r.path === EMAIL_PATH && r.absoluteTitle)).toBe(true);
    expect(DEFAULT_PAGE_META[EMAIL_PATH].title).toBe(EMAIL_TITLE);
    expect(DEFAULT_PAGE_META[EMAIL_PATH].canonical).toBe(EMAIL_PATH);
    expect(DEFAULT_PAGE_META[EMAIL_PATH].sitemap.exclude).toBe(false);
    expect(isReservedSlug("birthday-email-reminders")).toBe(true);
    const explore = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!;
    const hrefs = explore.links.map((l) => l.href);
    expect(hrefs.indexOf(EMAIL_PATH)).toBe(hrefs.indexOf(CAL_PATH) + 1);
  });

  it("adds the footer link to a saved navigation once, after the calendar template", () => {
    const link = (id: string, href: string, order: number) => ({ id, label: id, href, order, visible: true, external: false });
    const saved = {
      footer: {
        groups: [
          {
            id: "footer-explore",
            title: "Explore",
            links: [link("a", CAL_PATH, 0), link("b", "/free", 1)],
          },
        ],
      },
    } as unknown as Partial<NavigationConfig>;
    const { next, changes } = addEmailRemindersToFooter(saved);
    expect(changes).toHaveLength(1);
    expect(next.footer!.groups[0].links.map((l) => l.href)).toEqual([CAL_PATH, EMAIL_PATH, "/free"]);
    expect(addEmailRemindersToFooter(next).changes).toHaveLength(0);
    expect(addEmailRemindersToFooter({}).changes).toHaveLength(0);
  });
});
