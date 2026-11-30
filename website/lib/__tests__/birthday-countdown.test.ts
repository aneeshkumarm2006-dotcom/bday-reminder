import { describe, expect, it } from "vitest";

import {
  birthdayCountdown,
  clockParts,
  dayCount,
  daysToEachMonth,
  isValidBirthday,
} from "../birthday-countdown";

/** Local date-time, month 1-based, so the cases read like the copy. */
const at = (y: number, m: number, d: number, h = 0, min = 0) => new Date(y, m - 1, d, h, min);

describe("birthday countdown (/birthday-countdown)", () => {
  it("matches the two worked examples on the page", () => {
    expect(birthdayCountdown(7, 4, at(2026, 3, 1)).days).toBe(125);
    expect(birthdayCountdown(2, 10, at(2026, 10, 20)).days).toBe(113);
  });

  it("counts to next year once this year's birthday has passed", () => {
    const result = birthdayCountdown(1, 5, at(2026, 12, 1, 15));
    expect(result.next.getFullYear()).toBe(2027);
    expect(result.days).toBe(35);
    expect(result.isToday).toBe(false);
  });

  it("is 1 day the day before, ignoring the time of day", () => {
    expect(birthdayCountdown(12, 2, at(2026, 12, 1, 23, 59)).days).toBe(1);
  });

  it("says when the birthday is today and counts to the next one", () => {
    const result = birthdayCountdown(12, 1, at(2026, 12, 1, 9));
    expect(result.days).toBe(0);
    expect(result.isToday).toBe(true);
    expect(result.following.getFullYear()).toBe(2027);
    expect(result.followingDays).toBe(365);
    // The clock runs to the start of the next birthday, not this one.
    expect(clockParts(result.msLeft).days).toBe(364);
  });

  it("counts a Feb 29 birthday to Feb 28 in a non-leap year and says so", () => {
    const result = birthdayCountdown(2, 29, at(2026, 12, 1));
    expect(result.next.getMonth()).toBe(1);
    expect(result.next.getDate()).toBe(28);
    expect(result.next.getFullYear()).toBe(2027);
    expect(result.feb29Moved).toBe(true);
  });

  it("counts a Feb 29 birthday to the 29th in a leap year", () => {
    const result = birthdayCountdown(2, 29, at(2027, 12, 1));
    expect(result.next.getFullYear()).toBe(2028);
    expect(result.next.getDate()).toBe(29);
    expect(result.feb29Moved).toBe(false);
    expect(result.days).toBe(90);
  });

  it("treats Feb 28 as the day for a Feb 29 birthday in a non-leap year", () => {
    const result = birthdayCountdown(2, 29, at(2027, 2, 28, 12));
    expect(result.isToday).toBe(true);
    // The next one is the real Feb 29, 2028.
    expect(result.following.getDate()).toBe(29);
    expect(result.followingDays).toBe(366);
  });

  it("splits the time left into clock parts", () => {
    expect(clockParts(((2 * 24 + 3) * 3600 + 4 * 60 + 5) * 1000 + 999)).toEqual({
      days: 2,
      hours: 3,
      minutes: 4,
      seconds: 5,
    });
    expect(clockParts(-5)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });

  it("exact time left runs to local midnight", () => {
    const result = birthdayCountdown(12, 2, at(2026, 12, 1, 18, 30));
    expect(clockParts(result.msLeft)).toEqual({ days: 0, hours: 5, minutes: 30, seconds: 0 });
  });

  it("validates month and day, Feb 29 included", () => {
    expect(isValidBirthday(2, 29)).toBe(true);
    expect(isValidBirthday(2, 30)).toBe(false);
    expect(isValidBirthday(4, 31)).toBe(false);
    expect(isValidBirthday(13, 1)).toBe(false);
    expect(isValidBirthday(0, 1)).toBe(false);
  });

  it("builds the month table from today", () => {
    const rows = daysToEachMonth(at(2026, 12, 1));
    expect(rows).toHaveLength(12);
    expect(rows[11]).toEqual({ month: "December", days: 0 });
    expect(rows[0]).toEqual({ month: "January", days: 31 });
    expect(rows[10]).toEqual({ month: "November", days: 335 });
  });

  it("pluralises the day count", () => {
    expect(dayCount(1)).toBe("1 day");
    expect(dayCount(0)).toBe("0 days");
    expect(dayCount(1234)).toBe("1,234 days");
  });
});
