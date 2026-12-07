import { describe, expect, it } from "vitest";

import {
  CALENDAR_MONTHS,
  buildCalendarCsv,
  buildCalendarHtml,
  calendarFileName,
  daysInMonth,
  monthWeeks,
  weekdayLabels,
} from "../../birthday-calendar-template";
import {
  CAL_DESCRIPTION,
  CAL_FAQ,
  CAL_H1,
  CAL_LEAD,
  CAL_PATH,
  CAL_SECTIONS,
  CAL_TABLE,
  CAL_TITLE,
  calendarTemplateBodyText,
} from "../birthday-calendar-template-page";
import { LIST_PATH } from "../birthday-list-template-page";
import { DEFAULT_NAV, DEFAULT_PAGE_META } from "../defaults";
import { addCalendarTemplateToFooter } from "../migrations/plan-day11";
import { isReservedSlug } from "../reserved-slugs";
import { STATIC_ROUTES } from "../routes";
import type { NavigationConfig } from "../types";

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

describe("Day 11: /birthday-calendar-template", () => {
  it("uses the plan's URL, title tag and keyword H1", () => {
    expect(CAL_PATH).toBe("/birthday-calendar-template");
    expect(CAL_TITLE).toBe("Free Birthday Calendar Template: Printable by Month (2026)");
    expect(CAL_TITLE.length).toBeLessThanOrEqual(60);
    expect(CAL_H1.toLowerCase()).toContain("birthday calendar template");
    expect(CAL_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });

  it("answers the search in the first two sentences", () => {
    expect(CAL_LEAD).toHaveLength(2);
    expect(CAL_LEAD[0].toLowerCase()).toContain("birthday calendar template");
  });

  it("keeps the written copy between 300 and 400 words", () => {
    const count = words(calendarTemplateBodyText());
    expect(count).toBeGreaterThanOrEqual(300);
    expect(count).toBeLessThanOrEqual(400);
  });

  it("has no em or en dashes anywhere", () => {
    const all = JSON.stringify({ CAL_LEAD, CAL_TABLE, CAL_SECTIONS, CAL_FAQ, CAL_DESCRIPTION, CAL_TITLE, CAL_H1 });
    expect(all).not.toMatch(/[—–]/);
  });

  it("puts the also-target keywords in H2s and the FAQ", () => {
    const kws = ["printable birthday calendar template", "birthday calendar template for word", "excel birthday calendar template"];
    const h2s = [CAL_TABLE.heading, ...CAL_SECTIONS.map((s) => s.heading), CAL_FAQ.heading].join(" | ").toLowerCase();
    for (const kw of kws) expect(h2s, kw).toContain(kw);
    const questions = CAL_FAQ.items.map((i) => i.q.toLowerCase()).join(" | ");
    for (const kw of kws) expect(questions, kw).toContain(kw);
    expect(CAL_FAQ.items).toHaveLength(4);
  });

  it("lays out real months", () => {
    // January 2026 starts on a Thursday.
    expect(monthWeeks(2026, 0, "sunday")[0]).toEqual([null, null, null, null, 1, 2, 3]);
    expect(monthWeeks(2026, 0, "monday")[0]).toEqual([null, null, null, 1, 2, 3, 4]);
    expect(weekdayLabels("monday")[0]).toBe("Mon");
    expect(daysInMonth(2026, 1)).toBe(28);
    expect(daysInMonth(2028, 1)).toBe(29);
    for (let m = 0; m < 12; m++) {
      const weeks = monthWeeks(2027, m, "sunday");
      expect(weeks.every((w) => w.length === 7)).toBe(true);
      expect(weeks.flat().filter((d) => d !== null)).toHaveLength(daysInMonth(2027, m));
    }
  });

  it("builds real files: a printable page per month and an Excel grid", () => {
    const html = buildCalendarHtml(2026, "sunday", "all");
    for (const month of CALENDAR_MONTHS) expect(html).toContain(`<h1>${month} 2026</h1>`);
    expect(html.match(/page-break-before:always/g)).toHaveLength(11);
    const one = buildCalendarHtml(2026, "monday", 2);
    expect(one).toContain("<h1>March 2026</h1>");
    expect(one).not.toContain("April");

    const csv = buildCalendarCsv(2026, "sunday", 1);
    expect(csv.startsWith("﻿")).toBe(true);
    const lines = csv.trim().split("\r\n");
    expect(lines[0].replace("﻿", "")).toBe("February 2026,,,,,,");
    expect(lines[1]).toBe("Sun,Mon,Tue,Wed,Thu,Fri,Sat");
    // February 2026 starts on a Sunday and fits exactly four weeks.
    expect(lines[2]).toBe("1,2,3,4,5,6,7");
    expect(calendarFileName(2026, "all")).toBe("birthday-calendar-2026");
    expect(calendarFileName(2027, 11)).toBe("birthday-calendar-december-2027");
  });

  it("is registered: route, sitemap, metadata, reserved slug and footer", () => {
    expect(STATIC_ROUTES.some((r) => r.path === CAL_PATH && r.absoluteTitle)).toBe(true);
    expect(DEFAULT_PAGE_META[CAL_PATH].title).toBe(CAL_TITLE);
    expect(DEFAULT_PAGE_META[CAL_PATH].sitemap.exclude).toBe(false);
    expect(isReservedSlug("birthday-calendar-template")).toBe(true);
    const explore = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!;
    const hrefs = explore.links.map((l) => l.href);
    expect(hrefs.indexOf(CAL_PATH)).toBe(hrefs.indexOf(LIST_PATH) + 1);
  });

  it("adds the footer link to a saved navigation once, after the list template", () => {
    const link = (id: string, href: string, order: number) => ({ id, label: id, href, order, visible: true, external: false });
    const saved = {
      footer: {
        groups: [
          {
            id: "footer-explore",
            title: "Explore",
            links: [link("a", "/half-birthday-calculator", 0), link("b", LIST_PATH, 1), link("c", "/free", 2)],
          },
        ],
      },
    } as unknown as Partial<NavigationConfig>;
    const { next, changes } = addCalendarTemplateToFooter(saved);
    expect(changes).toHaveLength(1);
    expect(next.footer!.groups[0].links.map((l) => l.href)).toEqual([
      "/half-birthday-calculator",
      LIST_PATH,
      CAL_PATH,
      "/free",
    ]);
    expect(addCalendarTemplateToFooter(next).changes).toHaveLength(0);
    expect(addCalendarTemplateToFooter({}).changes).toHaveLength(0);
  });
});
