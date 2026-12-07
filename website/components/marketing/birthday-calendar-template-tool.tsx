"use client";

import { ArrowRight, FileSpreadsheet, FileText, Printer } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  CALENDAR_MONTHS,
  CALENDAR_YEARS,
  buildCalendarCsv,
  buildCalendarHtml,
  calendarFileName,
  monthWeeks,
  weekdayLabels,
  type CalendarYear,
  type WeekStart,
} from "@/lib/birthday-calendar-template";

/**
 * The free birthday calendar template at /birthday-calendar-template (30-day
 * plan, Day 11). No account and nothing stored: the files are built in the
 * browser, the same way as the Day 10 list template.
 *
 * Print goes through a hidden iframe holding only the calendar, so the page
 * around it never prints and no pop-up blocker gets in the way. The print
 * dialog is where "Save as PDF" lives.
 */

function download(filename: string, type: string, body: string) {
  const url = URL.createObjectURL(new Blob([body], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function printCalendar(html: string) {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
  document.body.appendChild(frame);
  const doc = frame.contentDocument;
  const win = frame.contentWindow;
  if (!doc || !win) {
    frame.remove();
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();
  setTimeout(() => {
    win.focus();
    win.print();
    setTimeout(() => frame.remove(), 1000);
  }, 50);
}

const WEEK_STARTS: { id: WeekStart; label: string }[] = [
  { id: "sunday", label: "Sunday" },
  { id: "monday", label: "Monday" },
];

const selectClass =
  "mt-1 w-full rounded-md border border-border-strong bg-paper px-3 py-2 text-sm text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-biro";

export function BirthdayCalendarTemplateTool({ ctaLabel }: { ctaLabel: string }) {
  const [year, setYear] = useState<CalendarYear>(CALENDAR_YEARS[0]);
  const [month, setMonth] = useState<number | "all">("all");
  const [weekStart, setWeekStart] = useState<WeekStart>("sunday");

  const previewMonth = month === "all" ? 0 : month;
  const weeks = monthWeeks(year, previewMonth, weekStart);
  const file = calendarFileName(year, month);

  return (
    <div className="mx-auto w-full max-w-2xl rounded-xl border border-border-subtle bg-surface p-5 text-left shadow-[0_18px_40px_-30px_rgba(15,23,42,0.45)] sm:p-7">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="text-sm font-medium text-ink">
          Year
          <select className={selectClass} value={year} onChange={(e) => setYear(Number(e.target.value) as CalendarYear)}>
            {CALENDAR_YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-ink">
          Months
          <select
            className={selectClass}
            value={month}
            onChange={(e) => setMonth(e.target.value === "all" ? "all" : Number(e.target.value))}
          >
            <option value="all">All 12 months</option>
            {CALENDAR_MONTHS.map((name, i) => (
              <option key={name} value={i}>
                {name} only
              </option>
            ))}
          </select>
        </label>
        <div className="text-sm font-medium text-ink">
          <span id="week-start-label">Week starts on</span>
          <div
            role="radiogroup"
            aria-labelledby="week-start-label"
            className="mt-1 inline-flex w-full rounded-md border border-border-strong p-1"
          >
            {WEEK_STARTS.map((w) => (
              <button
                key={w.id}
                type="button"
                role="radio"
                aria-checked={weekStart === w.id}
                onClick={() => setWeekStart(w.id)}
                className={`flex-1 rounded px-3 py-1 text-sm font-medium transition-colors ${
                  weekStart === w.id ? "bg-biro text-paper" : "text-ink-secondary hover:text-ink"
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-border-subtle bg-paper p-4" aria-label="Calendar preview">
        <p className="font-display text-lg font-semibold text-ink">
          {CALENDAR_MONTHS[previewMonth]} {year}
        </p>
        <div className="mt-3 grid grid-cols-7 text-[11px] text-ink-muted">
          {weekdayLabels(weekStart).map((d) => (
            <span key={d} className="border-b border-border-strong px-1 pb-1">
              {d}
            </span>
          ))}
          {weeks.flat().map((d, i) => (
            <span
              key={i}
              className={`h-10 border-b border-r border-border-subtle px-1 pt-0.5 text-xs font-semibold text-ink ${i % 7 === 0 ? "border-l" : ""} ${
                d === null ? "bg-surface-sunken/60" : ""
              }`}
            >
              {d ?? ""}
            </span>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink-muted">
          {month === "all"
            ? "Preview of January. The file has all twelve months, one per page."
            : "Preview of the month you picked. It prints on one page."}
        </p>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        <Button type="button" onClick={() => printCalendar(buildCalendarHtml(year, weekStart, month))}>
          <Printer aria-hidden="true" />
          Print or save as PDF
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => download(`${file}.doc`, "application/msword", buildCalendarHtml(year, weekStart, month))}
        >
          <FileText aria-hidden="true" />
          Download for Word
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => download(`${file}.csv`, "text/csv;charset=utf-8", buildCalendarCsv(year, weekStart, month))}
        >
          <FileSpreadsheet aria-hidden="true" />
          Download for Excel
        </Button>
      </div>

      <div className="mt-6 border-t border-border-subtle pt-6 text-center">
        <Link href="/signup" className={`${buttonVariants({ size: "lg" })} gap-2 hover:-translate-y-0.5`}>
          {ctaLabel}
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
