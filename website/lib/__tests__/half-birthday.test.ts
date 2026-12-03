import { describe, expect, it } from "vitest";

import {
  daysInMonth,
  halfBirthday,
  halfBirthdayInYear,
  halfBirthdayLabel,
  halfBirthdayMonth,
  halfBirthdayMonthTable,
} from "../half-birthday";

/** Local date, month 1-based, so the cases read like the copy. */
const at = (y: number, m: number, d: number, h = 0) => new Date(y, m - 1, d, h);
const ymd = (date: Date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()];

describe("half birthday (/half-birthday-calculator)", () => {
  it("moves the month on by six, wrapping round the year", () => {
    expect(halfBirthdayMonth(1)).toBe(7);
    expect(halfBirthdayMonth(6)).toBe(12);
    expect(halfBirthdayMonth(7)).toBe(1);
    expect(halfBirthdayMonth(12)).toBe(6);
  });

  it("matches the two worked examples on the page", () => {
    const may = halfBirthday(5, 20, at(2026, 8, 1));
    expect(ymd(may.next)).toEqual([2026, 11, 20]);
    expect(may.days).toBe(111);

    const christmas = halfBirthday(12, 25, at(2027, 1, 1));
    expect(ymd(christmas.next)).toEqual([2027, 6, 25]);
    expect(christmas.days).toBe(175);
  });

  it("sends December birthdays to June", () => {
    expect(ymd(halfBirthdayInYear(12, 1, 2027))).toEqual([2027, 6, 1]);
    expect(ymd(halfBirthdayInYear(12, 31, 2027))).toEqual([2027, 6, 30]);
    expect(halfBirthdayLabel(12, 31)).toBe("June 30");
  });

  it("puts August 29 to 31 on the last day of February", () => {
    for (const day of [29, 30, 31]) {
      expect(ymd(halfBirthdayInYear(8, day, 2027))).toEqual([2027, 2, 28]);
      expect(ymd(halfBirthdayInYear(8, day, 2028))).toEqual([2028, 2, 29]);
      expect(halfBirthdayLabel(8, day)).toBe("February 28 (29 in a leap year)");
    }
    expect(ymd(halfBirthdayInYear(8, 28, 2028))).toEqual([2028, 2, 28]);
    expect(halfBirthdayLabel(8, 28)).toBe("February 28");
  });

  it("flags a half birthday moved to the end of a short month", () => {
    expect(halfBirthday(8, 31, at(2026, 12, 2)).movedToMonthEnd).toBe(true);
    // In a leap year Aug 29 has a real Feb 29, so nothing moved.
    expect(halfBirthday(8, 29, at(2027, 12, 2)).movedToMonthEnd).toBe(false);
    expect(halfBirthday(8, 29, at(2026, 12, 2)).movedToMonthEnd).toBe(true);
    expect(halfBirthday(3, 31, at(2026, 1, 1)).movedToMonthEnd).toBe(true);
    expect(halfBirthday(3, 30, at(2026, 1, 1)).movedToMonthEnd).toBe(false);
  });

  it("handles the other 31st birthdays", () => {
    expect(halfBirthdayLabel(3, 31)).toBe("September 30");
    expect(halfBirthdayLabel(5, 31)).toBe("November 30");
    expect(halfBirthdayLabel(10, 31)).toBe("April 30");
    expect(halfBirthdayLabel(1, 31)).toBe("July 31");
    expect(halfBirthdayLabel(7, 31)).toBe("January 31");
  });

  it("puts a February 29 birthday on August 29 every year", () => {
    expect(ymd(halfBirthday(2, 29, at(2026, 12, 2)).next)).toEqual([2027, 8, 29]);
    expect(ymd(halfBirthdayInYear(2, 29, 2027))).toEqual([2027, 8, 29]);
    expect(halfBirthdayLabel(2, 29)).toBe("August 29");
  });

  it("counts to next year once this year's half birthday has passed", () => {
    const result = halfBirthday(5, 20, at(2026, 12, 2, 15));
    expect(ymd(result.next)).toEqual([2027, 11, 20]);
    expect(result.days).toBe(353);
    expect(result.isToday).toBe(false);
  });

  it("says when the half birthday is today and counts to the next one", () => {
    const result = halfBirthday(6, 2, at(2026, 12, 2, 9));
    expect(result.days).toBe(0);
    expect(result.isToday).toBe(true);
    expect(ymd(result.following)).toEqual([2027, 12, 2]);
    expect(result.followingDays).toBe(365);
  });

  it("treats Feb 28 as today for an August 31 birthday in a non-leap year", () => {
    const result = halfBirthday(8, 31, at(2027, 2, 28, 18));
    expect(result.isToday).toBe(true);
    expect(ymd(result.following)).toEqual([2028, 2, 29]);
    expect(result.followingDays).toBe(366);
  });

  it("is 1 day the day before, ignoring the time of day", () => {
    expect(halfBirthday(6, 3, at(2026, 12, 2, 23)).days).toBe(1);
  });

  it("knows how long each month is", () => {
    expect(daysInMonth(2027, 2)).toBe(28);
    expect(daysInMonth(2028, 2)).toBe(29);
    expect(daysInMonth(2100, 2)).toBe(28);
    expect(daysInMonth(2027, 4)).toBe(30);
    expect(daysInMonth(2027, 12)).toBe(31);
  });

  it("builds the month table", () => {
    const rows = halfBirthdayMonthTable();
    expect(rows).toHaveLength(12);
    expect(rows[0]).toEqual({ birthday: "January", half: "July" });
    expect(rows[7]).toEqual({ birthday: "August", half: "February" });
    expect(rows[11]).toEqual({ birthday: "December", half: "June" });
  });
});
