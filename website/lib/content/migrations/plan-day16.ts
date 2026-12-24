/**
 * 30-day plan, Day 16: the new "birthday reminder in Google Calendar" post.
 * Same shape as Day 15 (see plan-day15.ts): the build creates the post, the FAQ
 * is an H2 with H3 questions that becomes FAQ schema, and the copy is already
 * humanized. Every Google step comes from support.google.com (Calendar Help
 * 13748346, 37242, 37115, 37064, 72143 and Contacts Help 12732221), linked at
 * the foot of the post. Every function here is pure and idempotent.
 */
import { ANDROID_PATH } from "../android-page";
import type { NavigationConfig, NavLink } from "../types";
import { DAY15_PATH } from "./plan-day15";
import type { Day9Next, Day9Post } from "./plan-day9";

export const DAY16_SLUG = "google-calendar-birthday-reminders";
export const DAY16_PATH = `/blog/${DAY16_SLUG}`;

/** The plan's title tag (stored as the post's SEO title). 55 characters. */
export const DAY16_TITLE = "How to Set Birthday Reminders in Google Calendar (2026)";

/** The keyword-led H1 (the post's title). */
export const DAY16_H1 = "How to set a birthday reminder in Google Calendar";

/** Meta description (the post excerpt): 140 to 160 characters, contains the keyword. */
export const DAY16_EXCERPT =
  "Set a birthday reminder in Google Calendar: add a Birthday event on your phone, or save the date in Google Contacts and add your own alerts on a computer.";

export const DAY16_AUTHOR = "Birthday Reminders Editorial Team";

/** Link text used when other pages point here, and the footer label. */
export const DAY16_LINK_TEXT = "birthday reminder in Google Calendar";
export const DAY16_LABEL = "Birthday reminder in Google Calendar";

export const DAY16_FAQ = [
  {
    q: "How do I set a birthday reminder in Google Calendar?",
    a: "In the phone app, tap Create, then Event, and select Birthday. Enter the name and date, then tap Save. You get reminders one week before and on the day.",
  },
  {
    q: "Can I use Google Calendar for birthday reminder alerts?",
    a: "Yes. The Birthday event in the phone app comes with reminders. On a computer, make a yearly event and add a notification to it.",
  },
  {
    q: "Do birthdays from Google Contacts show in Google Calendar?",
    a: "Yes. Add a person to Google Contacts with their birthday and the date syncs to your calendar.",
  },
  {
    q: "Why is my birthday reminder in Google Calendar not showing?",
    a: "Check that Birthdays is ticked in your calendar list, that the event has a notification, and that your device allows notifications from Calendar.",
  },
];

