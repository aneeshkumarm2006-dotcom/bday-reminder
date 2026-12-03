import { MONTH_NAMES } from "./birthday-countdown";
import { daysUntil, isLeapYear, startOfDay } from "./dates";

/**
 * The maths behind the free half birthday calculator at
 * /half-birthday-calculator (30-day plan, Day 8). Pure, so it runs the same in
 * the browser and in the unit tests.
 *
 * The rule: a half birthday is the same day number six months after the
 * birthday. When that day doesn't exist in the target month (August 31 has no
 * February 31), it's the last day of that month instead. So August 29, 30 and
 * 31 all land on February 28, or February 29 in a leap year, and a February 29
 * birthday lands on August 29 every year. Like the countdown, "today" is the
 * viewer's local date.
 */

/** Days in a 1-based month of a given year. */
export function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  return [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
}

/** The 1-based month six months after `month`. */
export function halfBirthdayMonth(month: number): number {
  return ((month + 5) % 12) + 1;
}

/** The half birthday of a month/day in a given year, clamped to the month's last day. */
export function halfBirthdayInYear(month: number, day: number, year: number): Date {
  const halfMonth = halfBirthdayMonth(month);
  return new Date(year, halfMonth - 1, Math.min(day, daysInMonth(year, halfMonth)));
}

export interface HalfBirthday {
  /** 1-based month of the half birthday. */
  month: number;
  /** Local midnight at the start of the next half birthday (today if it is today). */
  next: Date;
  /** Whole days from today to `next`. 0 when it is today. */
  days: number;
  isToday: boolean;
  /** When it is today: the half birthday after this one, and the days until it. */
  following: Date;
  followingDays: number;
  /** The birthday's day number doesn't exist in the half birthday month, so `next` is its last day. */
  movedToMonthEnd: boolean;
}

/** The next half birthday on or after `from`'s date. */
function nextHalfBirthday(month: number, day: number, from: Date): Date {
  const base = startOfDay(from);
  for (let year = base.getFullYear(); ; year++) {
    const candidate = halfBirthdayInYear(month, day, year);
    if (candidate.getTime() >= base.getTime()) return candidate;
  }
}

export function halfBirthday(month: number, day: number, now: Date = new Date()): HalfBirthday {
  const today = startOfDay(now);
  const next = nextHalfBirthday(month, day, today);
  const days = daysUntil(next, today);
  const isToday = days === 0;
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const following = isToday ? nextHalfBirthday(month, day, tomorrow) : next;

  return {
    month: halfBirthdayMonth(month),
    next,
    days,
    isToday,
    following,
    followingDays: daysUntil(following, today),
    movedToMonthEnd: next.getDate() !== day,
  };
}

/**
 * The half birthday as a date without a year, for the result line: "February
 * 28 (29 in a leap year)" for August 29 to 31, otherwise "November 20".
 */
export function halfBirthdayLabel(month: number, day: number): string {
  const halfMonth = halfBirthdayMonth(month);
  const name = MONTH_NAMES[halfMonth - 1];
  if (halfMonth === 2 && day >= 29) return `${name} 28 (29 in a leap year)`;
  const max = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][halfMonth - 1];
  return `${name} ${Math.min(day, max)}`;
}

/** The at-a-glance table: each birth month and its half birthday month. */
export function halfBirthdayMonthTable(): { birthday: string; half: string }[] {
  return MONTH_NAMES.map((birthday, i) => ({
    birthday,
    half: MONTH_NAMES[halfBirthdayMonth(i + 1) - 1],
  }));
}
