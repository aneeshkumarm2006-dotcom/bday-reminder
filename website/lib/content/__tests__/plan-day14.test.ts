import { describe, expect, it } from "vitest";

import { ANDROID_PATH } from "../android-page";
import { DEFAULT_NAV, DEFAULT_PAGE_META } from "../defaults";
import {
  IOS_CTA_HREF,
  IOS_DESCRIPTION,
  IOS_FAQ,
  IOS_H1,
  IOS_LEAD,
  IOS_PATH,
  IOS_SECTIONS,
  IOS_TABLE,
  IOS_TITLE,
  iosBodyText,
} from "../ios-page";
import { addIosToFooter } from "../migrations/plan-day14";
import { isReservedSlug } from "../reserved-slugs";
import { STATIC_ROUTES } from "../routes";
import type { NavigationConfig } from "../types";

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

describe("Day 14: /ios", () => {
  it("uses the plan's URL, title tag and keyword H1", () => {
    expect(IOS_PATH).toBe("/ios");
    expect(IOS_TITLE).toBe("Birthday Reminder App for iPhone: Free, With Widget");
    expect(IOS_TITLE.length).toBeLessThanOrEqual(60);
    expect(IOS_H1.toLowerCase()).toBe("birthday app for iphone");
    expect(IOS_CTA_HREF).toBe("/signup");
  });

  it("has a 140 to 160 character meta description with the keyword", () => {
    expect(IOS_DESCRIPTION.length).toBeGreaterThanOrEqual(140);
    expect(IOS_DESCRIPTION.length).toBeLessThanOrEqual(160);
    expect(IOS_DESCRIPTION.toLowerCase()).toContain("birthday app for iphone");
  });

  it("answers the search in the first two sentences", () => {
    expect(IOS_LEAD).toHaveLength(2);
    expect(IOS_LEAD[0].toLowerCase()).toContain("birthday app for iphone");
  });

  it("keeps the written copy between 400 and 800 words", () => {
    const count = words(iosBodyText());
    expect(count).toBeGreaterThanOrEqual(400);
    expect(count).toBeLessThanOrEqual(800);
  });

  it("has no em or en dashes anywhere", () => {
    const all = JSON.stringify({ IOS_LEAD, IOS_TABLE, IOS_SECTIONS, IOS_FAQ, IOS_DESCRIPTION, IOS_TITLE });
    expect(all).not.toMatch(/[—–]/);
  });

  it("puts the also-target keywords in H2s and has 5 FAQ questions with the keyword", () => {
    const h2s = [IOS_TABLE.heading, ...IOS_SECTIONS.map((s) => s.heading)].join(" | ").toLowerCase();
    expect(h2s).toContain("birthday reminder iphone app");
    expect(h2s).toContain("birthday calendar app for iphone");
    expect(h2s).toContain("birthday app for iphone");
    expect(IOS_FAQ.items).toHaveLength(5);
    const questions = IOS_FAQ.items.map((i) => i.q.toLowerCase());
    expect(questions.filter((q) => q.includes("birthday app for iphone")).length).toBeGreaterThanOrEqual(2);
    expect(questions.some((q) => q.includes("birthday reminder iphone app"))).toBe(true);
    expect(questions.some((q) => q.includes("birthday calendar app for iphone"))).toBe(true);
  });

  it("links out to the app pages", () => {
    const hrefs = IOS_SECTIONS.flatMap((s) => s.paragraphs.flat())
      .filter((p) => typeof p !== "string")
      .map((p) => (p as { href: string }).href);
    expect(hrefs).toContain("/free");
    expect(hrefs).toContain("/birthday-countdown-app");
    expect(hrefs).toContain(ANDROID_PATH);
  });

  it("is registered: route, sitemap, metadata, reserved slug and footer", () => {
    expect(STATIC_ROUTES.some((r) => r.path === IOS_PATH && r.absoluteTitle)).toBe(true);
    expect(DEFAULT_PAGE_META[IOS_PATH].title).toBe(IOS_TITLE);
    expect(DEFAULT_PAGE_META[IOS_PATH].canonical).toBe(IOS_PATH);
    expect(DEFAULT_PAGE_META[IOS_PATH].sitemap.exclude).toBe(false);
    expect(isReservedSlug("ios")).toBe(true);
    const explore = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!;
    const hrefs = explore.links.map((l) => l.href);
    expect(hrefs.indexOf(IOS_PATH)).toBe(hrefs.indexOf(ANDROID_PATH) + 1);
  });

  it("adds the footer link to a saved navigation once, after the Android page", () => {
    const link = (id: string, href: string, order: number) => ({ id, label: id, href, order, visible: true, external: false });
    const saved = {
      footer: {
        groups: [{ id: "footer-explore", title: "Explore", links: [link("a", ANDROID_PATH, 0), link("b", "/free", 1)] }],
      },
    } as unknown as Partial<NavigationConfig>;
    const { next, changes } = addIosToFooter(saved);
    expect(changes).toHaveLength(1);
    expect(next.footer!.groups[0].links.map((l) => l.href)).toEqual([ANDROID_PATH, IOS_PATH, "/free"]);
    expect(addIosToFooter(next).changes).toHaveLength(0);
    expect(addIosToFooter({}).changes).toHaveLength(0);
  });
});
