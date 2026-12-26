/**
 * 30-day plan, Day 11: the free birthday calendar template at
 * /birthday-calendar-template.
 *
 * A tool page like Day 10: the calendar and its download buttons sit at the
 * top and the copy under it is short (300 to 400 words, FAQ and table
 * excluded, no em dashes). The URL and title tag are the plan's, word for
 * word; the H1 is the keyword. The copy lives here, apart from the route, so
 * the tests can count it.
 *
 * Formats are only the ones the page really gives you: print (and the
 * browser's own "Save as PDF"), a .doc file Word opens, and a CSV for Excel.
 */
import { partsText, type CopySection } from "./birthday-countdown-page";

export const CAL_SLUG = "birthday-calendar-template";
export const CAL_PATH = `/${CAL_SLUG}`;

export const CAL_TITLE = "Free Birthday Calendar Template: Printable by Month (2026)";
export const CAL_DESCRIPTION =
  "A free birthday calendar template with one month per page. Print it, save it as a PDF, or download it for Word or Excel. 2026 and 2027, no sign-up.";
export const CAL_KEYWORDS = [
  "birthday calendar template free",
  "printable birthday calendar template",
  "birthday calendar template for word",
  "excel birthday calendar template",
];

/** The keyword, as the H1 and the footer label. */
export const CAL_H1 = "Free birthday calendar template";
export const CAL_LABEL = "Birthday calendar template";
/** Link text used on the related pages that point here. */
export const CAL_LINK_TEXT = "free birthday calendar template";

/** The two sentences above the tool that answer the search. */
export const CAL_LEAD = [
  "This free birthday calendar template gives you a full month grid on every page, with the dates already filled in.",
  "Pick a year and a month below, then print it, save it as a PDF, or download it for Word or Excel.",
];

export const CAL_CTA = "Get a reminder before every birthday";

export const CAL_TABLE = {
  heading: "Birthday calendar template formats at a glance",
  intro: "Each format has the same layout: one month per page, a square for every day and a few lines for that month's birthdays.",
  columns: ["Format", "How to get it", "Best for"],
  rows: [
    ["Printable PDF", "Press Print, then choose Save as PDF", "The fridge, a classroom wall or an office board"],
    ["Word (.doc)", "Download for Word", "Typing names in, adding colors or photos"],
    ["Excel (.csv)", "Download for Excel", "Keeping the calendar in a shared spreadsheet"],
    ["Google Sheets", "Import the Excel file into Sheets", "A calendar several people update"],
  ],
};

export const CAL_SECTIONS: CopySection[] = [
  {
    heading: "Printable birthday calendar template by month",
    paragraphs: [
      [
        "Choose all twelve months for a wall calendar you flip each month, or a single month if you only need the next few weeks. Each page has the weekdays across the top, so you can start the week on Sunday or Monday. Write each name in the square for their day, then copy it onto the lines under the grid so the month's birthdays are easy to scan.",
      ],
    ],
  },
  {
    heading: "Birthday calendar template for Word",
    paragraphs: [
      [
        "The Word download is a .doc file with one month per page. Click into any square to type a name, change the font, or paste in a small photo. Save a copy each year and you only have to type the names once.",
      ],
    ],
  },
  {
    heading: "Excel birthday calendar template",
    paragraphs: [
      [
        "The Excel file is a plain CSV, so it opens in Excel, Google Sheets or Numbers with no add-ons. Each month is a block of cells: the dates sit in one row and the empty row under it is where names go. It works well for a team that keeps everything in a shared sheet.",
      ],
    ],
  },
  {
    heading: "Two quick examples",
    paragraphs: [
      [
        "Say your sister was born on March 14. Find the 14 on the March page and write her name in that square. A friend born on February 29 needs a decision, because 2026 and 2027 have no February 29. Most people write the name on February 28 or March 1.",
      ],
    ],
  },
  {
    heading: "Pair it with a reminder",
    paragraphs: [
      [
        "Paper only helps when you look at it. Our ",
        { text: "online birthday calendar", href: "/birthday-calendar" },
        " and ",
        { text: "free birthday reminder app", href: "/free" },
        " send an alert before each birthday. If you'd rather keep a single list than a grid, try the ",
        { text: "birthday list template", href: "/birthday-list-template" },
        ". For everything else you can try, see ",
        { text: "how to remember birthdays", href: "/blog/how-to-never-forget-a-birthday-again" },
        ".",
      ],
      [
        "Our ",
        { text: "birthday tracker app", href: "/birthday-tracker" },
        " pulls birthdays from your phone's contacts into one list. If you want relatives to add dates too, use a ",
        { text: "family birthday calendar", href: "/family-birthday-calendar" },
        ".",
      ],
    ],
  },
];

export const CAL_FAQ = {
  heading: "Birthday calendar template FAQ",
  sub: "Quick answers about the free calendars on this page.",
  items: [
    {
      id: "faq-free",
      q: "Is this birthday calendar template free?",
      a: "Yes. Every month and every format is free to print or download, and you don't need an account. Nothing you pick on this page is saved.",
    },
    {
      id: "faq-printable",
      q: "How do I print the printable birthday calendar template?",
      a: "Pick a year, a month or all twelve, and press Print. Choose your printer, or Save as PDF to keep a copy. Each month prints on its own page.",
    },
    {
      id: "faq-word",
      q: "Can I edit the birthday calendar template for Word?",
      a: "Yes. Download for Word gives you a .doc file that opens in Microsoft Word, where you can type names into the squares and change the fonts and colors.",
    },
    {
      id: "faq-excel",
      q: "Does the Excel birthday calendar template work in Google Sheets?",
      a: "Yes. The Excel download is a CSV file, so you can open it in Excel or import it into Google Sheets. Each month is a block of cells with the dates already in place.",
    },
  ],
};

/**
 * The written copy the word limit applies to: the lead, the table heading and
 * intro, and the sections (headings included). The table and FAQ are left out.
 */
export function calendarTemplateBodyText(): string {
  return [
    ...CAL_LEAD,
    CAL_TABLE.heading,
    CAL_TABLE.intro,
    ...CAL_SECTIONS.flatMap((section) => [section.heading, ...section.paragraphs.map(partsText)]),
  ].join("\n");
}
