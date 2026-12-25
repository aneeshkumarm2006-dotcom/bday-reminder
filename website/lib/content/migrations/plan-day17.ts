/**
 * 30-day plan, Day 17: the new "birthday reminder in Facebook" post. Same shape
 * as Day 16 (see plan-day16.ts): the build creates the post, the FAQ is an H2
 * with H3 questions that becomes FAQ schema, and the copy is already humanized.
 * Every Facebook step comes from Meta's Help Center (563229410363824,
 * 103859036372845 and 390022341057202), linked at the foot of the post. Meta
 * names no birthday notification switch, so the copy doesn't either. Every
 * function here is pure and idempotent.
 */
import type { NavigationConfig, NavLink } from "../types";
import { DAY16_PATH } from "./plan-day16";
import type { Day9Next, Day9Post } from "./plan-day9";

export const DAY17_SLUG = "facebook-birthday-reminders";
export const DAY17_PATH = `/blog/${DAY17_SLUG}`;

/** The plan's title tag (stored as the post's SEO title). 55 characters. */
export const DAY17_TITLE = "Facebook Birthday Reminders: How to Turn Them On (2026)";

/** The keyword-led H1 (the post's title). */
export const DAY17_H1 = "How to get a birthday reminder in Facebook";

/** Meta description (the post excerpt): 140 to 160 characters, contains the keyword. */
export const DAY17_EXCERPT =
  "Get a birthday reminder in Facebook: see whose birthday is coming up, choose your notifications and know what to do when a friend's date is hidden.";

export const DAY17_AUTHOR = "Birthday Reminders Editorial Team";

/** Link text used when other pages point here, and the footer label. */
export const DAY17_LINK_TEXT = "birthday reminder in Facebook";
export const DAY17_LABEL = "Birthday reminder in Facebook";

export const DAY17_FAQ = [
  {
    q: "How do I turn on a birthday reminder in Facebook?",
    a: "Open Settings and privacy, then Settings, then Notifications, and choose what you're notified about. In your phone's settings, allow notifications from Facebook too.",
  },
  {
    q: "Where is the birthday list on Facebook?",
    a: "On a computer, select Friends from your Feed, then click Birthdays. In the iPhone or Android app, tap Menu, then Birthdays.",
  },
  {
    q: "Why didn't I get a birthday reminder Facebook should have sent?",
    a: "Your friend may not share the day and month with you, or notifications may be off in Facebook or on your phone.",
  },
  {
    q: "Can I hide my own birthday on Facebook?",
    a: "Yes. Change the audience next to your birthday in your profile's personal details. If you don't share the day and month, friends won't get a notification about it.",
  },
];

