/**
 * /birthday-tracker-printable: a shorter title and description.
 *
 * The saved title repeated itself and ran to 81 characters, so Google cut it
 * off. The new copy ships in lib/content/seo-pages/, but whatever is saved in
 * /seoteam wins over the code, so this brings a stored document in line (the
 * SEO meta override, or a page override). Only the fields it already has are
 * touched. Pure and idempotent.
 */
import { birthdayTrackerPrintablePage as page } from "../seo-pages/birthday-tracker-printable";

type Plain = Record<string, unknown>;

export const PRINTABLE_PATH = "/birthday-tracker-printable";
export const PRINTABLE_SLUG = page.slug;

export function migratePrintableMeta(doc: Plain): { next: Plain; changes: string[] } {
  const next = { ...doc };
  const changes: string[] = [];
  for (const key of ["title", "description"] as const) {
    if (!(key in next) || next[key] === page[key]) continue;
    changes.push(`${key}: "${String(next[key] ?? "")}" -> "${page[key]}"`);
    next[key] = page[key];
  }
  return { next, changes };
}
