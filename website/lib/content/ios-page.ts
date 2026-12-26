/**
 * 30-day plan, Day 14: the new /ios page.
 *
 * An app page, not a tool: the answer sits in the first two sentences, then
 * the App Store badge and a button to /signup for anyone who'd rather start
 * on the web. Written copy is 400 to 800 words (table and FAQ excluded, no em
 * dashes). The URL and title tag are the plan's, word for word; the H1 is the
 * keyword ("birthday app for iphone", while the title says "reminder app").
 * The copy lives here, apart from the route, so the tests can count it.
 *
 * Every claim below is something the iPhone app (Circle the date,
 * com.circlethedate.app) really does: free with no ads and no paid tier (the
 * store listing), an "Upcoming birthdays" WidgetKit widget in medium and large
 * showing the next 3 birthdays and events with days left, each row opening that
 * person (app/targets/widget), birthdays imported from Contacts (only contacts
 * with a birthday), Google or a CSV file with a preview that flags duplicates
 * (src/lib/contacts.ts, src/app/import.tsx), push reminders at a chosen time
 * and lead time (on the day, 1 day, 3 days, 1 week, 2 weeks or custom; default
 * 9:00 and on the day plus a week before), a Calendar tab and a calendar
 * subscribe link for Apple Calendar, Google Calendar and Outlook
 * (src/app/calendar-sync.tsx), a Feb 29 rule per person, a day-of greeting that
 * opens Messages, Sign in with Apple, an icon that circles today's date, and
 * the same account on Android and the web.
 */
import { partsText, type CopySection } from "./birthday-countdown-page";

export const IOS_SLUG = "ios";
export const IOS_PATH = `/${IOS_SLUG}`;

export const IOS_TITLE = "Birthday Reminder App for iPhone: Free, With Widget";
export const IOS_DESCRIPTION =
  "A free birthday app for iPhone with a home screen widget, contact import and reminders at the time you pick. No ads and no paid tier, on the App Store.";
export const IOS_KEYWORDS = [
  "birthday app for iphone",
  "birthday reminder iphone app",
  "birthday calendar app iphone",
];

/** The keyword, as the H1 and the footer label. */
export const IOS_H1 = "Birthday app for iPhone";
export const IOS_LABEL = "Birthday app for iPhone";
/** Link text used on the related pages that point here. */
export const IOS_LINK_TEXT = "birthday app for iPhone";

/** The two sentences under the H1 that answer the search. */
export const IOS_LEAD = [
  "Circle the date is a free birthday app for iPhone, with a home screen widget that counts down to your next birthdays.",
  "Get it on the App Store, import birthdays from your contacts, and hear about each one before the day. No ads, no paid tier.",
];

export const IOS_CTA = "Or start free on the web";
export const IOS_CTA_HREF = "/signup";

export const IOS_TABLE = {
  heading: "What the iPhone app does",
  intro: "The main features at a glance. All of them are free.",
  columns: ["Feature", "On iPhone"],
  rows: [
    ["Price", "Free, with no ads and no paid tier"],
    ["Home screen widget", "Your next 3 birthdays and events, with days left. Medium or large."],
    ["Adding birthdays", "Import from Contacts, Google or a CSV file, or add them by hand"],
    ["Reminders", "Push notifications at the time you choose, from the day itself to 2 weeks ahead or a custom number of days"],
    ["Calendar", "A month view in the app, plus a link that subscribes Apple Calendar"],
    ["Signing in", "Sign in with Apple, Google or email"],
    ["Other devices", "The same account works on Android and on the web"],
  ],
};

