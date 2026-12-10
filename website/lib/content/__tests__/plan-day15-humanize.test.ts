import { describe, expect, it } from "vitest";

import { DAY15_BODY } from "../migrations/plan-day15";
import { DAY15_BODY_V1, humanizeDay15Post } from "../migrations/plan-day15-humanize";

const all = (re: RegExp, s: string) => s.match(re) ?? [];
const h2s = (s: string) => all(/<h2>[^<]*<\/h2>/g, s);
const hrefs = (s: string) => all(/href="[^"]+"/g, s);
const table = (s: string) => all(/<table>[\s\S]*<\/table>/g, s)[0];
const numbers = (s: string) => [...new Set(all(/\d+(?::\d+)?/g, s.replace(/<[^>]+>/g, " ")))].sort();

describe("Day 15 humanized copy", () => {
  it("is a real rewrite of the first version", () => {
    expect(DAY15_BODY).not.toBe(DAY15_BODY_V1);
  });

  it("keeps the headings, links, table, numbers and Apple labels of the first version", () => {
    expect(h2s(DAY15_BODY)).toEqual(h2s(DAY15_BODY_V1));
    expect(hrefs(DAY15_BODY)).toEqual(hrefs(DAY15_BODY_V1));
    expect(table(DAY15_BODY)).toBe(table(DAY15_BODY_V1));
    expect(numbers(DAY15_BODY)).toEqual(numbers(DAY15_BODY_V1));
    // The two opening sentences are unchanged.
    expect(DAY15_BODY.split("</p>")[0]).toBe(DAY15_BODY_V1.split("</p>")[0]);
    for (const label of ["Default Alert Times", "Calendars button", "Early Reminder", "Edit Details", "Scheduled Reminders", "My Card"]) {
      expect(DAY15_BODY).toContain(label);
    }
  });

  it("swaps in the new body only when the saved body is still the first version", () => {
    const { body, changes } = humanizeDay15Post({ body: DAY15_BODY_V1 });
    expect(body).toBe(DAY15_BODY);
    expect(changes).toHaveLength(1);
    expect(humanizeDay15Post({ body: DAY15_BODY })).toEqual({ body: null, changes: [] });
    expect(humanizeDay15Post({ body: "<p>Edited in the CMS</p>" })).toEqual({ body: null, changes: [] });
    expect(humanizeDay15Post(null)).toEqual({ body: null, changes: [] });
  });
});
