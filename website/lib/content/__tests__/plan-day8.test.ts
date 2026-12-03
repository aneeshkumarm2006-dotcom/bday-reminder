import { describe, expect, it } from "vitest";

import { DEFAULT_NAV, DEFAULT_PAGE_META } from "../defaults";
import {
  HALF_DESCRIPTION,
  HALF_FAQ,
  HALF_H1,
  HALF_LEAD,
  HALF_PATH,
  HALF_SECTIONS,
  HALF_TABLE,
  HALF_TITLE,
  halfBirthdayBodyText,
} from "../half-birthday-page";
import { addHalfBirthdayToFooter } from "../migrations/plan-day8";
import { isReservedSlug } from "../reserved-slugs";
import { STATIC_ROUTES } from "../routes";
import type { NavigationConfig } from "../types";

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

describe("Day 8: /half-birthday-calculator", () => {
  it("uses the plan's URL, title tag and keyword H1", () => {
    expect(HALF_PATH).toBe("/half-birthday-calculator");
    expect(HALF_TITLE).toBe("Half Birthday Calculator: When Is My Half Birthday?");
    expect(HALF_H1).toBe("Half birthday calculator");
    expect(HALF_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });

  it("answers the search in the first two sentences", () => {
    expect(HALF_LEAD).toHaveLength(2);
    expect(HALF_LEAD[0]).toBe("Your half birthday is exactly 6 months after your birthday.");
  });

  it("keeps the written copy between 300 and 400 words", () => {
    const count = words(halfBirthdayBodyText());
    expect(count).toBeGreaterThanOrEqual(300);
    expect(count).toBeLessThanOrEqual(400);
  });

  it("has no em or en dashes anywhere", () => {
    const all = JSON.stringify({ HALF_LEAD, HALF_TABLE, HALF_SECTIONS, HALF_FAQ, HALF_DESCRIPTION, HALF_TITLE });
    expect(all).not.toMatch(/[—–]/);
  });

  it("has the Birthday month | Half birthday month table", () => {
    expect(HALF_TABLE.columns).toEqual(["Birthday month", "Half birthday month"]);
  });

  it("puts the also-target keywords in H2s and the FAQ", () => {
    const h2s = [HALF_TABLE.heading, ...HALF_SECTIONS.map((s) => s.heading), HALF_FAQ.heading].join(" | ").toLowerCase();
    for (const kw of ["half birthday cal", "when is my half birthday", "what is my half birthday"]) {
      expect(h2s, kw).toContain(kw);
    }
    const questions = HALF_FAQ.items.map((i) => i.q.toLowerCase()).join(" | ");
    for (const kw of ["when is my half birthday", "what is my half birthday", "half birthday calculator"]) {
      expect(questions, kw).toContain(kw);
    }
    expect(HALF_FAQ.items).toHaveLength(4);
  });

  it("links out to /birthday-countdown-app and /free", () => {
    const hrefs = HALF_SECTIONS.flatMap((s) => s.paragraphs.flat())
      .filter((p): p is { text: string; href: string } => typeof p !== "string")
      .map((p) => p.href);
    expect(hrefs).toEqual(expect.arrayContaining(["/birthday-countdown-app", "/free"]));
  });

  it("is registered: route, sitemap, metadata, reserved slug and footer", () => {
    expect(STATIC_ROUTES.some((r) => r.path === HALF_PATH && r.absoluteTitle)).toBe(true);
    expect(DEFAULT_PAGE_META[HALF_PATH].title).toBe(HALF_TITLE);
    expect(DEFAULT_PAGE_META[HALF_PATH].sitemap.exclude).toBe(false);
    expect(isReservedSlug("half-birthday-calculator")).toBe(true);
    const explore = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!;
    const hrefs = explore.links.map((l) => l.href);
    expect(hrefs.indexOf(HALF_PATH)).toBe(hrefs.indexOf("/birthday-countdown") + 1);
    expect(explore.links.find((l) => l.href === HALF_PATH)?.label).toBe("Half birthday calculator");
  });

  it("adds the footer link to a saved navigation once, after the countdown", () => {
    const link = (id: string, href: string, order: number) => ({ id, label: id, href, order, visible: true, external: false });
    const saved = {
      footer: {
        groups: [
          {
            id: "footer-explore",
            title: "Explore",
            links: [
              link("a", "/birthday-countdown-app", 0),
              link("b", "/birthday-countdown", 1),
              link("c", "/free", 2),
            ],
          },
        ],
      },
    } as unknown as Partial<NavigationConfig>;
    const { next, changes } = addHalfBirthdayToFooter(saved);
    expect(changes).toHaveLength(1);
    const links = next.footer!.groups[0].links;
    expect(links.map((l) => l.href)).toEqual(["/birthday-countdown-app", "/birthday-countdown", HALF_PATH, "/free"]);
    expect(links.map((l) => l.order)).toEqual([0, 1, 2, 3]);
    expect(addHalfBirthdayToFooter(next).changes).toHaveLength(0);
    expect(addHalfBirthdayToFooter({}).changes).toHaveLength(0);
  });
});
