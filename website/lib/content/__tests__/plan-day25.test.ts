import { describe, expect, it } from "vitest";

import { ANDROID_PATH, ANDROID_SECTIONS } from "../android-page";
import { CAL_PATH, CAL_SECTIONS } from "../birthday-calendar-template-page";
import { EMAIL_PATH, EMAIL_SECTIONS } from "../birthday-email-reminders-page";
import { LIST_PATH, LIST_SECTIONS } from "../birthday-list-template-page";
import { IOS_PATH, IOS_SECTIONS } from "../ios-page";

const links = Object.fromEntries(
  [
    [ANDROID_PATH, ANDROID_SECTIONS],
    [IOS_PATH, IOS_SECTIONS],
    [EMAIL_PATH, EMAIL_SECTIONS],
    [LIST_PATH, LIST_SECTIONS],
    [CAL_PATH, CAL_SECTIONS],
  ].map(([path, sections]) => [
    path as string,
    (sections as typeof IOS_SECTIONS)
      .flatMap((s) => s.paragraphs.flat())
      .flatMap((p) => (typeof p === "string" ? [] : [`${p.text} -> ${p.href}`])),
  ]),
);

describe("Day 25: internal links for the Days 1 to 7 pages", () => {
  it.each([
    ["birthday alarm app -> /birthday-alarm", [ANDROID_PATH, IOS_PATH, EMAIL_PATH]],
    ["birthday tracker app -> /birthday-tracker", [ANDROID_PATH, LIST_PATH, CAL_PATH]],
    ["best birthday reminder apps -> /blog/best-birthday-reminder-apps", [ANDROID_PATH, IOS_PATH, LIST_PATH]],
    // The third link, from the homepage, was there before.
    ["family birthday calendar -> /family-birthday-calendar", [LIST_PATH, CAL_PATH]],
  ])("links %s once from each source page", (link, sources) => {
    for (const source of sources) {
      expect(links[source].filter((l) => l === link)).toHaveLength(1);
    }
  });
});