export const IOS_SECTIONS: CopySection[] = [
  {
    heading: "Birthday widget for your iPhone home screen",
    paragraphs: [
      [
        "Touch and hold an empty spot on your Home Screen, open the widget gallery and search for Circle the date. The Upcoming birthdays widget comes in medium and large. Either size lists your next three birthdays and events, each with a ringed date and the days left. The count goes down on its own, a tap on a name opens that person, and the colors follow light and dark mode.",
      ],
      [
        "The app icon changes too. When you leave the app it switches to one that circles today's date, so it stays right if you open the app most days.",
      ],
    ],
  },
  {
    heading: "Import birthdays from your iPhone contacts",
    paragraphs: [
      [
        "Chances are some birthdays are in Contacts already. Allow access once and the app picks up every contact with a birthday saved and skips the rest. Before anything is added you get a preview, with duplicates flagged. Google and a CSV file work too, and you can always type a name and date by hand.",
      ],
    ],
  },
  {
    heading: "A birthday reminder iPhone app that warns you early",
    paragraphs: [
      [
        "A reminder on the morning of a birthday is often too late to post a card. Pick lead times of the day itself, 1 day, 3 days, 1 week or 2 weeks, or type your own number of days, then choose the hour the notification arrives. New accounts start with the day itself and a week before, at 9:00 AM in your local time zone.",
      ],
      [
        "When iPhone asks about notifications, say yes, or the pushes can't reach you. Email and the in-app feed are extra channels, and you can change any of this for one person. If an alarm is what you want, the ",
        { text: "birthday alarm app", href: "/birthday-alarm" },
        " page shows how to set one that repeats every year.",
      ],
    ],
  },
  {
    heading: "Birthday calendar app for iPhone",
    paragraphs: [
      [
        "The first tab shows the month with a dot on every day that has a birthday. If you'd rather use the Calendar app you already have, open Settings, go to Calendar sync and copy the subscribe link. Apple Calendar, Google Calendar and Outlook all take it, and it updates as you add or change people.",
      ],
    ],
  },
  {
    heading: "Two quick examples",
    paragraphs: [
      [
        "Say your sister's birthday is March 14 and you kept the defaults. On March 7 at 9:00 AM your iPhone shows a reminder, which leaves a week to order a gift. On March 14 you get another, with a greeting ready to review and send in Messages.",
      ],
      [
        "A friend born on February 29 needs a rule. In years with no leap day, the app uses February 28 unless you switch that person to March 1 or to leap years only.",
      ],
    ],
  },
  {
    heading: "A birthday app for iPhone that works everywhere else",
    paragraphs: [
      [
        "Your birthdays and shared family lists carry over to Android and the website, so a family that mixes phones still sees the same dates. Read more about the ",
        { text: "free birthday reminder app", href: "/free" },
        ", the ",
        { text: "birthday countdown app", href: "/birthday-countdown-app" },
        ", or the ",
        { text: "birthday reminder app for Android", href: "/android" },
        ". Still comparing? Our list of the ",
        { text: "best birthday reminder apps", href: "/blog/best-birthday-reminder-apps" },
        " puts the free options in one table.",
      ],
    ],
  },
];

export const IOS_FAQ = {
  heading: "Birthday app for iPhone FAQ",
  sub: "Short answers before you install.",
  items: [
    {
      id: "faq-free",
      q: "Is this birthday app for iPhone free?",
      a: "Yes. Circle the date is free on the App Store, with no ads and no paid tier.",
    },
    {
      id: "faq-widget",
      q: "Does the birthday app for iPhone have a widget?",
      a: "Yes. Add the Upcoming birthdays widget from the widget gallery, in medium or large. It shows your next three birthdays and events with the days left, and a tap on a row opens that person.",
    },
    {
      id: "faq-reminder",
      q: "What should a birthday reminder iPhone app do?",
      a: "Look for a home screen widget, contact import and reminders days ahead. Circle the date has all three and is free with no ads.",
    },
    {
      id: "faq-calendar",
      q: "Is there a birthday calendar app for iPhone that syncs with Apple Calendar?",
      a: "Yes. The app has its own calendar tab. You can also turn on Calendar sync in Settings and add the subscribe link to Apple Calendar. Google Calendar and Outlook accept it too.",
    },
    {
      id: "faq-contacts",
      q: "Can I import birthdays from my iPhone contacts?",
      a: "Yes. Give the app access to Contacts and it imports every contact with a birthday saved. You check a preview, with duplicates flagged, before anything is added.",
    },
  ],
};

/**
 * The written copy the word limit applies to: the lead, the table heading and
 * intro, and the sections (headings included). The table and FAQ are left out.
 */
export function iosBodyText(): string {
  return [
    ...IOS_LEAD,
    IOS_TABLE.heading,
    IOS_TABLE.intro,
    ...IOS_SECTIONS.flatMap((section) => [section.heading, ...section.paragraphs.map(partsText)]),
  ].join("\n");
}
