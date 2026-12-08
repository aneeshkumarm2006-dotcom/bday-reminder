import { describe, expect, it } from "vitest";

import {
  ANDROID_CTA_HREF,
  ANDROID_DESCRIPTION,
  ANDROID_FAQ,
  ANDROID_H1,
  ANDROID_LEAD,
  ANDROID_PATH,
  ANDROID_SECTIONS,
  ANDROID_TABLE,
  ANDROID_TITLE,
  androidBodyText,
} from "../android-page";
import { EMAIL_PATH } from "../birthday-email-reminders-page";
import { DEFAULT_NAV, DEFAULT_PAGE_META } from "../defaults";
import { addAndroidToFooter } from "../migrations/plan-day13";
import { isReservedSlug } from "../reserved-slugs";
import { STATIC_ROUTES } from "../routes";
import type { NavigationConfig } from "../types";

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

describe("Day 13: /android", () => {
  it("uses the plan's URL, title tag and keyword H1", () => {
    expect(ANDROID_PATH).toBe("/android");
    expect(ANDROID_TITLE).toBe("Birthday Reminder App for Android: Free, With Widget");
    expect(ANDROID_TITLE.length).toBeLessThanOrEqual(60);
    expect(ANDROID_H1.toLowerCase()).toBe("birthday reminder app for android");
    expect(ANDROID_CTA_HREF).toBe("/signup");
  });

  it("has a 140 to 160 character meta description with the keyword", () => {
    expect(ANDROID_DESCRIPTION.length).toBeGreaterThanOrEqual(140);
    expect(ANDROID_DESCRIPTION.length).toBeLessThanOrEqual(160);
    expect(ANDROID_DESCRIPTION.toLowerCase()).toContain("birthday reminder app for android");
  });

  it("answers the search in the first two sentences", () => {
    expect(ANDROID_LEAD).toHaveLength(2);
    expect(ANDROID_LEAD[0].toLowerCase()).toContain("birthday reminder app for android");
  });

  it("keeps the written copy between 300 and 400 words", () => {
    const count = words(androidBodyText());
    expect(count).toBeGreaterThanOrEqual(300);
    expect(count).toBeLessThanOrEqual(400);
  });

  it("has no em or en dashes anywhere", () => {
    const all = JSON.stringify({ ANDROID_LEAD, ANDROID_TABLE, ANDROID_SECTIONS, ANDROID_FAQ, ANDROID_DESCRIPTION, ANDROID_TITLE });
    expect(all).not.toMatch(/[—–]/);
  });

  it("puts the also-target keywords in H2s and has 4 FAQ questions with the keyword", () => {
    const h2s = [ANDROID_TABLE.heading, ...ANDROID_SECTIONS.map((s) => s.heading)].join(" | ").toLowerCase();
    expect(h2s).toContain("best birthday reminder app for android");
    expect(h2s).toContain("birthday apps for android");
    expect(ANDROID_FAQ.items).toHaveLength(4);
    const questions = ANDROID_FAQ.items.map((i) => i.q.toLowerCase());
    expect(questions.some((q) => q.includes("birthday reminder app for android"))).toBe(true);
    expect(questions.some((q) => q.includes("best birthday reminder app for android"))).toBe(true);
  });

  it("links out to the app pages", () => {
    const hrefs = ANDROID_SECTIONS.flatMap((s) => s.paragraphs.flat())
      .filter((p) => typeof p !== "string")
      .map((p) => (p as { href: string }).href);
    expect(hrefs).toContain("/free");
    expect(hrefs).toContain("/birthday-countdown-app");
  });

  it("is registered: route, sitemap, metadata, reserved slug and footer", () => {
    expect(STATIC_ROUTES.some((r) => r.path === ANDROID_PATH && r.absoluteTitle)).toBe(true);
    expect(DEFAULT_PAGE_META[ANDROID_PATH].title).toBe(ANDROID_TITLE);
    expect(DEFAULT_PAGE_META[ANDROID_PATH].canonical).toBe(ANDROID_PATH);
    expect(DEFAULT_PAGE_META[ANDROID_PATH].sitemap.exclude).toBe(false);
    expect(isReservedSlug("android")).toBe(true);
    const explore = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!;
    const hrefs = explore.links.map((l) => l.href);
    expect(hrefs.indexOf(ANDROID_PATH)).toBe(hrefs.indexOf(EMAIL_PATH) + 1);
  });

  it("adds the footer link to a saved navigation once, after email reminders", () => {
    const link = (id: string, href: string, order: number) => ({ id, label: id, href, order, visible: true, external: false });
    const saved = {
      footer: {
        groups: [{ id: "footer-explore", title: "Explore", links: [link("a", EMAIL_PATH, 0), link("b", "/free", 1)] }],
      },
    } as unknown as Partial<NavigationConfig>;
    const { next, changes } = addAndroidToFooter(saved);
    expect(changes).toHaveLength(1);
    expect(next.footer!.groups[0].links.map((l) => l.href)).toEqual([EMAIL_PATH, ANDROID_PATH, "/free"]);
    expect(addAndroidToFooter(next).changes).toHaveLength(0);
    expect(addAndroidToFooter({}).changes).toHaveLength(0);
  });
});
