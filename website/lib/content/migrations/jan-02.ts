/**
 * January 2027 plan, Jan 2: the titles and first lines that named 2026 move to
 * 2027. The new wording also ships in plan-day6, 16, 17 and 22 and in the
 * calendar template copy; this brings the saved posts and titles in line.
 *
 * The best-apps table is corrected in the same pass: our app has no WhatsApp
 * reminders, and Any.do's pricing page lists recurring tasks as paid.
 */
import { CAL_DESCRIPTION, CAL_TITLE } from "../birthday-calendar-template-page";
import type { PostEdit } from "./jan-edits";
import { DAY6_EXCERPT, DAY6_NEW_SLUG, DAY6_TITLE } from "./plan-day6";
import { DAY16_SLUG, DAY16_TITLE } from "./plan-day16";
import { DAY17_SLUG, DAY17_TITLE } from "./plan-day17";
import { DAY22_SLUG } from "./plan-day22";

const was = (text: string) => text.replace("2027", "2026");

export const JAN2_POST_EDITS: Record<string, PostEdit[]> = {
  [DAY6_NEW_SLUG]: [
    { field: "title", from: was(DAY6_TITLE), to: DAY6_TITLE },
    { field: "metaTitle", from: was(DAY6_TITLE), to: DAY6_TITLE },
    { field: "excerpt", from: was(DAY6_EXCERPT), to: DAY6_EXCERPT },
    { field: "body", from: "for most people in 2026 is", to: "for most people in 2027 is" },
    { field: "body", from: "Push, email, SMS, WhatsApp", to: "Push, email" },
    { field: "body", from: "Simple repeating lists", to: "One-off reminders (repeats are paid)" },
  ],
  [DAY16_SLUG]: [{ field: "metaTitle", from: was(DAY16_TITLE), to: DAY16_TITLE }],
  [DAY17_SLUG]: [{ field: "metaTitle", from: was(DAY17_TITLE), to: DAY17_TITLE }],
  [DAY22_SLUG]: [{ field: "body", from: "month grids of 2026 and 2027", to: "month grids of 2027 and 2028" }],
};

/** The saved title and description of /birthday-calendar-template, if they are still the old ones. */
export function migrateJan2CalendarMeta(doc: Record<string, unknown>) {
  const next = { ...doc };
  const changes: string[] = [];
  if (next.title === "Free Birthday Calendar Template: Printable by Month (2026)") {
    next.title = CAL_TITLE;
    changes.push(`Title: "${CAL_TITLE}"`);
  }
  if (typeof next.description === "string" && next.description.includes("2026 and 2027")) {
    next.description = CAL_DESCRIPTION;
    changes.push("Meta description: 2027 and 2028");
  }
  return { next, changes };
}
