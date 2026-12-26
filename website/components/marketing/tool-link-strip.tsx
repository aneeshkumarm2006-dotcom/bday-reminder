import { BellRing, Camera, CalendarDays, CalendarHeart, CalendarPlus, Heart, ListChecks, Mail, MessageSquare, Smartphone, Timer } from "lucide-react";
import Link from "next/link";

import { COUNTDOWN_LINK_TEXT, COUNTDOWN_PATH } from "@/lib/content/birthday-countdown-page";
import { CAL_LINK_TEXT, CAL_PATH } from "@/lib/content/birthday-calendar-template-page";
import { EMAIL_LINK_TEXT, EMAIL_PATH } from "@/lib/content/birthday-email-reminders-page";
import { ANDROID_LINK_TEXT, ANDROID_PATH } from "@/lib/content/android-page";
import { IOS_LINK_TEXT, IOS_PATH } from "@/lib/content/ios-page";
import { LIST_FAMILY_LINK_TEXT, LIST_PATH } from "@/lib/content/birthday-list-template-page";
import { HALF_LINK_TEXT, HALF_PATH } from "@/lib/content/half-birthday-page";
import { DAY15_LINK_TEXT, DAY15_PATH } from "@/lib/content/migrations/plan-day15";
import { DAY16_LINK_TEXT, DAY16_PATH } from "@/lib/content/migrations/plan-day16";
import { DAY17_LINK_TEXT, DAY17_PATH } from "@/lib/content/migrations/plan-day17";
import { DAY18_LINK_TEXT, DAY18_PATH } from "@/lib/content/migrations/plan-day18";
import { DAY19_LINK_TEXT, DAY19_PATH } from "@/lib/content/migrations/plan-day19";
import { DAY20_LINK_TEXT, DAY20_PATH } from "@/lib/content/migrations/plan-day20";
import { DAY21_LINK_TEXT, DAY21_PATH } from "@/lib/content/migrations/plan-day21";
import { DAY22_LINK_TEXT, DAY22_PATH } from "@/lib/content/migrations/plan-day22";

/**
 * 30-day plan, Days 7, 8, 10, 11, 12, 13, 14 and 15: the thin band that links related pages to the
 * free tools, with each tool's keyword as the link text. Rendered from route
 * files (as `afterHero` on the keyword pages), so a saved layout in /seoteam
 * can't drop it. Several tools on one page share a single band.
 */

export type ToolLinkId = "countdown" | "half-birthday" | "list-template" | "calendar-template" | "email-reminders" | "android" | "ios" | "iphone-calendar-post" | "google-calendar-post" | "facebook-post" | "countdown-social-post" | "countdown-ideas-post" | "reminder-message-post" | "anniversary-app" | "remember-post";

