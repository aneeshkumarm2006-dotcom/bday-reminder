/**
 * 30-day plan, Day 23: move the existing Raksha Bandhan post to the 2027 date.
 *
 * Tuesday, August 17, 2027: DoPT O.M. F. No. 12/2/2023-JCA (16 July 2026),
 * Annexure II row 18, and drikpanchang.com for New Delhi. Only the sentences
 * that name the 2026 date change. The "2026" row in the year list stays.
 * Pure and idempotent.
 */
import type { Day9Post } from "./plan-day9";

export const DAY23_SLUG = "raksha-bandhan";
export const DAY23_PATH = `/blog/${DAY23_SLUG}`;

export const DAY23_ANSWER = "Raksha Bandhan 2027 falls on Tuesday, August 17";

const ANSWER: [string, string] = ["Raksha Bandhan 2026 falls on Friday, August 28", DAY23_ANSWER];

/** The last one stops before "it's": the saved apostrophe may be encoded. */
const OTHERS: [string, string][] = [
  ["When is Raksha Bandhan in 2026?", "When is Raksha Bandhan in 2027?"],
  [
    "Raksha Bandhan 2026 is Friday, August 28, close enough that ",
    "Raksha Bandhan 2027 is Tuesday, August 17, and ",
  ],
];

const bumpTitle = (text: string) => text.replace("Raksha Bandhan 2026", "Raksha Bandhan 2027");

/** `next` holds only the fields to write. */
export function updateDay23Post(existing: Day9Post | null) {
  const next: Partial<Pick<Day9Post, "title" | "metaTitle" | "body">> = {};
  const changes: string[] = [];
  if (!existing) return { next, changes };

  const body = [ANSWER, ...OTHERS].reduce((html, [from, to]) => html.replace(from, to), existing.body ?? "");
  // An editor reworded the answer: change nothing, so the title never contradicts it.
  if (!body.includes(DAY23_ANSWER)) return { next, changes };

  if (body !== existing.body) {
    next.body = body;
    changes.push("Body: the 2027 date (Tuesday, August 17)");
  }
  for (const key of ["title", "metaTitle"] as const) {
    const value = existing[key] ?? "";
    if (bumpTitle(value) !== value) {
      next[key] = bumpTitle(value);
      changes.push(`${key}: "${next[key]}"`);
    }
  }
  return { next, changes };
}
