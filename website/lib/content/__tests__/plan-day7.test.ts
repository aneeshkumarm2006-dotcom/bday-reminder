import { describe, expect, it } from "vitest";

import {
  COUNTDOWN_DESCRIPTION,
  COUNTDOWN_FAQ,
  COUNTDOWN_H1,
  COUNTDOWN_LEAD,
  COUNTDOWN_OLD_BLOG_PATH,
  COUNTDOWN_PATH,
  COUNTDOWN_SECTIONS,
  COUNTDOWN_TABLE,
  COUNTDOWN_TITLE,
  countdownBodyText,
} from "../birthday-countdown-page";
import { DEFAULT_NAV, DEFAULT_PAGE_META } from "../defaults";
import { addCountdownToFooter, relinkToCountdown } from "../migrations/plan-day7";
import { isReservedSlug } from "../reserved-slugs";
import { STATIC_ROUTES } from "../routes";
import type { NavigationConfig } from "../types";

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

describe("Day 7: /birthday-countdown", () => {
  it("uses the plan's URL, title tag and keyword H1", () => {
    expect(COUNTDOWN_PATH).toBe("/birthday-countdown");
    expect(COUNTDOWN_TITLE).toBe("How Many Days Until My Birthday? Free Birthday Countdown Clock");
    expect(COUNTDOWN_H1.toLowerCase()).toContain("how many days until my birthday");
    expect(COUNTDOWN_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });

  it("answers the search in the first two sentences", () => {
    expect(COUNTDOWN_LEAD).toHaveLength(2);
    expect(COUNTDOWN_LEAD[0]).toContain("how many days are left");
  });

  it("keeps the written copy between 300 and 400 words", () => {
    const count = words(countdownBodyText());
    expect(count).toBeGreaterThanOrEqual(300);
    expect(count).toBeLessThanOrEqual(400);
  });

  it("has no em or en dashes anywhere", () => {
    const all = JSON.stringify({ COUNTDOWN_LEAD, COUNTDOWN_TABLE, COUNTDOWN_SECTIONS, COUNTDOWN_FAQ, COUNTDOWN_DESCRIPTION, COUNTDOWN_TITLE });
    expect(all).not.toMatch(/[—–]/);
  });

  it("puts the also-target keywords in H2s and the FAQ", () => {
    const h2s = [COUNTDOWN_TABLE.heading, ...COUNTDOWN_SECTIONS.map((s) => s.heading), COUNTDOWN_FAQ.heading]
      .join(" | ")
      .toLowerCase();
    for (const kw of ["birthday countdown clock", "birthday countdown days", "birthday countdown counter", "birthday countdown"]) {
      expect(h2s, kw).toContain(kw);
    }
    expect(COUNTDOWN_FAQ.items).toHaveLength(4);
    expect(COUNTDOWN_FAQ.items[0].q).toBe("How many days until my birthday?");
    expect(COUNTDOWN_FAQ.items[1].q).toBe("Is the birthday countdown free?");
  });

  it("links out to /birthday-countdown-app and /free", () => {
    const hrefs = COUNTDOWN_SECTIONS.flatMap((s) => s.paragraphs.flat())
      .filter((p): p is { text: string; href: string } => typeof p !== "string")
      .map((p) => p.href);
    expect(hrefs).toEqual(expect.arrayContaining(["/birthday-countdown-app", "/free"]));
  });

  it("is registered: route, sitemap, metadata, reserved slug and footer", () => {
    expect(STATIC_ROUTES.some((r) => r.path === COUNTDOWN_PATH && r.absoluteTitle)).toBe(true);
    expect(DEFAULT_PAGE_META[COUNTDOWN_PATH].title).toBe(COUNTDOWN_TITLE);
    expect(DEFAULT_PAGE_META[COUNTDOWN_PATH].sitemap.exclude).toBe(false);
    expect(isReservedSlug("birthday-countdown")).toBe(true);
    const explore = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!;
    const link = explore.links.find((l) => l.href === COUNTDOWN_PATH);
    expect(link?.label).toBe("How many days until my birthday");
  });

  it("repoints links to the old blog post", () => {
    expect(relinkToCountdown(`<a href="${COUNTDOWN_OLD_BLOG_PATH}">x</a>`)).toBe('<a href="/birthday-countdown">x</a>');
    expect(relinkToCountdown(`https://www.birthdayreminders.us${COUNTDOWN_OLD_BLOG_PATH}`)).toBe(
      "https://www.birthdayreminders.us/birthday-countdown",
    );
  });

  it("adds the footer link to a saved navigation once, after the countdown app", () => {
    const saved = {
      footer: {
        groups: [
          {
            id: "footer-explore",
            title: "Explore",
            links: [
              { id: "a", label: "Digital birthday calendar", href: "/birthday-calendar", order: 0, visible: true, external: false },
              { id: "b", label: "Birthday countdown app", href: "/birthday-countdown-app", order: 1, visible: true, external: false },
              { id: "c", label: "Free", href: "/free", order: 2, visible: true, external: false },
            ],
          },
        ],
      },
    } as unknown as Partial<NavigationConfig>;
    const { next, changes } = addCountdownToFooter(saved);
    expect(changes).toHaveLength(1);
    const links = next.footer!.groups[0].links;
    expect(links.map((l) => l.href)).toEqual(["/birthday-calendar", "/birthday-countdown-app", "/birthday-countdown", "/free"]);
    expect(links.map((l) => l.order)).toEqual([0, 1, 2, 3]);
    expect(addCountdownToFooter(next).changes).toHaveLength(0);
    expect(addCountdownToFooter({}).changes).toHaveLength(0);
  });
});