const TOOL_LINKS = {
  countdown: {
    Icon: Timer,
    href: COUNTDOWN_PATH,
    text: COUNTDOWN_LINK_TEXT,
    before: "Asking “",
    after: "?” Our free countdown answers it in a second, no sign-up needed.",
  },
  "half-birthday": {
    Icon: CalendarHeart,
    href: HALF_PATH,
    text: HALF_LINK_TEXT,
    before: "When is your half birthday? Our free ",
    after: " finds it in a second, no sign-up needed.",
  },
  // Day 10 (asked for on Day 3): from /family-birthday-calendar.
  "list-template": {
    Icon: ListChecks,
    href: LIST_PATH,
    text: LIST_FAMILY_LINK_TEXT,
    before: "Prefer paper? Print our free ",
    after: ", sorted by month.",
  },
  // Day 11: from /birthday-calendar and /family-birthday-calendar.
  "calendar-template": {
    Icon: CalendarDays,
    href: CAL_PATH,
    text: CAL_LINK_TEXT,
    before: "Want one on the wall? Print our ",
    after: ", one month per page.",
  },
  // Day 12: from /birthday-alarm, /free and /birthday-calendar.
  "email-reminders": {
    Icon: Mail,
    href: EMAIL_PATH,
    text: EMAIL_LINK_TEXT,
    before: "Want it in your inbox? Turn on ",
    after: ": pick how many days ahead and what time.",
  },
  // Day 13: from /free, /birthday-alarm and /birthday-countdown-app.
  android: {
    Icon: Smartphone,
    href: ANDROID_PATH,
    text: ANDROID_LINK_TEXT,
    before: "On a Pixel or Galaxy? Get the free ",
    after: ", with a home screen widget.",
  },
  // Day 14: from /free, /birthday-calendar and /birthday-countdown-app.
  ios: {
    Icon: Smartphone,
    href: IOS_PATH,
    text: IOS_LINK_TEXT,
    before: "On an iPhone? Get the free ",
    after: ", with a home screen widget.",
  },
  // Day 15: from /ios, /free and /birthday-calendar, to the blog post.
  "iphone-calendar-post": {
    Icon: CalendarPlus,
    href: DAY15_PATH,
    text: DAY15_LINK_TEXT,
    before: "Birthdays missing from your iPhone Calendar? See ",
    after: ", step by step.",
  },
  // Day 16: from /android, /free and /birthday-calendar, to the blog post.
  "google-calendar-post": {
    Icon: CalendarPlus,
    href: DAY16_PATH,
    text: DAY16_LINK_TEXT,
    before: "Use Google Calendar? Here is how to set a ",
    after: ".",
  },
  // Day 17: from /free, /android and /ios, to the blog post.
  "facebook-post": {
    Icon: BellRing,
    href: DAY17_PATH,
    text: DAY17_LINK_TEXT,
    before: "Friends' birthdays on Facebook? Here is how to get a ",
    after: ".",
  },
  // Day 18: from /free, /birthday-countdown and /birthday-countdown-app, to the blog post.
  "countdown-social-post": {
    Icon: Camera,
    href: DAY18_PATH,
    text: DAY18_LINK_TEXT,
    before: "Counting down in your story? Here is how to do a ",
    after: ".",
  },
  // Day 19: from /birthday-countdown, /birthday-countdown-app and /family-birthday-calendar, to the blog post.
  "countdown-ideas-post": {
    Icon: Timer,
    href: DAY19_PATH,
    text: DAY19_LINK_TEXT,
    before: "Make the wait more fun with these ",
    after: ", from paper chains to a midnight call.",
  },
  // Day 20: from /birthday-alarm and /birthday-tracker, to the blog post.
  "reminder-message-post": {
    Icon: MessageSquare,
    href: DAY20_PATH,
    text: DAY20_LINK_TEXT,
    before: "To tell the others, copy a ",
    after: ", ready to text or email.",
  },
  // Day 21: from /ios, /family-birthday-calendar and /birthday-tracker.
  "anniversary-app": {
    Icon: Heart,
    href: DAY21_PATH,
    text: DAY21_LINK_TEXT,
    before: "For wedding dates there's our free ",
    after: ", with a reminder a week ahead and on the day.",
  },
  // Day 22: from /birthday-tracker-printable, to the merged blog post.
  "remember-post": {
    Icon: Timer,
    href: DAY22_PATH,
    text: DAY22_LINK_TEXT,
    before: "For the ones you still miss, see ",
    after: ": 7 methods, ranked.",
  },
} as const;

export function ToolLinkStrip({ tools }: { tools: ToolLinkId[] }) {
  return (
    <section className="border-y border-border-subtle bg-surface-sunken/60">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-5 py-6">
        {tools.map((id) => {
          const { Icon, href, text, before, after } = TOOL_LINKS[id];
          return (
            <p key={id} className="text-center text-sm leading-relaxed text-ink-secondary">
              <Icon size={15} aria-hidden="true" className="mr-1.5 inline-block align-[-2px] text-biro" />
              {before}
              <Link href={href} className="font-medium text-biro underline underline-offset-4">
                {text}
              </Link>
              {after}
            </p>
          );
        })}
      </div>
    </section>
  );
}
