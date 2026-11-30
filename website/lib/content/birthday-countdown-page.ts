/**
 * 30-day plan, Day 7: the free countdown tool at /birthday-countdown.
 *
 * Unlike the keyword landing pages in `seo-pages/`, this one is a tool page:
 * the calculator sits at the top and the copy under it is short (the house rule
 * is 300 to 400 words, FAQ and table excluded, and no em dashes). The URL,
 * title tag and H1 are the plan's, word for word. The copy lives here, apart
 * from the route, so the tests can count it and check it for dashes.
 */

export const COUNTDOWN_SLUG = "birthday-countdown";
export const COUNTDOWN_PATH = `/${COUNTDOWN_SLUG}`;

/** The old long post this page replaces; it 301s here (next.config.ts). */
export const COUNTDOWN_OLD_BLOG_SLUG =
  "how-many-days-until-your-birthday-a-complete-birthday-countdown-guide";
export const COUNTDOWN_OLD_BLOG_PATH = `/blog/${COUNTDOWN_OLD_BLOG_SLUG}`;

export const COUNTDOWN_TITLE = "How Many Days Until My Birthday? Free Birthday Countdown Clock";
export const COUNTDOWN_DESCRIPTION =
  "How many days until my birthday? Pick your birthday to see the exact days left, with a live birthday countdown clock. Free, no sign-up needed.";
export const COUNTDOWN_KEYWORDS = [
  "how many days until my birthday",
  "birthday countdown clock",
  "birthday countdown days",
  "birthday countdown",
  "birthday countdown counter",
];

/** The keyword, as the H1 and as the link text into this page. */
export const COUNTDOWN_H1 = "How many days until my birthday?";
export const COUNTDOWN_LINK_TEXT = "how many days until my birthday";
export const COUNTDOWN_LABEL = "How many days until my birthday";

/** The two sentences above the calculator that answer the search. */
export const COUNTDOWN_LEAD = [
  "Enter your birthday below to see exactly how many days are left.",
  "The count starts from today in your own time zone and ticks down to midnight on the day.",
];

export const COUNTDOWN_RESULT_CTA = "Get a reminder before this birthday";

export const COUNTDOWN_TABLE = {
  heading: "Birthday countdown days by month",
  intro:
    "In a hurry? Each row counts the days from today to the 1st of that month. If your birthday is on the 14th, add 13.",
  columns: ["If your birthday is in", "Days until the 1st of that month"],
};

/** A run of text with optional inline links, so the route renders real <Link>s. */
export type CopyPart = string | { text: string; href: string };

export interface CopySection {
  heading: string;
  paragraphs: CopyPart[][];
}

export const COUNTDOWN_SECTIONS: CopySection[] = [
  {
    heading: "How the birthday countdown clock works",
    paragraphs: [
      [
        "Pick the month and day you were born. The calculator finds the next time that date comes round, and if it has already passed this year it looks at next year instead. Then it counts the whole days between today and your birthday, using the date on your own phone or computer.",
      ],
      [
        "The clock under the number goes further and shows the hours, minutes and seconds left until midnight, when your birthday begins. You don't need a birth year, an account or an email address, and nothing you type is saved.",
      ],
    ],
  },
  {
    heading: "Using the birthday countdown counter: two examples",
    paragraphs: [
      [
        "Say today is March 1 and your birthday is July 4. There are 30 days left in March, then 30 in April, 31 in May, 30 in June and 4 more in July. That makes 125 days.",
      ],
      [
        "Now say today is October 20 and your birthday is February 10. That date has gone for this year, so the counter moves to next February: 11 days left in October, then 30, 31 and 31, plus 10. That's 113 days.",
      ],
    ],
  },
  {
    heading: "Feb 29 birthdays and time zones",
    paragraphs: [
      [
        "Born on February 29? In a leap year the countdown runs to the 29th. In other years it counts to February 28, the day most leap year babies celebrate, and the result tells you when it has done that.",
      ],
      [
        "Time zones matter too. The count rolls over at your local midnight, not anyone else's. If you live in New York and your sister lives in London, her birthday usually starts five hours before midnight reaches you, so send your message early.",
      ],
    ],
  },
  {
    heading: "Count down to everyone's birthday",
    paragraphs: [
      [
        "Want the same number for friends and family? Our ",
        { text: "birthday countdown app", href: "/birthday-countdown-app" },
        " keeps a running count for every birthday you save and reminds you before each one, on the web, iPhone and Android. It's part of our ",
        { text: "free birthday reminder app", href: "/free" },
        ", with no ads and no paid tier.",
      ],
    ],
  },
];

export const COUNTDOWN_FAQ = {
  heading: "Birthday countdown FAQ",
  sub: "Quick answers about the countdown on this page.",
  items: [
    {
      id: "faq-days",
      q: "How many days until my birthday?",
      a: "Pick your birthday month and day in the calculator at the top of this page. It shows the exact number of days left, counted from today in your time zone, and tells you if your birthday is today.",
    },
    {
      id: "faq-free",
      q: "Is the birthday countdown free?",
      a: "Yes. The birthday countdown on this page is free, needs no sign-up and doesn't store your date. If you'd like a reminder before the day, a free account takes about a minute.",
    },
    {
      id: "faq-feb29",
      q: "Does the birthday countdown clock work for February 29 birthdays?",
      a: "Yes. In a leap year it counts down to February 29. In other years it counts to February 28 and says so under the result.",
    },
    {
      id: "faq-counter",
      q: "Can I keep a birthday countdown counter for friends and family?",
      a: "Yes. Save their birthdays in Birthday Reminders and each one gets its own countdown, with the nearest at the top and a reminder before every birthday. It's free on the web, iPhone and Android.",
    },
  ],
};

/** Plain text of a copy paragraph (links flattened to their text). */
export function partsText(parts: CopyPart[]): string {
  return parts.map((part) => (typeof part === "string" ? part : part.text)).join("");
}

/**
 * The written copy the word limit applies to: the lead, the table intro and
 * the sections (headings included). The table and the FAQ are left out.
 */
export function countdownBodyText(): string {
  return [
    ...COUNTDOWN_LEAD,
    COUNTDOWN_TABLE.heading,
    COUNTDOWN_TABLE.intro,
    ...COUNTDOWN_SECTIONS.flatMap((section) => [
      section.heading,
      ...section.paragraphs.map(partsText),
    ]),
  ].join("\n");
}
