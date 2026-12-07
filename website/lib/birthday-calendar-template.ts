/**
 * The birthday calendar template files behind /birthday-calendar-template
 * (30-day plan, Day 11). Pure functions, so the tests can check them.
 *
 * A real month grid for the chosen year: one month per page, with the day
 * numbers already in place and room in each square to write a name, plus a
 * few lines under the grid for the month's birthdays. The same HTML is used
 * for printing (the print dialog also offers "Save as PDF") and as a .doc
 * file Word opens; the CSV lays the same grids out in Excel cells.
 */
import { LIST_MONTHS } from "./birthday-list-template";

export type WeekStart = "sunday" | "monday";

export const CALENDAR_MONTHS = LIST_MONTHS;

/** The year in the plan's title tag, and the one after it. */
export const CALENDAR_YEARS = [2026, 2027] as const;
export type CalendarYear = (typeof CALENDAR_YEARS)[number];

/** Lines under each month's grid for writing that month's birthdays. */
export const CALENDAR_NOTE_LINES = 4;

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

export function weekdayLabels(weekStart: WeekStart): string[] {
  return weekStart === "monday" ? [...WEEKDAYS.slice(1), WEEKDAYS[0]] : [...WEEKDAYS];
}

export function daysInMonth(year: number, monthIndex: number): number {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

/**
 * The month as weeks of seven cells, `null` for the blanks before the 1st
 * and after the last day. Four to six weeks depending on the month.
 */
export function monthWeeks(year: number, monthIndex: number, weekStart: WeekStart): (number | null)[][] {
  const firstWeekday = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay(); // 0 = Sunday
  const offset = weekStart === "monday" ? (firstWeekday + 6) % 7 : firstWeekday;
  const total = daysInMonth(year, monthIndex);
  const cells: (number | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: total }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

/** Which months to include: all twelve, or one (0 = January). */
export function monthIndexes(month: number | "all"): number[] {
  return month === "all" ? CALENDAR_MONTHS.map((_, i) => i) : [month];
}

export function calendarFileName(year: number, month: number | "all"): string {
  const part = month === "all" ? String(year) : `${CALENDAR_MONTHS[month].toLowerCase()}-${year}`;
  return `birthday-calendar-${part}`;
}

/** CSV with a BOM so Excel reads it as UTF-8: each month as a block of cells. */
export function buildCalendarCsv(year: number, weekStart: WeekStart, month: number | "all"): string {
  const rows: string[][] = [];
  for (const m of monthIndexes(month)) {
    rows.push([`${CALENDAR_MONTHS[m]} ${year}`, "", "", "", "", "", ""]);
    rows.push(weekdayLabels(weekStart));
    for (const week of monthWeeks(year, m, weekStart)) {
      rows.push(week.map((d) => (d === null ? "" : String(d))));
      // A blank row under each week of dates: the "square" to write names in.
      rows.push(["", "", "", "", "", "", ""]);
    }
    rows.push(["", "", "", "", "", "", ""]);
  }
  return "﻿" + rows.map((r) => r.join(",")).join("\r\n") + "\r\n";
}

/** Printable pages, one month each. Also saved as the Word (.doc) file. */
export function buildCalendarHtml(year: number, weekStart: WeekStart, month: number | "all"): string {
  const head = weekdayLabels(weekStart)
    .map((d) => `<th>${d}</th>`)
    .join("");
  const pages = monthIndexes(month)
    .map((m, i) => {
      const weeks = monthWeeks(year, m, weekStart)
        .map(
          (week) =>
            `<tr>${week.map((d) => (d === null ? `<td class="x"></td>` : `<td><span>${d}</span></td>`)).join("")}</tr>`,
        )
        .join("\n");
      const notes = `<tr><td></td></tr>`.repeat(CALENDAR_NOTE_LINES);
      return `<div class="month"${i > 0 ? ` style="page-break-before:always"` : ""}>
<h1>${CALENDAR_MONTHS[m]} ${year}</h1>
<table class="grid">
<thead><tr>${head}</tr></thead>
<tbody>
${weeks}
</tbody>
</table>
<p class="label">Birthdays this month</p>
<table class="notes"><tbody>${notes}</tbody></table>
</div>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="en">
<head>
<meta charset="utf-8">
<title>Birthday Calendar ${year}</title>
<style>
@page { size: auto; margin: 12mm; }
body { font-family: Arial, Helvetica, sans-serif; color: #1f2937; margin: 0; }
.month { break-after: page; }
.month:last-child { break-after: auto; }
h1 { font-size: 22pt; margin: 0 0 8pt; }
table { width: 100%; border-collapse: collapse; }
.grid { table-layout: fixed; }
.grid th { font-size: 9pt; font-weight: normal; color: #6b7280; text-align: left; padding: 2pt 4pt; border-bottom: 1pt solid #9ca3af; }
.grid td { border: 0.75pt solid #d1d5db; height: 62pt; vertical-align: top; padding: 3pt 4pt; }
.grid td span { font-size: 10pt; font-weight: bold; }
.grid td.x { background: #f9fafb; }
.label { font-size: 11pt; font-weight: bold; margin: 12pt 0 2pt; }
.notes td { border-bottom: 0.75pt solid #d1d5db; height: 18pt; }
footer { font-size: 7pt; color: #9ca3af; margin-top: 6pt; }
</style>
</head>
<body>
${pages}
<footer>Free template from birthdayreminders.us</footer>
</body>
</html>`;
}
