"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useId, useState, useSyncExternalStore } from "react";

import { buttonVariants } from "@/components/ui/button";
import { MONTH_NAMES, dayCount, isValidBirthday, longDate } from "@/lib/birthday-countdown";
import { maxDayInMonth } from "@/lib/dates";
import { halfBirthday, halfBirthdayLabel } from "@/lib/half-birthday";

/**
 * The free half birthday calculator at /half-birthday-calculator (30-day plan,
 * Day 8). Works with no account and stores nothing: the month and day live in
 * component state only.
 *
 * "Today" comes from `useSyncExternalStore` (as in the Day 7 countdown), so
 * hydration uses no date at all and the browser then switches to the viewer's
 * own local date, re-checked every minute so it rolls over at midnight.
 */

function subscribeEveryMinute(onChange: () => void): () => void {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}

/** "YYYY-M-D" for the viewer's local date; null while server rendering. */
function useLocalDateStamp(): string | null {
  return useSyncExternalStore(
    subscribeEveryMinute,
    () => {
      const d = new Date();
      return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    },
    () => null,
  );
}

function parseStamp(stamp: string): Date {
  const [y, m, d] = stamp.split("-").map(Number);
  return new Date(y, m - 1, d);
}

const fieldClass =
  "h-12 w-full rounded-md border border-border-strong bg-surface px-3.5 text-base text-ink transition-colors focus:border-biro";

export function HalfBirthdayTool({ ctaLabel }: { ctaLabel: string }) {
  const [month, setMonth] = useState(0);
  const [day, setDay] = useState(0);
  const stamp = useLocalDateStamp();
  const monthId = useId();
  const dayId = useId();

  const daysInMonth = month ? maxDayInMonth(month) : 31;
  const ready = stamp !== null && isValidBirthday(month, day);
  const result = ready ? halfBirthday(month, day, parseStamp(stamp)) : null;

  return (
    <div className="mx-auto w-full max-w-xl rounded-xl border border-border-subtle bg-surface p-5 text-left shadow-[0_18px_40px_-30px_rgba(15,23,42,0.45)] sm:p-7">
      <div className="grid grid-cols-[1.4fr_1fr] gap-3">
        <div>
          <label htmlFor={monthId} className="mb-1.5 block text-sm font-medium text-ink-secondary">
            Birthday month
          </label>
          <select
            id={monthId}
            className={fieldClass}
            value={month}
            onChange={(e) => {
              const next = Number(e.target.value);
              setMonth(next);
              // Keep the day valid when moving to a shorter month.
              if (next && day > maxDayInMonth(next)) setDay(maxDayInMonth(next));
            }}
          >
            <option value={0}>Month</option>
            {MONTH_NAMES.map((name, i) => (
              <option key={name} value={i + 1}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={dayId} className="mb-1.5 block text-sm font-medium text-ink-secondary">
            Day
          </label>
          <select id={dayId} className={fieldClass} value={day} onChange={(e) => setDay(Number(e.target.value))}>
            <option value={0}>Day</option>
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 border-t border-border-subtle pt-6 text-center">
        {!result ? (
          <p className="text-ink-muted">Pick a month and a day to find your half birthday.</p>
        ) : (
          <>
            <div aria-live="polite">
              <p className="text-sm font-medium text-ink-muted">Your half birthday is</p>
              <p className="mt-1 font-display text-4xl font-semibold tracking-[-0.02em] text-biro sm:text-5xl">
                {halfBirthdayLabel(month, day)}
              </p>
              {result.isToday ? (
                <>
                  <p className="mt-4 font-display text-lg font-semibold text-ink">
                    It&apos;s today. Happy half birthday!
                  </p>
                  <p className="mt-2 text-ink-secondary">
                    The next one is {dayCount(result.followingDays)} away, on {longDate(result.following)}.
                  </p>
                </>
              ) : (
                <>
                  <p className="mt-4 font-display text-lg font-semibold text-ink">
                    {dayCount(result.days)} until your next half birthday
                  </p>
                  <p className="mt-2 text-ink-secondary">That&apos;s {longDate(result.next)}.</p>
                </>
              )}
              {result.movedToMonthEnd && (
                <p className="mt-2 text-sm text-ink-muted">
                  {`${MONTH_NAMES[result.month - 1]} has no ${day}${ordinalSuffix(day)} that year, so it's the last day of the month.`}
                </p>
              )}
            </div>

            <Link href="/signup" className={`${buttonVariants({ size: "lg" })} mt-6 gap-2 hover:-translate-y-0.5`}>
              {ctaLabel}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

function ordinalSuffix(n: number): string {
  if (n % 100 >= 11 && n % 100 <= 13) return "th";
  return ({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[n % 10] ?? "th";
}
