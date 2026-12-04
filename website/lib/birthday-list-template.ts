/**
 * The birthday list template files behind /birthday-list-template (30-day
 * plan, Day 10). Pure functions, so the tests can check them: a CSV that
 * Excel and Google Sheets open, and one HTML document used both for printing
 * (the browser's print dialog also offers "Save as PDF") and as a .doc file,
 * which Microsoft Word opens as an editable document.
 */

export type ListVariant = "family" | "staff";

export const LIST_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/** Blank lines under each month: enough for most families, and it fits one page. */
export const LINES_PER_MONTH = 4;

/** The third column: who the person is to you, or which team they're on. */
export function groupColumn(variant: ListVariant): string {
  return variant === "staff" ? "Team" : "Relationship";
}

export function listHeading(variant: ListVariant): string {
  return variant === "staff" ? "Staff Birthday List" : "Family Birthday List";
}

/** CSV with a BOM so Excel reads it as UTF-8. Month is filled in on every row. */
export function buildListCsv(variant: ListVariant): string {
  const rows = [["Month", "Day", "Name", groupColumn(variant)]];
  for (const month of LIST_MONTHS) {
    for (let i = 0; i < LINES_PER_MONTH; i++) rows.push([month, "", "", ""]);
  }
  return "﻿" + rows.map((r) => r.join(",")).join("\r\n") + "\r\n";
}

/** One printable page: the twelve months in a two-column grid of small tables. */
export function buildListHtml(variant: ListVariant): string {
  const blank = `<tr><td class="d"></td><td></td><td></td></tr>`;
  const months = LIST_MONTHS.map(
    (month) => `<table>
<caption>${month}</caption>
<thead><tr><th class="d">Day</th><th>Name</th><th>${groupColumn(variant)}</th></tr></thead>
<tbody>${blank.repeat(LINES_PER_MONTH)}</tbody>
</table>`,
  ).join("\n");

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="en">
<head>
<meta charset="utf-8">
<title>${listHeading(variant)}</title>
<style>
@page { size: auto; margin: 12mm; }
body { font-family: Arial, Helvetica, sans-serif; color: #1f2937; margin: 0; }
h1 { font-size: 20pt; margin: 0 0 8pt; }
.grid { columns: 2; column-gap: 14pt; }
table { width: 100%; border-collapse: collapse; margin: 0 0 10pt; break-inside: avoid; page-break-inside: avoid; }
caption { text-align: left; font-weight: bold; font-size: 11pt; padding: 0 0 3pt; }
th { text-align: left; font-size: 8pt; font-weight: normal; color: #6b7280; border-bottom: 1pt solid #9ca3af; padding: 2pt 4pt; }
td { border-bottom: 0.75pt solid #d1d5db; height: 17pt; padding: 0 4pt; }
.d { width: 34pt; }
footer { font-size: 7pt; color: #9ca3af; margin-top: 4pt; }
</style>
</head>
<body>
<h1>${listHeading(variant)}</h1>
<div class="grid">
${months}
</div>
<footer>Free template from birthdayreminders.us</footer>
</body>
</html>`;
}
