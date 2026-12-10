/**
 * 30-day plan, Day 15: the new "how to add birthdays on iPhone calendar" post.
 *
 * Posts live in Mongo, so the build creates it (scripts/apply-plan-content.ts,
 * step plan-day15-iphone-calendar-post): published at
 * /blog/how-to-add-birthdays-to-iphone-calendar, or, if a post already sits at
 * that slug, brought in line with the plan. The URL and title tag are the
 * plan's, word for word; the H1 is the keyword ("on iPhone calendar", while
 * the title tag says "to iPhone Calendar"). Same shape as Day 9: the FAQ is a
 * normal section of the body (an H2 with H3 questions), which the post page
 * turns into FAQ schema. Written copy is 400 to 800 words (the plan's recipe;
 * table, FAQ and closing line excluded), no em dashes.
 *
 * Every iPhone step comes from Apple's own support pages (support.apple.com,
 * iPhone User Guide): "Edit contacts" and "Add or edit your contact info and
 * photo" (Contacts), "Set up multiple calendars" (the Calendars button and
 * Birthdays), "Change your Calendar settings" (Default Alert Times, then
 * Birthdays), "Create reminders", "Add details in Reminders" (Edit Details,
 * Repeat, Early Reminder) and "Use reminders in Calendar" (Scheduled
 * Reminders). Every claim about the app is one the /ios page already makes.
 * Every function here is pure and idempotent.
 */
import { IOS_PATH } from "../ios-page";
import type { NavigationConfig, NavLink } from "../types";
import type { Day9Next, Day9Post } from "./plan-day9";

export const DAY15_SLUG = "how-to-add-birthdays-to-iphone-calendar";
export const DAY15_PATH = `/blog/${DAY15_SLUG}`;

/** The plan's title tag (stored as the post's SEO title). 59 characters. */
export const DAY15_TITLE = "How to Add Birthdays to iPhone Calendar (and Get Reminders)";

/** The keyword-led H1 (the post's title). */
export const DAY15_H1 = "How to add birthdays on iPhone calendar";

/** Meta description (the post excerpt): 140 to 160 characters, contains the keyword. */
export const DAY15_EXCERPT =
  "How to add birthdays on iPhone calendar: save them in Contacts, turn on the Birthdays calendar, then set a reminder in Settings or the Reminders app.";

/** Same byline as the plan's other posts (Days 6 and 9). */
export const DAY15_AUTHOR = "Birthday Reminders Editorial Team";

/** Link text used when other pages point here, and the footer label. */
export const DAY15_LINK_TEXT = "how to add birthdays on iPhone calendar";
export const DAY15_LABEL = "How to add birthdays on iPhone calendar";

/** Four questions that use the keywords; the page emits FAQ schema for them. */
export const DAY15_FAQ = [
  {
    q: "How do I add birthdays on iPhone calendar?",
    a: "Open Contacts, tap the contact, tap Edit, enter the birthday and tap Done. Then open Calendar, tap the Calendars button and tap Birthdays.",
  },
  {
    q: "How do I turn on a birthday reminder in iPhone Calendar?",
    a: "Open Settings, tap Apps, tap Calendar, tap Default Alert Times, tap Birthdays and choose an option. If you want a reminder of your own, make one in the Reminders app.",
  },
  {
    q: "How do I set reminders for birthdays on iPhone?",
    a: "Open Reminders, tap New Reminder, enter the title, date and time, then tap Done. For a heads-up days ahead, add an Early Reminder under Edit Details.",
  },
  {
    q: "Is there a free iPhone birthday reminder app?",
    a: "Yes. Circle the date is free on the App Store, with no ads and no paid tier. It imports the birthdays saved in Contacts and sends reminders at the time you choose.",
  },
];

