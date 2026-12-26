/**
 * 30-day plan, Day 12: the new /birthday-email-reminders page.
 *
 * Not a tool page: no calculator, so the answer comes in the first two
 * sentences and a "Get a reminder" button goes straight to /signup. Written
 * copy is 400 to 800 words (FAQ and table excluded, no em dashes). The URL and
 * title tag are the plan's, word for word; the H1 is the keyword. The copy
 * lives here, apart from the route, so the tests can count it.
 *
 * Every claim below is something the app really does: email is off until you
 * turn it on in Settings, lead times are on the day, 1 day, 3 days, 1 week,
 * 2 weeks or any custom number of days (1 to 365), the default time is 9:00 in
 * your own timezone, and any of it can be overridden for one person.
 */
import { partsText, type CopySection } from "./birthday-countdown-page";

export const EMAIL_SLUG = "birthday-email-reminders";
export const EMAIL_PATH = `/${EMAIL_SLUG}`;

export const EMAIL_TITLE = "Birthday Email Reminders: Free Email Alerts Before Every Birthday";
export const EMAIL_DESCRIPTION =
  "Get birthday email reminders in your inbox days before each birthday. Choose how far ahead and what time, even per person. Free on web, iPhone and Android.";
export const EMAIL_KEYWORDS = [
  "birthday email reminders",
  "birthday reminder email",
  "birthday alerts",
];

/** The keyword, as the H1 and the footer label. */
export const EMAIL_H1 = "Birthday email reminders";
export const EMAIL_LABEL = "Birthday email reminders";
/** Link text used on the related pages that point here. */
export const EMAIL_LINK_TEXT = "birthday email reminders";

/** The two sentences under the H1 that answer the search. */
export const EMAIL_LEAD = [
  "Birthday email reminders are emails that reach your inbox before someone's birthday, early enough to send a card or pick up a gift.",
  "Birthday Reminders sends them for free. Add each birthday once, choose how many days ahead, and the email arrives at the hour you pick.",
];

export const EMAIL_CTA = "Get a reminder before every birthday";
export const EMAIL_CTA_HREF = "/signup";

export const EMAIL_TABLE = {
  heading: "Birthday email reminders at a glance",
  intro: "Every setting that shapes your birthday reminder email, and where each one starts.",
  columns: ["Setting", "What you can choose", "Starts as"],
  rows: [
    ["Email on or off", "Switch email on in Settings", "Off, with push and the in-app feed on"],
    ["How far ahead", "On the day, 1 day, 3 days, 1 week, 2 weeks, or any number from 1 to 365 days", "On the day and 1 week before"],
    ["Time of day", "Any time, in your own timezone", "9:00 AM"],
    ["For one person", "Different lead times, time or channels", "Follows your defaults"],
    ["Cost", "Free", "No monthly cap on email"],
  ],
};

export const EMAIL_SECTIONS: CopySection[] = [
  {
    heading: "How a birthday reminder email works",
    paragraphs: [
      [
        "You add a birthday once, in the app or on the website, and it comes back every year on its own. A few days ahead, an email shows up in your inbox. The subject line is just the name and the occasion, like \"Michael's birthday\", so you know whose it is before you open it.",
      ],
      [
        "The reminder goes to you, not to the person. What you do with it is your call: text them, order flowers, or go find a stamp. Need to pass it on? Copy a ",
        { text: "birthday reminder message", href: "/blog/birthday-reminder-message-ideas" },
        " and send it to the others.",
      ],
    ],
  },
  {
    heading: "Turn on birthday alerts by email",
    paragraphs: [
      [
        "Email is off when you sign up. Push notifications and the in-app feed start on instead. To add email, open Settings, find How to reach you, and switch it on. After that, each reminder also arrives as an email, next to whichever other channels you keep on.",
      ],
      [
        "Lead times live in Settings too, and you can pick more than one. Two work well for most people: a week ahead, so there's time to buy something, and the day itself, for the actual happy birthday.",
      ],
    ],
  },
  {
    heading: "Birthday alerts that land when you read your email",
    paragraphs: [
      [
        "Reminders arrive at 9:00 AM unless you change it. The hour follows your own timezone, so after a flight the 9:00 AM email is still at 9:00 AM where you are. Some people want it at 7:30 before work, others at lunch. Set whatever matches when you actually check your inbox. As with a ",
        { text: "birthday alarm app", href: "/birthday-alarm" },
        ", you add the date once and it comes back every year.",
      ],
    ],
  },
  {
    heading: "Two quick examples",
    paragraphs: [
      [
        "Say your mother's birthday is June 18 and you need time to ship a gift. Set lead times of 1 week and the day itself. On June 11 you get an email to order the gift. On June 18 you get another one to call her.",
      ],
      [
        "A coworker born on February 29 is trickier. In years with no leap day, the reminder lands on February 28 by default, so you still hear about it in time.",
      ],
    ],
  },
  {
    heading: "Different reminders for different people",
    paragraphs: [
      [
        "The defaults suit most people, but not all of them. Open someone's profile and change their reminders on their own: two weeks ahead for the boss you always send a card, same-day only for a casual friend. Those settings override yours for that one person, and everyone else keeps the defaults.",
      ],
    ],
  },
  {
    heading: "Use email with push and the in-app feed",
    paragraphs: [
      [
        "Email is one of several channels. The ",
        { text: "free birthday reminder app", href: "/free" },
        " also sends push notifications on iPhone and Android and keeps a feed inside the app, and you can turn on any mix of them, for everyone or for one person.",
      ],
    ],
  },
];

export const EMAIL_FAQ = {
  heading: "Birthday email reminders FAQ",
  sub: "Short answers about getting birthday alerts by email.",
  items: [
    {
      id: "faq-how",
      q: "How do I get birthday email reminders?",
      a: "Create a free account, add the birthdays you want to remember, then switch on email in Settings. Pick how many days before each birthday you want to hear about it.",
    },
    {
      id: "faq-free",
      q: "Are birthday email reminders free?",
      a: "Yes. The app and its email reminders are free, and no card is needed. Email has no monthly cap.",
    },
    {
      id: "faq-ahead",
      q: "Can a birthday reminder email arrive days before the birthday?",
      a: "Yes. Choose on the day, 1 day, 3 days, 1 week, 2 weeks, or a custom number of days up to 365. You can pick more than one, and set different ones for a single person.",
    },
    {
      id: "faq-alerts",
      q: "Can I get birthday alerts by push as well as email?",
      a: "Yes. Email works alongside push notifications on iPhone and Android and the in-app feed. Turn on any mix of channels, for everyone or for one person.",
    },
  ],
};

/**
 * The written copy the word limit applies to: the lead, the table heading and
 * intro, and the sections (headings included). The table and FAQ are left out.
 */
export function emailRemindersBodyText(): string {
  return [
    ...EMAIL_LEAD,
    EMAIL_TABLE.heading,
    EMAIL_TABLE.intro,
    ...EMAIL_SECTIONS.flatMap((section) => [section.heading, ...section.paragraphs.map(partsText)]),
  ].join("\n");
}
