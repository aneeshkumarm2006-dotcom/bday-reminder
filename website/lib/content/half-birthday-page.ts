/**
 * 30-day plan, Day 8: the free half birthday calculator at
 * /half-birthday-calculator.
 *
 * A tool page like Day 7's /birthday-countdown: the calculator sits at the top
 * and the copy under it is short (300 to 400 words, FAQ and table excluded, no
 * em dashes). The URL, title tag and H1 are the plan's, word for word. The copy
 * lives here, apart from the route, so the tests can count it and check it for
 * dashes.
 */
import { partsText, type CopySection } from "./birthday-countdown-page";

export const HALF_SLUG = "half-birthday-calculator";
export const HALF_PATH = `/${HALF_SLUG}`;

export const HALF_TITLE = "Half Birthday Calculator: When Is My Half Birthday?";
export const HALF_DESCRIPTION =
  "When is my half birthday? It's 6 months after your birthday. Enter yours to find the date and how many days are left. Free, no sign-up needed.";
export const HALF_KEYWORDS = [
  "half birthday calculator",
  "half birthday cal",
  "when is my half birthday",
  "what is my half birthday",
];

/** The keyword, as the H1, the footer label and the link text into this page. */
export const HALF_H1 = "Half birthday calculator";
export const HALF_LABEL = "Half birthday calculator";
export const HALF_LINK_TEXT = "half birthday calculator";

/** The two sentences above the calculator that answer the search. */
export const HALF_LEAD = [
  "Your half birthday is exactly 6 months after your birthday.",
  "Enter your birthday below to find yours and see how many days are left.",
];

export const HALF_RESULT_CTA = "Get a reminder before this birthday";

export const HALF_TABLE = {
  heading: "Half birthday calendar: every month at a glance",
  intro:
    "Find the month you were born on the left. Your half birthday falls in the month on the right, on the same day number.",
  columns: ["Birthday month", "Half birthday month"],
};

export const HALF_SECTIONS: CopySection[] = [
  {
    heading: "When is my half birthday? How the calculator works",
    paragraphs: [
      [
        "Take your birthday and move it forward six months. The day number stays the same, so March 12 becomes September 12 and October 3 becomes April 3. The calculator does that for you, then finds the next time that date comes round and counts the days from today, using the date on your own device.",
      ],
      ["You don't need a birth year or an account, and nothing you enter is saved."],
      // Day 9: link to the post that explains the idea.
      [
        "New to the idea? Read ",
        { text: "what is a half birthday", href: "/blog/what-is-a-half-birthday" },
        " for 20 ways to celebrate.",
      ],
    ],
  },
  {
    heading: "Two worked examples",
    paragraphs: [
      [
        "Say you were born on May 20. Six months after May is November, so your half birthday is November 20. If today is August 1, that's 111 days away.",
      ],
      [
        "Born on December 25? Your half birthday is June 25, handy if a Christmas birthday tends to get lost in the holidays. On January 1, 2027, it's 175 days away.",
      ],
    ],
  },
  {
    heading: "What is my half birthday if that date doesn't exist?",
    paragraphs: [
      [
        "Months aren't all the same length, so a few birthdays have no exact match six months later. Our rule is simple: if your day number doesn't exist in the half birthday month, your half birthday is the last day of that month.",
      ],
      [
        "That means August 29, 30 and 31 all land on February 28, or February 29 in a leap year. March 31 becomes September 30, May 31 becomes November 30, October 31 becomes April 30 and December 31 becomes June 30.",
      ],
      [
        "A February 29 birthday always lands on August 29, which turns up every year. And if your half birthday is today, the calculator says so and tells you how long until the next one.",
      ],
    ],
  },
  {
    heading: "Remember the full birthdays too",
    paragraphs: [
      [
        "Our ",
        { text: "how many days until my birthday", href: "/birthday-countdown" },
        " countdown does the same for the real thing. To keep track of everyone's birthdays, the ",
        { text: "birthday countdown app", href: "/birthday-countdown-app" },
        " shows a running count for each person you save, and our ",
        { text: "free birthday reminder app", href: "/free" },
        " sends a reminder before every one, with no ads and no paid tier.",
      ],
    ],
  },
];

export const HALF_FAQ = {
  heading: "Half birthday FAQ",
  sub: "Quick answers about half birthdays and the calculator on this page.",
  items: [
    {
      id: "faq-when",
      q: "When is my half birthday?",
      a: "Your half birthday is six months after your birthday, on the same day number. If you were born on April 10, it's October 10. Pick your birthday in the calculator at the top of this page to see the date and the days left.",
    },
    {
      id: "faq-what",
      q: "What is my half birthday if I was born on August 31?",
      a: "February has no 31st, so your half birthday is the last day of February: February 28, or February 29 in a leap year. The same goes for August 29 and 30.",
    },
    {
      id: "faq-leap",
      q: "What is my half birthday if I was born on February 29?",
      a: "August 29. Unlike your birthday, it comes round every single year.",
    },
    {
      id: "faq-free",
      q: "Is the half birthday calculator free?",
      a: "Yes. The half birthday calculator on this page is free, needs no sign-up and doesn't store your date. If you'd like a reminder before your real birthday, a free account takes about a minute.",
    },
  ],
};

/**
 * The written copy the word limit applies to: the lead, the table intro and
 * the sections (headings included). The table and the FAQ are left out.
 */
export function halfBirthdayBodyText(): string {
  return [
    ...HALF_LEAD,
    HALF_TABLE.heading,
    HALF_TABLE.intro,
    ...HALF_SECTIONS.flatMap((section) => [section.heading, ...section.paragraphs.map(partsText)]),
  ].join("\n");
}