const row = (cells: string[]) => `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;

/** The full post body. Marker sentence below makes the migration idempotent. */
export const DAY15_BODY = [
  // Recipe item 3: the first two sentences answer the search.
  "<p>To add birthdays to your iPhone calendar, save each birthday on the person's contact card, then switch on the Birthdays calendar in the Calendar app. For a reminder, set the alert time for birthdays in Settings or make one of your own in the Reminders app.</p>",
  "<h2>What to set up on your iPhone</h2>",
  "<p>The first two rows get birthdays into Calendar. The other three are about reminders.</p>",
  "<table><thead><tr><th>Step</th><th>Where on iPhone</th><th>What you get</th></tr></thead><tbody>",
  row(["Save the birthday", "Contacts app: tap the contact, then Edit", "The date sits on the contact card"]),
  row(["Show it in Calendar", "Calendar app: Calendars button, then Birthdays", "Birthdays from Contacts appear with your events"]),
  row(["Set the alert time", "Settings: Apps, Calendar, Default Alert Times, Birthdays", "Alerts for birthdays, timed by the option you pick"]),
  row(["Add your own reminder", "Reminders app: New Reminder", "A reminder at the date and time you set, with an optional Early Reminder"]),
  row(["Hand it to an app", "Circle the date, free on the App Store", "Reminders days ahead, a home screen widget and import from Contacts"]),
  "</tbody></table>",
  "<h2>Add a birthday to a contact on iPhone</h2>",
  "<p>Open the Contacts app and tap the contact. Tap Edit, add the birthday with the rest of their details, then tap Done. For your own birthday, tap My Card at the top, then tap Edit. No birthday on the card means nothing in Calendar, so fill it in for anyone you don't want to miss.</p>",
  "<h2>Show birthdays in your iPhone calendar</h2>",
  "<ol><li>Open the Calendar app.</li><li>Tap the Calendars button.</li><li>Tap Birthdays to include birthdays from Contacts with your events.</li></ol>",
  '<p>Birthdays from Contacts now sit in Calendar with your other events. Want one that reminds you days ahead as well? Try our <a href="/birthday-calendar">online birthday calendar</a>.</p>',
  "<h2>Turn on a birthday reminder in iPhone Calendar</h2>",
  "<ol><li>Open Settings, tap Apps, then tap Calendar.</li><li>Tap Default Alert Times.</li><li>Tap Birthdays, then choose an option.</li></ol>",
  "<p>Pick the timing you want. A birthday that needs more lead time, such as a gift you have to mail, gets a reminder of its own (next section).</p>",
  "<h2>How to set reminders for birthdays on iPhone</h2>",
  "<p>Open the Reminders app, tap New Reminder, and enter a title, date and time. Tap Done. Want it to come back? Tap the reminder, tap Edit Details, turn on Date or Time, tap Repeat and choose the frequency. Want advance notice? Tap Edit Details, tap Early Reminder and choose a time such as 2 days before.</p>",
  "<p>A reminder with a due date shows in Calendar as an all-day event. To see your scheduled reminders there, tap the Calendars button and select Scheduled Reminders.</p>",
  "<h2>An iPhone birthday reminder app that does the setup for you</h2>",
  '<p>The built-in route is free. If you want reminders days ahead for everyone without setting each one up, use an app. Ours is Circle the date, a free <a href="/ios">birthday app for iPhone</a>. It imports every contact with a birthday saved and shows a preview first, with duplicates flagged. Reminders arrive as push notifications at the time you choose: the day itself, 1 day, 3 days, 1 week or 2 weeks before, or a custom number of days. New accounts start with the day itself and a week before, at 9:00 AM your time. When iPhone asks about notifications, say yes, or the pushes can\'t reach you.</p>',
  '<p>A home screen widget lists your next birthdays, and there are no ads or paid tier. Want the dates in Apple Calendar as well? Open Settings in the app, go to Calendar sync and copy the subscribe link. You can also <a href="/signup">start free on the web</a>, or read about the <a href="/free">free birthday reminder app</a>.</p>',
  "<h2>Two quick examples</h2>",
  "<p>Say your sister's birthday is March 14. Add it in Contacts, turn on Birthdays in Calendar, and March 14 shows her birthday. Want to hear about it sooner? Make a reminder dated March 14 in Reminders and set Early Reminder to 2 days before. Your nudge comes on March 12.</p>",
  "<p>Circle the date does the same job on its own. With the default settings, that birthday gets a push on March 7 at 9:00 AM and another on March 14. There's no reminder to build, since the defaults apply to everyone you add.</p>",
  "<h2>Birthdays on February 29</h2>",
  "<p>In years with no leap day, Circle the date falls back to February 28 for a February 29 birthday. You can switch that person to March 1, or to leap years only.</p>",
  "<h2>How to add birthdays on iPhone calendar FAQ</h2>",
  ...DAY15_FAQ.map((item) => `<h3>${item.q}</h3><p>${item.a}</p>`),
  '<p>Prefer not to set up each alert by hand? <a href="/signup">Set up free birthday reminders</a> and choose your lead times once.</p>',
].join("");

const MARKER = "save each birthday on the person's contact card";

/**
 * The post as the plan wants it. Pass the post already at the slug (or null to
 * create one); `now` becomes `publishedAt` when the post has none, or when it
 * was scheduled for later. An existing byline or template is kept.
 */
export function buildDay15Post(existing: Day9Post | null, now: Date): { next: Day9Next; changes: string[] } {
  const changes: string[] = [];
  const base = existing ?? {};
  if (!existing) changes.push(`New post at ${DAY15_PATH}`);

  const next: Day9Next = {
    title: base.title ?? "",
    slug: DAY15_SLUG,
    metaTitle: base.metaTitle ?? "",
    excerpt: base.excerpt ?? "",
    body: base.body ?? "",
    status: "published",
    author: base.author ?? "",
    template: base.template || "how-to",
    publishedAt: base.publishedAt ? new Date(base.publishedAt) : now,
  };

  if (next.title !== DAY15_H1) {
    next.title = DAY15_H1;
    changes.push(`H1: "${DAY15_H1}"`);
  }
  if (next.metaTitle !== DAY15_TITLE) {
    next.metaTitle = DAY15_TITLE;
    changes.push(`Title tag: "${DAY15_TITLE}"`);
  }
  if (next.excerpt !== DAY15_EXCERPT) {
    next.excerpt = DAY15_EXCERPT;
    changes.push("Meta description (excerpt)");
  }
  if (!next.body.includes(MARKER)) {
    next.body = DAY15_BODY;
    changes.push("Body: answer, table, Contacts, Calendar, alert times, Reminders, app, examples, FAQ");
  }
  if (!next.author.trim()) {
    next.author = DAY15_AUTHOR;
    if (existing) changes.push(`Author: ${DAY15_AUTHOR}`);
  }
  if (existing && existing.status !== "published") changes.push("Published");
  if (existing && (!existing.publishedAt || next.publishedAt.getTime() > now.getTime())) {
    next.publishedAt = now;
    changes.push("Publish date: now");
  }
  return { next, changes };
}

export const DAY15_FOOTER_LINK: NavLink = {
  id: "f-iphone-calendar-post",
  label: DAY15_LABEL,
  href: DAY15_PATH,
  order: 0,
  visible: true,
  external: false,
};

/**
 * Add the post to a saved footer's "Explore" group, right after the Day 14 iPhone
 * app page (or the earlier plan pages, the countdown app, or at the end). A saved
 * navigation with no Explore group, or one already linking the post, is left alone.
 */
export function addIphoneCalendarPostToFooter(nav: Partial<NavigationConfig>): {
  next: Partial<NavigationConfig>;
  changes: string[];
} {
  const groups = nav.footer?.groups;
  if (!Array.isArray(groups)) return { next: nav, changes: [] };
  const index = groups.findIndex(
    (g) => g.id === "footer-explore" || g.title?.trim().toLowerCase() === "explore",
  );
  if (index < 0) return { next: nav, changes: [] };
  const group = groups[index];
  if (group.links.some((l) => l.href === DAY15_PATH)) return { next: nav, changes: [] };

  const sorted = [...group.links].sort((a, b) => a.order - b.order);
  let after = sorted.findIndex((l) => l.href === IOS_PATH);
  if (after < 0) after = sorted.findIndex((l) => l.href === "/birthday-countdown-app");
  sorted.splice(after >= 0 ? after + 1 : sorted.length, 0, DAY15_FOOTER_LINK);
  const links = sorted.map((link, order) => ({ ...link, order }));

  const nextGroups = groups.map((g, i) => (i === index ? { ...g, links } : g));
  return {
    next: { ...nav, footer: { ...nav.footer!, groups: nextGroups } },
    changes: [`Footer "Explore": added "${DAY15_LABEL}" -> ${DAY15_PATH}`],
  };
}
