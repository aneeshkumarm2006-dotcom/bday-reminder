"use client";

import { ArrowRight, FileSpreadsheet, FileText, Printer } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  LIST_MONTHS,
  LINES_PER_MONTH,
  buildListCsv,
  buildListHtml,
  groupColumn,
  listHeading,
  type ListVariant,
} from "@/lib/birthday-list-template";

/**
 * The free birthday list template at /birthday-list-template (30-day plan,
 * Day 10). No account and nothing stored: the files are built in the browser.
 *
 * Print goes through a hidden iframe holding only the template, so the page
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

function printTemplate(html: string) {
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

const VARIANTS: { id: ListVariant; label: string }[] = [
  { id: "family", label: "Family" },
  { id: "staff", label: "Staff" },
];

export function BirthdayListTemplateTool({ ctaLabel }: { ctaLabel: string }) {
  const [variant, setVariant] = useState<ListVariant>("family");
  const file = variant === "staff" ? "staff-birthday-list" : "family-birthday-list";
  const preview = LIST_MONTHS.slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-2xl rounded-xl border border-border-subtle bg-surface p-5 text-left shadow-[0_18px_40px_-30px_rgba(15,23,42,0.45)] sm:p-7">
      <div role="radiogroup" aria-label="Template version" className="inline-flex rounded-md border border-border-strong p-1">
        {VARIANTS.map((v) => (
          <button
            key={v.id}
            type="button"
            role="radio"
            aria-checked={variant === v.id}
            onClick={() => setVariant(v.id)}
            className={`rounded px-4 py-1.5 text-sm font-medium transition-colors ${
              variant === v.id ? "bg-biro text-paper" : "text-ink-secondary hover:text-ink"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-lg border border-border-subtle bg-paper p-4" aria-label="Template preview">
        <p className="font-display text-lg font-semibold text-ink">{listHeading(variant)}</p>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          {preview.map((month) => (
            <div key={month}>
              <p className="text-sm font-semibold text-ink">{month}</p>
              <div className="mt-1 grid grid-cols-[2.2rem_1fr_1fr] border-b border-border-strong pb-1 text-[11px] text-ink-muted">
                <span>Day</span>
                <span>Name</span>
                <span>{groupColumn(variant)}</span>
              </div>
              {Array.from({ length: LINES_PER_MONTH }, (_, i) => (
                <div key={i} className="h-6 border-b border-border-subtle" />
              ))}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink-muted">Preview of January to March. The template has all twelve months.</p>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        <Button type="button" onClick={() => printTemplate(buildListHtml(variant))}>
          <Printer aria-hidden="true" />
          Print or save as PDF
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => download(`${file}.doc`, "application/msword", buildListHtml(variant))}
        >
          <FileText aria-hidden="true" />
          Download for Word
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => download(`${file}.csv`, "text/csv;charset=utf-8", buildListCsv(variant))}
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
