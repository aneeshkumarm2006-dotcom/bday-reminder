/**
 * 30-day plan, Day 13: the new /android page.
 *
 * An app page, not a tool: the answer sits in the first two sentences, then
 * the Google Play badge and a button to /signup for anyone who'd rather start
 * on the web. Written copy is 300 to 400 words (table and FAQ excluded, no em
 * dashes). The URL and title tag are the plan's, word for word; the H1 is the
 * keyword. The copy lives here, apart from the route, so the tests can count it.
 *
 * Every claim below is something the Android app (Circle the date,
 * com.circlethedate.app) really does: free with no ads and no paid tier (its
 * Play listing), a resizable "Upcoming birthdays" home screen widget showing
 * the next 3 birthdays and events with days left, each row opening that
 * person (app.json + src/widget), birthdays imported from the phone's contacts
 * (only contacts with a birthday), from Google or from a CSV file
 * (src/app/import.tsx), push reminders at a chosen time and lead time, email as
 * an extra channel, and the same account on iPhone and the web.
 */
import { partsText, type CopySection } from "./birthday-countdown-page";

export const ANDROID_SLUG = "android";
export const ANDROID_PATH = `/${ANDROID_SLUG}`;

export const ANDROID_TITLE = "Birthday Reminder App for Android: Free, With Widget";
export const ANDROID_DESCRIPTION =
  "A free birthday reminder app for Android with a home screen widget, contact import and reminders at the time you pick. No ads and no paid tier, on Google Play.";
export const ANDROID_KEYWORDS = [
  "birthday reminder app for android",
  "best birthday reminder app for android",
  "birthday apps for android",
];

/** The keyword, as the H1 and the footer label. */
export const ANDROID_H1 = "Birthday reminder app for Android";
export const ANDROID_LABEL = "Birthday reminder app for Android";
/** Link text used on the related pages that point here. */
export const ANDROID_LINK_TEXT = "birthday reminder app for Android";

/** The two sentences under the H1 that answer the search. */
export const ANDROID_LEAD = [
  "Circle the date is a free birthday reminder app for Android with a home screen widget that counts down to the next birthdays.",
  "Install it from Google Play, import birthdays from your contacts, and get a reminder before each one. No ads and no paid tier.",
];

export const ANDROID_CTA = "Or start free on the web";
export const ANDROID_CTA_HREF = "/signup";

export const ANDROID_TABLE = {
  heading: "What the Android app does",
  intro: "The main features at a glance. All of them are free.",
  columns: ["Feature", "On Android"],
  rows: [
    ["Price", "Free, with no ads and no paid tier"],
    ["Home screen widget", "Your next 3 birthdays and events, with days left. Resizable."],
    ["Adding birthdays", "Import from your contacts, Google or a CSV file, or add them by hand"],
    ["Reminders", "Push notifications at the time you choose, days or weeks ahead"],
    ["Other channels", "Email and the in-app feed, on for everyone or one person"],
    ["Other devices", "The same account works on iPhone and on the web"],
  ],
};

export const ANDROID_SECTIONS: CopySection[] = [
  {
    heading: "Birthday widget for your home screen",
    paragraphs: [
      [
        "Long press an empty spot on your home screen, open Widgets, and add Upcoming birthdays. It shows the next three birthdays and events with a small ring for the date and how many days are left. Stretch it wider or taller if you like. Tap a name and the app opens on that person.",
      ],
    ],
  },
  {
    heading: "Import birthdays from your contacts",
    paragraphs: [
      [
        "Most Android phones already hold a few birthdays in Contacts. Allow access once and the app picks up every contact that has a birthday saved and skips the rest. You see a preview, with duplicates flagged, before anything is added. Google and a CSV file work too. Once the birthdays are in, you have a ",
        { text: "birthday tracker app", href: "/birthday-tracker" },
        " with everyone in one sorted list.",
      ],
    ],
  },
  {
    heading: "Reminders that arrive before the day",
    paragraphs: [
      [
        "A reminder on the morning of a birthday is often too late to post a card. Pick lead times like 3 days or a week, plus the day itself, and choose the hour they arrive. Your mum can get two weeks of notice while a coworker gets one ping on the day. The same app works as a ",
        { text: "birthday alarm app", href: "/birthday-alarm" },
        ": set it once per birthday and it goes off again every year.",
      ],
    ],
  },
  {
    heading: "Best birthday reminder app for Android?",
    paragraphs: [
      [
        "That depends on what you need, but check three things in any birthday app for Android: a widget, contact import, and reminders days ahead rather than only on the day. Plenty of free apps fill the screen with ads. This one has none, and everything in it is free. Our comparison of the ",
        { text: "best birthday reminder apps", href: "/blog/best-birthday-reminder-apps" },
        " covers the others too.",
      ],
    ],
  },
  {
    heading: "Birthday apps for Android that also work everywhere else",
    paragraphs: [
      [
        "Switching phones, or sharing birthdays with someone on an iPhone? Your account and birthdays carry over to iPhone and to the website. Read more about the ",
        { text: "free birthday reminder app", href: "/free" },
        " or the ",
        { text: "birthday countdown app", href: "/birthday-countdown-app" },
        ".",
      ],
    ],
  },
];

export const ANDROID_FAQ = {
  heading: "Birthday reminder app for Android FAQ",
  sub: "Short answers before you install.",
  items: [
    {
      id: "faq-free",
      q: "Is this birthday reminder app for Android free?",
      a: "Yes. Circle the date is free on Google Play, with no ads and no paid tier.",
    },
    {
      id: "faq-widget",
      q: "Does the birthday reminder app for Android have a widget?",
      a: "Yes. Add the Upcoming birthdays widget from your home screen's widget list. It shows your next three birthdays and events with the days left, and you can resize it.",
    },
    {
      id: "faq-contacts",
      q: "Can a birthday app for Android import birthdays from my contacts?",
      a: "This one can. Give it access to Contacts and it imports every contact with a birthday saved. You check a preview, with duplicates flagged, before anything is added.",
    },
    {
      id: "faq-best",
      q: "What is the best birthday reminder app for Android?",
      a: "Look for a home screen widget, contact import and reminders days ahead. Circle the date has all three and is free with no ads.",
    },
  ],
};

/**
 * The written copy the word limit applies to: the lead, the table heading and
 * intro, and the sections (headings included). The table and FAQ are left out.
 */
export function androidBodyText(): string {
  return [
    ...ANDROID_LEAD,
    ANDROID_TABLE.heading,
    ANDROID_TABLE.intro,
    ...ANDROID_SECTIONS.flatMap((section) => [section.heading, ...section.paragraphs.map(partsText)]),
  ].join("\n");
}
