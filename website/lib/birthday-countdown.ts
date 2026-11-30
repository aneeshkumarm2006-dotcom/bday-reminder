import { daysUntil, isLeapYear, maxDayInMonth, nextOccurrence, startOfDay } from "./dates";

/**
 * The maths behind the free countdown at /birthday-countdown (30-day plan,
 * Day 7). Pure, so it runs the same in the browser and in the unit tests.
 *
 * Everything is in the viewer's local time: "today" and "midnight on your
 * birthday" are whatever the device clock says, which is the answer someone
 * asking "how many days until my birthday" actually means. A Feb 29 birthday
 * counts to Feb 28 in a non-leap year, the same default the app uses.
 */

export const MONTH_NAMES = [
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

/** True for a real month/day pair. Feb 29 is valid: the year is never asked for. */
export function isValidBirthday(month: number, day: number): boolean {
  return (
    Number.isInteger(month) &&
    Number.isInteger(day) &&
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= maxDayInMonth(month)
  );
}

export interface BirthdayCountdown {
  /** Local midnight at the start of the birthday being counted to. */
  next: Date;
  /** Whole days from today to `next`. 0 when the birthday is today. */
  days: number;
  isToday: boolean;
  /** When it is today: the birthday after this one, and the days until it. */
  following: Date;
  followingDays: number;
  /** A Feb 29 birthday being counted to Feb 28 because `next` isn't a leap year. */
  feb29Moved: boolean;
  /**
   * Milliseconds until the next birthday *starts* (local midnight). Counts to
   * `following` on the day itself, since this one has already begun.
   */
  msLeft: number;
}

export function birthdayCountdown(month: number, day: number, now: Date = new Date()): BirthdayCountdown {
  const today = startOfDay(now);
  const next = nextOccurrence(month, day, "feb28", today);
  const days = daysUntil(next, today);
  const isToday = days === 0;
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const following = isToday ? nextOccurrence(month, day, "feb28", tomorrow) : next;
  const target = isToday ? following : next;

  return {
    next,
    days,
    isToday,
    following,
    followingDays: daysUntil(following, today),
    feb29Moved: month === 2 && day === 29 && !isLeapYear(target.getFullYear()),
    msLeft: Math.max(0, target.getTime() - now.getTime()),
  };
}

/** Split a duration into the parts the countdown clock shows. */
export function clockParts(ms: number): { days: number; hours: number; minutes: number; seconds: number } {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor((total % 86_400) / 3_600),
    minutes: Math.floor((total % 3_600) / 60),
    seconds: total % 60,
  };
}

/** The at-a-glance table: days from today to the 1st of each month. */
export function daysToEachMonth(now: Date = new Date()): { month: string; days: number }[] {
  const today = startOfDay(now);
  return MONTH_NAMES.map((month, i) => ({
    month,
    days: daysUntil(nextOccurrence(i + 1, 1, "feb28", today), today),
  }));
}

/** "1 day" / "12 days". */
export function dayCount(days: number): string {
  return `${days.toLocaleString("en-US")} ${days === 1 ? "day" : "days"}`;
}

/** "Tuesday, March 14, 2027". */
export function longDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
