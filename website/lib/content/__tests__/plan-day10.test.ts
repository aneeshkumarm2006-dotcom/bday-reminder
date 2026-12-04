import { describe, expect, it } from "vitest";

import { LINES_PER_MONTH, LIST_MONTHS, buildListCsv, buildListHtml } from "../../birthday-list-template";
import {
  LIST_DESCRIPTION,
  LIST_FAMILY_LINK_TEXT,
  LIST_FAQ,
  LIST_H1,
  LIST_LEAD,
  LIST_PATH,
  LIST_SECTIONS,
  LIST_TABLE,
  LIST_TITLE,
  listTemplateBodyText,
} from "../birthday-list-template-page";
import { DEFAULT_NAV, DEFAULT_PAGE_META } from "../defaults";
import { addListTemplateToFooter } from "../migrations/plan-day10";
import { isReservedSlug } from "../reserved-slugs";
import { STATIC_ROUTES } from "../routes";
import type { NavigationConfig } from "../types";

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

describe("Day 10: /birthday-list-template", () => {
  it("uses the plan's URL, title tag and keyword H1", () => {
    expect(LIST_PATH).toBe("/birthday-list-template");
    expect(LIST_TITLE).toBe("Free Birthday List Template: Printable PDF, Word & Excel");
    expect(LIST_TITLE.length).toBeLessThanOrEqual(60);
    expect(LIST_H1).toBe("Birthday list template");
    expect(LIST_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });

  it("answers the search in the first two sentences", () => {
    expect(LIST_LEAD).toHaveLength(2);
    expect(LIST_LEAD[0].toLowerCase()).toContain("birthday list template");
  });

  it("keeps the written copy between 300 and 400 words", () => {
    const count = words(listTemplateBodyText());
    expect(count).toBeGreaterThanOrEqual(300);
    expect(count).toBeLessThanOrEqual(400);
  });

  it("has no em or en dashes anywhere", () => {
    const all = JSON.stringify({ LIST_LEAD, LIST_TABLE, LIST_SECTIONS, LIST_FAQ, LIST_DESCRIPTION, LIST_TITLE });
    expect(all).not.toMatch(/[—–]/);
  });

  it("puts the also-target keywords in H2s and the FAQ", () => {
    const h2s = [LIST_TABLE.heading, ...LIST_SECTIONS.map((s) => s.heading), LIST_FAQ.heading].join(" | ").toLowerCase();
    for (const kw of ["printable birthday list", "staff birthday list template", "employee birthday list template"]) {
      expect(h2s, kw).toContain(kw);
    }
    const questions = LIST_FAQ.items.map((i) => i.q.toLowerCase()).join(" | ");
    for (const kw of ["printable birthday list", "staff birthday list template", "employee birthday list template"]) {
      expect(questions, kw).toContain(kw);
    }
    expect(LIST_FAQ.items).toHaveLength(4);
  });

  it("builds real files: a CSV with every month and a printable page", () => {
    const csv = buildListCsv("staff");
    expect(csv.startsWith("﻿")).toBe(true);
    const lines = csv.trim().split("\r\n");
    expect(lines[0]).toBe("Month,Day,Name,Team");
    expect(lines).toHaveLength(1 + LIST_MONTHS.length * LINES_PER_MONTH);
    expect(buildListCsv("family").split("\r\n")[0]).toContain("Relationship");
    const html = buildListHtml("family");
    for (const month of LIST_MONTHS) expect(html).toContain(`<caption>${month}</caption>`);
    expect(html).toContain("Family Birthday List");
  });

  it("is registered: route, sitemap, metadata, reserved slug and footer", () => {
    expect(STATIC_ROUTES.some((r) => r.path === LIST_PATH && r.absoluteTitle)).toBe(true);
    expect(DEFAULT_PAGE_META[LIST_PATH].title).toBe(LIST_TITLE);
    expect(DEFAULT_PAGE_META[LIST_PATH].sitemap.exclude).toBe(false);
    expect(isReservedSlug("birthday-list-template")).toBe(true);
    const explore = DEFAULT_NAV.footer.groups.find((g) => g.id === "footer-explore")!;
    const hrefs = explore.links.map((l) => l.href);
    expect(hrefs.indexOf(LIST_PATH)).toBe(hrefs.indexOf("/half-birthday-calculator") + 1);
    expect(LIST_FAMILY_LINK_TEXT).toBe("printable family birthday list");
  });

  it("adds the footer link to a saved navigation once, after the half birthday calculator", () => {
    const link = (id: string, href: string, order: number) => ({ id, label: id, href, order, visible: true, external: false });
    const saved = {
      footer: {
        groups: [
          {
            id: "footer-explore",
            title: "Explore",
            links: [
              link("a", "/birthday-countdown", 0),
              link("b", "/half-birthday-calculator", 1),
              link("c", "/free", 2),
            ],
          },
        ],
      },
    } as unknown as Partial<NavigationConfig>;
    const { next, changes } = addListTemplateToFooter(saved);
    expect(changes).toHaveLength(1);
    const links = next.footer!.groups[0].links;
    expect(links.map((l) => l.href)).toEqual(["/birthday-countdown", "/half-birthday-calculator", LIST_PATH, "/free"]);
    expect(addListTemplateToFooter(next).changes).toHaveLength(0);
    expect(addListTemplateToFooter({}).changes).toHaveLength(0);
  });
});
