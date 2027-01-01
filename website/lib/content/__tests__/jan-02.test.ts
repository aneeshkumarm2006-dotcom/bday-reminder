import { describe, expect, it } from "vitest";

import { PLAN_EXACT_TITLES } from "@/lib/blog/seo-meta";

import { CAL_DESCRIPTION, CAL_SECTIONS, CAL_TITLE } from "../birthday-calendar-template-page";
import { JAN2_POST_EDITS, migrateJan2CalendarMeta } from "../migrations/jan-02";
import { editPost, relinkPost } from "../migrations/jan-edits";
import { DAY6_BODY, DAY6_EXCERPT, DAY6_NEW_SLUG, DAY6_TITLE } from "../migrations/plan-day6";
import { DAY16_TITLE } from "../migrations/plan-day16";
import { DAY17_TITLE } from "../migrations/plan-day17";
import { DAY22_BODY } from "../migrations/plan-day22";
import { CALENDAR_YEARS, daysInMonth } from "../../birthday-calendar-template";

describe("Jan 2: 2026 to 2027", () => {
  it("leaves no 2026 in the copy the code ships", () => {
    const all = [CAL_TITLE, CAL_DESCRIPTION, JSON.stringify(CAL_SECTIONS), DAY6_TITLE, DAY6_EXCERPT, DAY6_BODY, DAY16_TITLE, DAY17_TITLE, DAY22_BODY];
    for (const text of all) expect(text).not.toContain("2026");
    expect(PLAN_EXACT_TITLES.has(DAY16_TITLE) && PLAN_EXACT_TITLES.has(DAY17_TITLE)).toBe(true);
  });

  it("says the right thing about February 29 for the years on offer", () => {
    expect(CALENDAR_YEARS.map((y) => daysInMonth(y, 1))).toEqual([28, 29]);
  });

  it("updates the saved best-apps post once", () => {
    const live = {
      title: "Best Birthday Reminder Apps: 7 Free Options Compared (2026)",
      metaTitle: "Best Birthday Reminder Apps: 7 Free Options Compared (2026)",
      excerpt: DAY6_EXCERPT.replace("2027", "2026"),
      body: DAY6_BODY.replace("2027", "2026")
        .replace("<td>Push, email</td><td>Families", "<td>Push, email, SMS, WhatsApp</td><td>Families")
        .replace("One-off reminders (repeats are paid)", "Simple repeating lists"),
    };
    const first = editPost(live, JAN2_POST_EDITS[DAY6_NEW_SLUG]);
    expect(first.missed).toEqual([]);
    expect(first.next).toEqual({ title: DAY6_TITLE, metaTitle: DAY6_TITLE, excerpt: DAY6_EXCERPT, body: DAY6_BODY });
    const again = editPost({ ...live, ...first.next }, JAN2_POST_EDITS[DAY6_NEW_SLUG]);
    expect(again).toMatchObject({ changes: [], missed: [] });
  });

  it("reports text that was reworded instead of guessing", () => {
    const edits = [{ field: "body" as const, from: "a", to: "b" }];
    expect(editPost({ body: "a a" }, edits)).toMatchObject({ changes: [], missed: ['body: "a"'] });
    expect(editPost({ body: "x" }, edits).missed).toHaveLength(1);
  });

  it("moves a saved template title and keeps one an editor wrote", () => {
    const old = { title: CAL_TITLE.replace("2027", "2026"), description: "2026 and 2027, no sign-up." };
    expect(migrateJan2CalendarMeta(old).next).toEqual({ title: CAL_TITLE, description: CAL_DESCRIPTION });
    expect(migrateJan2CalendarMeta({ title: "Mine", description: "" }).changes).toEqual([]);
  });

  it("relinks one post and not a longer slug", () => {
    expect(relinkPost("/blog/a /blog/a-b /blog/a#x", "a", "/c")).toBe("/c /blog/a-b /c#x");
  });
});
