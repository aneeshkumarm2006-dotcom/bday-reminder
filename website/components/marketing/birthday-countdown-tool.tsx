"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useId, useState, useSyncExternalStore } from "react";

import { buttonVariants } from "@/components/ui/button";
import {
  MONTH_NAMES,
  birthdayCountdown,
  clockParts,
  dayCount,
  daysToEachMonth,
  isValidBirthday,
  longDate,
} from "@/lib/birthday-countdown";
import { maxDayInMonth } from "@/lib/dates";

/**
 * The free countdown at /birthday-countdown (30-day plan, Day 7). Works with no
 * account and stores nothing: the month and day live in component state only.
 *
 * "Now" comes from `useSyncExternalStore`, not state set in an effect, for the
 * same reason as `lib/use-today.ts`: the server and the browser disagree about
 * the time, and this keeps hydration on the server's value before switching to
 * the viewer's own clock.
 */

function subscribeEverySecond(onChange: () => void): () => void {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}

/** Whole seconds since the epoch on the client; null while server rendering. */
function useNowSecond(): number | null {
  return useSyncExternalStore(
    subscribeEverySecond,
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
}

const fieldClass =
  "h-12 w-full rounded-md border border-border-strong bg-surface px-3.5 text-base text-ink transition-colors focus:border-biro";

const pad = (n: number) => String(n).padStart(2, "0");

export function BirthdayCountdownTool({ ctaLabel }: { ctaLabel: string }) {
  const [month, setMonth] = useState(0);
  const [day, setDay] = useState(0);
  const nowSecond = useNowSecond();
  const monthId = useId();
  const dayId = useId();

  const daysInMonth = month ? maxDayInMonth(month) : 31;
  const ready = nowSecond !== null && isValidBirthday(month, day);
  const result = ready ? birthdayCountdown(month, day, new Date(nowSecond * 1000)) : null;
  const clock = result ? clockParts(result.msLeft) : null;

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
          <select
            id={dayId}
            className={fieldClass}
            value={day}
            onChange={(e) => setDay(Number(e.target.value))}
          >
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
        {!result || !clock ? (
          <p className="text-ink-muted">Pick a month and a day to start the countdown.</p>
        ) : (
          <>
            <div aria-live="polite">
              {result.isToday ? (
                <>
                  <p className="font-display text-4xl font-semibold tracking-[-0.02em] text-biro sm:text-5xl">
                    It&apos;s today. Happy birthday!
                  </p>
                  <p className="mt-3 text-ink-secondary">
                    Your next one is {dayCount(result.followingDays)} away, on{" "}
                    {longDate(result.following)}.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-display text-6xl font-semibold tabular-nums tracking-[-0.03em] text-biro sm:text-7xl">
                    {result.days.toLocaleString("en-US")}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-ink">
                    {result.days === 1 ? "day" : "days"} until your birthday
                  </p>
                  <p className="mt-3 text-ink-secondary">
                    Your next birthday is on {longDate(result.next)}.
                  </p>
                </>
              )}
              {result.feb29Moved && (
                <p className="mt-2 text-sm text-ink-muted">
                  There&apos;s no February 29 that year, so this counts to February 28.
                </p>
              )}
            </div>

            <div role="timer" aria-label="Exact time left" className="mt-6">
              <p className="text-xs font-medium text-ink-muted">
                Exact time left until {result.isToday ? "your next birthday" : "your birthday"} starts
              </p>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {(
                  [
                    ["days", clock.days.toLocaleString("en-US")],
                    ["hours", pad(clock.hours)],
                    ["minutes", pad(clock.minutes)],
                    ["seconds", pad(clock.seconds)],
                  ] as const
                ).map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-surface-sunken px-2 py-3">
                    <span className="block font-display text-2xl font-semibold tabular-nums text-ink">{value}</span>
                    <span className="block text-xs text-ink-muted">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/signup"
              className={`${buttonVariants({ size: "lg" })} mt-6 gap-2 hover:-translate-y-0.5`}
            >
              {ctaLabel}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

/* ----------------------------- the month table ---------------------------- */

function subscribeEveryMinute(onChange: () => void): () => void {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}

function localStamp(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function parseStamp(stamp: string): Date {
  const [y, m, d] = stamp.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/**
 * Days from today to the 1st of each month. Server-rendered from the server's
 * date (so crawlers see a real table), then recomputed from the viewer's own
 * date after hydration.
 */
export function CountdownMonthTable({
  serverToday,
  columns,
}: {
  /** "YYYY-M-D", the server's date at render time. */
  serverToday: string;
  columns: string[];
}) {
  const stamp = useSyncExternalStore(subscribeEveryMinute, localStamp, () => serverToday);
  const today = parseStamp(stamp);
  const rows = daysToEachMonth(today);

  return (
    <div className="overflow-x-auto rounded-lg border border-border-subtle">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">
          Days from {longDate(today)} to the 1st of each month
        </caption>
        <thead className="border-b border-border-subtle bg-surface-sunken text-xs text-ink-muted">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-2.5 font-medium">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.month} className="border-b border-border-subtle last:border-0">
              <th scope="row" className="px-4 py-3 font-medium text-ink">
                {row.month}
              </th>
              <td className="px-4 py-3 tabular-nums text-ink-secondary">
                {row.days === 0 ? "Today is the 1st" : dayCount(row.days)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-border-subtle px-4 py-2.5 text-xs text-ink-muted">
        Counted from {longDate(today)}.
      </p>
    </div>
  );
}