const row = (cells: string[]) => `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
const help = (id: string, text: string) => `<a href="https://www.facebook.com/help/${id}">${text}</a>`;

/** The full post body. Marker sentence below makes the migration idempotent. */
export const DAY17_BODY = [
  "<p>To get a birthday reminder in Facebook, allow notifications from the app and check what you've chosen to be notified about. To see who's coming up, open Birthdays under Friends on a computer, or from the menu in the phone app.</p>",
  "<h2>Where to go, at a glance</h2>",
  "<table><thead><tr><th>What you want</th><th>On a computer</th><th>In the iPhone or Android app</th></tr></thead><tbody>",
  row(["See birthdays", "Feed, Friends, Birthdays", "Menu, Birthdays"]),
  row(["Choose notifications", "Profile picture, Settings and privacy, Settings, Notifications", "Menu, Settings &amp; privacy, Settings, Notifications"]),
  row(["Alerts on screen", "Allow them in your browser", "Allow them in your phone's settings"]),
  "</tbody></table>",
  "<h2>Birthday reminder Facebook settings: how to turn them on</h2>",
  "<p>You only need to do this once. In the iPhone or Android app:</p>",
  "<ol><li>Tap Menu.</li><li>Scroll down and tap Settings &amp; privacy, then Settings.</li><li>Under Preferences, tap Notifications.</li><li>Choose how you get notifications and what you're notified about. Look for anything to do with birthdays.</li></ol>",
  "<p>Then check the phone itself, because Facebook can't show an alert your phone blocks.</p>",
  "<ul><li>iPhone or iPad: open Settings, tap Notifications, tap Facebook and turn on Allow notifications.</li><li>Android: open your device settings, tap Apps and notifications, tap Facebook, then Notifications, and turn them on.</li></ul>",
  "<p>The exact Android wording can differ from one phone to another.</p>",
  "<p>On a computer, click your profile picture in the top right, choose Settings and privacy, then Settings, and click Notifications.</p>",
  "<p>Meta's help pages that we checked don't name a separate birthday switch, and they don't say what time a birthday notification arrives. If timing matters, don't leave it all to Facebook.</p>",
  "<h2>Where is the birthday list Facebook keeps?</h2>",
  "<p>On a computer, start at your Feed, select Friends in the left menu and click Birthdays. In the iPhone or Android app, open Menu and tap Birthdays.</p>",
  "<p>The page shows today's birthdays, recent birthdays and upcoming ones. That makes it useful even with notifications off: a quick look once a week tells you who's next, and the recent list shows anyone you missed.</p>",
  "<h2>Two examples</h2>",
  "<p>Your friend's birthday is March 14 and you want to buy a gift. Open Birthdays at the start of March and check the upcoming list. Once you have the date, save it somewhere that can warn you a week early, so you have time to order something.</p>",
  "<p>Your cousin hides the day and month of their birthday. Facebook won't send you a notification about it. Ask them for the date, then add it to your own calendar or reminder app.</p>",
  "<h2>Edge cases to check</h2>",
  "<h3>A friend hides their birthday</h3>",
  "<p>People choose who can see the day and month of their birthday, and separately who can see the year. If the day and month aren't shared with you, you won't get a notification.</p>",
  "<h3>February 29 birthdays</h3>",
  "<p>The help pages don't say what Facebook does in years without a February 29. To be safe, set your own backup reminder for February 28 or March 1.</p>",
  "<h3>No notification arrived</h3>",
  "<p>Check both places: Facebook's notification settings and your phone's permission for Facebook. Then open Birthdays and see whether the person is listed.</p>",
  "<h2>If you don't want to depend on Facebook</h2>",
  "<p>Facebook only knows the birthdays people choose to share with you, and relatives without an account aren't there at all. With our app, Circle the date, you can add anyone, import from your contacts, Google or a CSV file, and pick how far ahead you're told. It's free, with no ads.</p>",
  `<p>Start with the <a href="/free">free birthday reminder app</a>. If you live in Google Calendar instead, here is how to set a <a href="${DAY16_PATH}">birthday reminder in Google Calendar</a>.</p>`,
  "<h2>Birthday reminder in Facebook FAQ</h2>",
  ...DAY17_FAQ.map((item) => `<h3>${item.q}</h3><p>${item.a}</p>`),
  '<p>Want to pick your own timing? <a href="/signup">Set up free birthday reminders</a>.</p>',
  `<p>Steps checked against Meta's Help Center: ${help("563229410363824", "finding birthdays on Facebook")}, ${help("103859036372845", "mobile push notifications")} and ${help("390022341057202", "notification settings")}.</p>`,
].join("");

const MARKER = "allow notifications from the app and check what you've chosen";

/** The post as the plan wants it (see buildDay15Post). */
export function buildDay17Post(existing: Day9Post | null, now: Date): { next: Day9Next; changes: string[] } {
  const base = existing ?? {};
  const next: Day9Next = {
    title: DAY17_H1,
    slug: DAY17_SLUG,
    metaTitle: DAY17_TITLE,
    excerpt: DAY17_EXCERPT,
    body: base.body?.includes(MARKER) ? base.body : DAY17_BODY,
    status: "published",
    author: base.author?.trim() ? base.author : DAY17_AUTHOR,
    template: base.template || "how-to",
    publishedAt: base.publishedAt && new Date(base.publishedAt) <= now ? new Date(base.publishedAt) : now,
  };
  const changed =
    !existing ||
    (["title", "metaTitle", "excerpt", "body", "status", "author"] as const).some((k) => existing[k] !== next[k]);
  return { next, changes: changed ? [existing ? `Update ${DAY17_PATH}` : `New post at ${DAY17_PATH}`] : [] };
}

export const DAY17_FOOTER_LINK: NavLink = {
  id: "f-facebook-post",
  label: DAY17_LABEL,
  href: DAY17_PATH,
  order: 0,
  visible: true,
  external: false,
};

/** Add the post to a saved footer's "Explore" group, after the Day 16 post. */
export function addFacebookPostToFooter(nav: Partial<NavigationConfig>): {
  next: Partial<NavigationConfig>;
  changes: string[];
} {
  const groups = nav.footer?.groups;
  if (!Array.isArray(groups)) return { next: nav, changes: [] };
  const index = groups.findIndex((g) => g.id === "footer-explore" || g.title?.trim().toLowerCase() === "explore");
  if (index < 0 || groups[index].links.some((l) => l.href === DAY17_PATH)) return { next: nav, changes: [] };

  const sorted = [...groups[index].links].sort((a, b) => a.order - b.order);
  const after = sorted.findIndex((l) => l.href === DAY16_PATH);
  sorted.splice(after >= 0 ? after + 1 : sorted.length, 0, DAY17_FOOTER_LINK);
  const links = sorted.map((link, order) => ({ ...link, order }));

  const nextGroups = groups.map((g, i) => (i === index ? { ...g, links } : g));
  return {
    next: { ...nav, footer: { ...nav.footer!, groups: nextGroups } },
    changes: [`Footer "Explore": added "${DAY17_LABEL}" -> ${DAY17_PATH}`],
  };
}