const row = (cells: string[]) => `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
const help = (path: string, text: string) => `<a href="https://support.google.com/${path}">${text}</a>`;

/** The full post body. Marker sentence below makes the migration idempotent. */
export const DAY16_BODY = [
  "<p>To set a birthday reminder in Google Calendar, add a Birthday event in the phone app. It comes with alerts one week before and on the day. You can also save the date in Google Contacts, and Calendar will show it for you.</p>",
  "<h2>Your options at a glance</h2>",
  "<table><thead><tr><th>Method</th><th>Where</th><th>What you get</th></tr></thead><tbody>",
  row(["Birthday event", "Calendar app on Android, iPhone or iPad", "Reminders one week before and on the day, which you can change"]),
  row(["Contact birthday", "Google Contacts", "The birthday shows up in your calendar"]),
  row(["Yearly all-day event", "Calendar on a computer", "A repeating date with the notifications you add"]),
  row(["Circle the date", "Android, iPhone and web", "Lead times you pick once for everyone"]),
  "</tbody></table>",
  "<h2>Add a birthday reminder in Google Calendar on your phone</h2>",
  "<p>The steps are the same on Android, iPhone and iPad.</p>",
  "<ol><li>Open the Google Calendar app.</li><li>Tap Create, then Event.</li><li>Select Birthday.</li><li>Enter the person's name and birth date.</li><li>Keep the two default reminders, or remove them and add your own.</li><li>Tap Save.</li></ol>",
  "<h2>Bring in birthdays from Google Contacts</h2>",
  "<p>Google Calendar picks up birthdays saved on your contacts. On a computer, sign in to Google Contacts, open the person, edit the contact, add the birthday and click Save.</p>",
  "<p>The two stay linked. Change a linked birthday in Calendar and it changes in Contacts too. Delete it in Calendar, though, and the contact keeps the date.</p>",
  "<h2>Using Google Calendar for birthday reminder alerts on a computer</h2>",
  "<p>Google's birthday help page doesn't give computer steps for creating a Birthday event, so use a normal event that repeats.</p>",
  "<ol><li>Click Create, then Event.</li><li>Type a title such as \"Dad's birthday\" and set the date.</li><li>Check the All day box.</li><li>Click the arrow next to \"Does not repeat\" and choose to repeat it every year.</li><li>Click Save.</li></ol>",
  "<p>Then open the event, click Edit event and find Notifications. Add the alert you want there and save again. A second, earlier alert is handy if you need time to buy a gift.</p>",
  "<h2>Two examples</h2>",
  "<p>Your sister was born on March 14. On your phone, create a Birthday event with her name and that date, and leave the defaults alone. You'll hear about it on March 7 and again on March 14.</p>",
  "<p>Your dad's birthday is June 2 and you mostly work on a laptop. Make an all-day event on June 2, set it to repeat yearly and add a notification 3 days before. The alert arrives on May 30, so there's still time to post a card.</p>",
  "<h2>Edge cases to check</h2>",
  "<h3>February 29 birthdays</h3>",
  "<p>The help pages we used don't say where a yearly February 29 event lands in other years. To be safe, date the reminder February 28 or March 1.</p>",
  "<h3>Time zones</h3>",
  "<p>Calendar shows events in your local time zone. If alerts turn up at odd hours after a move or a trip, go to Settings, then Time zone, and check your primary time zone.</p>",
  "<h3>No alert arrived</h3>",
  "<p>On Android, open the phone's Settings, then Notifications, then App notifications, and make sure Calendar is on. On a computer, allow calendar.google.com to send notifications, turn on desktop notifications and keep Calendar open in the browser.</p>",
  "<h3>A birthday is missing</h3>",
  "<p>Make sure the Birthdays box under My calendars is ticked, and that Sync from Contacts is on in the Birthdays settings. Careful with that second switch: turning it off deletes the synced events, along with any changes you made to them.</p>",
  "<h2>If you have a long list of birthdays</h2>",
  `<p>Calendar is fine for a handful of people. Past that, setting alerts one by one gets old. Our app, Circle the date, imports from your contacts, Google or a CSV file and applies the same lead times to everyone. It's free, with no ads. Get the <a href="${ANDROID_PATH}">birthday reminder app for Android</a>, or try the <a href="/birthday-calendar">online birthday calendar</a>, which you can subscribe to from Google Calendar. On an iPhone, we also cover <a href="${DAY15_PATH}">how to add birthdays on iPhone calendar</a>.</p>`,
  "<h2>Birthday reminder in Google Calendar FAQ</h2>",
  ...DAY16_FAQ.map((item) => `<h3>${item.q}</h3><p>${item.a}</p>`),
  '<p>Would you rather choose your timing once? <a href="/signup">Set up free birthday reminders</a>.</p>',
  `<p>Steps checked against Google's help pages: ${help("calendar/answer/13748346", "manage birthdays")}, ${help("contacts/answer/12732221", "dates in Google Contacts")}, ${help("calendar/answer/72143", "create an event")}, ${help("calendar/answer/37115", "repeating events")}, ${help("calendar/answer/37242", "notifications")} and ${help("calendar/answer/37064", "time zones")}.</p>`,
].join("");

const MARKER = "add a Birthday event in the phone app";

/** The post as the plan wants it (see buildDay15Post). */
export function buildDay16Post(existing: Day9Post | null, now: Date): { next: Day9Next; changes: string[] } {
  const base = existing ?? {};
  const next: Day9Next = {
    title: DAY16_H1,
    slug: DAY16_SLUG,
    metaTitle: DAY16_TITLE,
    excerpt: DAY16_EXCERPT,
    body: base.body?.includes(MARKER) ? base.body : DAY16_BODY,
    status: "published",
    author: base.author?.trim() ? base.author : DAY16_AUTHOR,
    template: base.template || "how-to",
    publishedAt: base.publishedAt && new Date(base.publishedAt) <= now ? new Date(base.publishedAt) : now,
  };
  const changed =
    !existing ||
    (["title", "metaTitle", "excerpt", "body", "status", "author"] as const).some((k) => existing[k] !== next[k]);
  return { next, changes: changed ? [existing ? `Update ${DAY16_PATH}` : `New post at ${DAY16_PATH}`] : [] };
}

export const DAY16_FOOTER_LINK: NavLink = {
  id: "f-google-calendar-post",
  label: DAY16_LABEL,
  href: DAY16_PATH,
  order: 0,
  visible: true,
  external: false,
};

/** Add the post to a saved footer's "Explore" group, after the Day 15 post. */
export function addGoogleCalendarPostToFooter(nav: Partial<NavigationConfig>): {
  next: Partial<NavigationConfig>;
  changes: string[];
} {
  const groups = nav.footer?.groups;
  if (!Array.isArray(groups)) return { next: nav, changes: [] };
  const index = groups.findIndex((g) => g.id === "footer-explore" || g.title?.trim().toLowerCase() === "explore");
  if (index < 0 || groups[index].links.some((l) => l.href === DAY16_PATH)) return { next: nav, changes: [] };

  const sorted = [...groups[index].links].sort((a, b) => a.order - b.order);
  const after = sorted.findIndex((l) => l.href === DAY15_PATH);
  sorted.splice(after >= 0 ? after + 1 : sorted.length, 0, DAY16_FOOTER_LINK);
  const links = sorted.map((link, order) => ({ ...link, order }));

  const nextGroups = groups.map((g, i) => (i === index ? { ...g, links } : g));
  return {
    next: { ...nav, footer: { ...nav.footer!, groups: nextGroups } },
    changes: [`Footer "Explore": added "${DAY16_LABEL}" -> ${DAY16_PATH}`],
  };
}
