/**
 * 30-day plan, Day 10: the free birthday list template at
 * /birthday-list-template.
 *
 * A tool page like Days 7 and 8: the template and its download buttons sit at
 * the top and the copy under it is short (300 to 400 words, FAQ and table
 * excluded, no em dashes). The URL, title tag and H1 are the plan's, word for
 * word. The copy lives here, apart from the route, so the tests can count it.
 *
 * Formats are only the ones the page really gives you: print (and the
 * browser's own "Save as PDF"), a .doc file Word opens, and a CSV for Excel.
 */
import { partsText, type CopySection } from "./birthday-countdown-page";

export const LIST_SLUG = "birthday-list-template";
export const LIST_PATH = `/${LIST_SLUG}`;

export const LIST_TITLE = "Free Birthday List Template: Printable PDF, Word & Excel";
export const LIST_DESCRIPTION =
  "A free birthday list template sorted by month. Print it, save it as a PDF, or download it for Word or Excel. Family and staff versions, no sign-up.";
export const LIST_KEYWORDS = [
  "birthday list template",
  "printable birthday list",
  "staff birthday list template",
  "employee birthday list template",
];

/** The keyword, as the H1 and the footer label. */
export const LIST_H1 = "Birthday list template";
export const LIST_LABEL = "Birthday list template";
/** Day 3: the link text from /family-birthday-calendar into this page. */
export const LIST_FAMILY_LINK_TEXT = "printable family birthday list";

/** The two sentences above the template that answer the search. */
export const LIST_LEAD = [
  "This free birthday list template gives you every month on one sheet, ready to print or fill in on your computer.",
  "Pick the family or staff version below, then print it, save it as a PDF, or download it for Word or Excel.",
];

export const LIST_CTA = "Get reminders for everyone on your list";

export const LIST_TABLE = {
  heading: "Birthday list template formats at a glance",
  intro:
    "Every version has the same layout: twelve months, each with blank lines for a name, a relationship or team, and the day.",
  columns: ["Format", "How to get it", "Best for"],
  rows: [
    ["Printable PDF", "Press Print, then choose Save as PDF", "The fridge, a notice board or your phone"],
    ["Word (.doc)", "Download for Word", "Adding notes, colors or a family photo"],
    ["Excel (.csv)", "Download for Excel", "Sorting a long staff list by month"],
    ["Google Sheets", "Import the Excel file into Sheets", "A list several people edit together"],
  ],
};

export const LIST_SECTIONS: CopySection[] = [
  {
    heading: "A printable birthday list for the family",
    paragraphs: [
      [
        "The family version has columns for name, relationship and day, with blank lines under each month. Print one copy for the kitchen and keep the PDF on your phone. Filling it in by month rather than by person means a quick look at this month's box shows whose birthday is next.",
      ],
      [
        "If you already keep dates on our ",
        { text: "family birthday calendar", href: "/family-birthday-calendar" },
        ", the list makes a handy paper backup for relatives who don't use apps.",
      ],
    ],
  },
  {
    heading: "Staff birthday list template for work",
    paragraphs: [
      [
        "The staff version swaps relationship for team, which suits an office manager planning cards and cake. Ask people before you add them, and only collect the day and month. Nobody needs a birth year to celebrate, and leaving it out makes the list kinder to share.",
      ],
    ],
  },
  {
    heading: "Employee birthday list template in Excel",
    paragraphs: [
      [
        "The Excel download is a plain CSV file, so it opens in Excel, Google Sheets or Numbers with no add-ons. Every row has a month column, so you can sort by month or filter to the next few weeks in one click. Add a column for the gift budget or who signs the card if your team wants one.",
      ],
    ],
  },
  {
    heading: "How to fill in the template",
    paragraphs: [
      [
        "Write each name under the right month and add the day. For a February 29 birthday, note which day you'll celebrate in other years, usually February 28 or March 1. Then put the list somewhere you'll actually see it.",
      ],
    ],
  },
  {
    heading: "Get a reminder instead of checking a list",
    paragraphs: [
      [
        "A paper list only works if you remember to look at it. Our ",
        { text: "free birthday reminder app", href: "/free" },
        " sends an alert before every birthday, and the ",
        { text: "how many days until my birthday", href: "/birthday-countdown" },
        " countdown shows the days left for any date. Want a backup for the list? Here's ",
        { text: "how to remember birthdays", href: "/blog/how-to-never-forget-a-birthday-again" },
        ", with 7 methods ranked.",
      ],
      [
        "If the birthdays are in your contacts, a ",
        { text: "birthday tracker app", href: "/birthday-tracker" },
        " imports them. To compare a few, see the ",
        { text: "best birthday reminder apps", href: "/blog/best-birthday-reminder-apps" },
        ".",
      ],
    ],
  },
];

export const LIST_FAQ = {
  heading: "Birthday list template FAQ",
  sub: "Quick answers about the free templates on this page.",
  items: [
    {
      id: "faq-free",
      q: "Is this birthday list template free?",
      a: "Yes. Every version is free to print or download, and you don't need an account. Nothing you choose on this page is saved.",
    },
    {
      id: "faq-printable",
      q: "How do I make a printable birthday list?",
      a: "Choose the family or staff version and press Print. Pick your printer, or choose Save as PDF to keep a copy. You get all twelve months with blank lines to write on.",
    },
    {
      id: "faq-staff",
      q: "Is there a staff birthday list template for work?",
      a: "Yes. Switch to the staff version and the relationship column becomes a team column. It works for offices, schools, clubs and volunteer groups.",
    },
    {
      id: "faq-employee",
      q: "Can I use the employee birthday list template in Excel?",
      a: "Yes. Download for Excel gives you a CSV file with Month, Day, Name and Team columns. It opens in Excel and Google Sheets, and you can sort it by month.",
    },
  ],
};

/**
 * The written copy the word limit applies to: the lead, the table heading and
 * intro, and the sections (headings included). The table and FAQ are left out.
 */
export function listTemplateBodyText(): string {
  return [
    ...LIST_LEAD,
    LIST_TABLE.heading,
    LIST_TABLE.intro,
    ...LIST_SECTIONS.flatMap((section) => [section.heading, ...section.paragraphs.map(partsText)]),
  ].join("\n");
}
