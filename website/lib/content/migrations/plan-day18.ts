/**
 * 30-day plan, Day 18: the new "snapchat birthday countdown" post (Instagram
 * too). Same shape as Day 17 (see plan-day17.ts). Instagram steps come from
 * help.instagram.com (151273688993748, 1729008150678239), Snapchat from
 * help.snapchat.com (Plans, text on a Snap, Send To, My Story timer, Friend
 * Emojis). Snapchat says Countdowns are being replaced by Plans, so the post
 * describes no countdown sticker there. Every function here is pure and
 * idempotent.
 */
import type { NavigationConfig, NavLink } from "../types";
import { DAY17_PATH } from "./plan-day17";
import type { Day9Next, Day9Post } from "./plan-day9";

export const DAY18_SLUG = "birthday-countdown-instagram-snapchat";
export const DAY18_PATH = `/blog/${DAY18_SLUG}`;

/** The plan's title tag (stored as the post's SEO title). 56 characters. */
export const DAY18_TITLE = "How to Do a Birthday Countdown on Instagram and Snapchat";

/** The keyword-led H1 (the post's title). */
export const DAY18_H1 = "How to do a Snapchat birthday countdown (and one on Instagram)";

/** Meta description (the post excerpt): 140 to 160 characters, contains the keyword. */
export const DAY18_EXCERPT =
  "Do a Snapchat birthday countdown with Plans or text on a Snap, and add the Countdown sticker to an Instagram story. Steps, examples and edge cases.";

export const DAY18_AUTHOR = "Birthday Reminders Editorial Team";

/** Link text used when other pages point here, and the footer label. */
export const DAY18_LINK_TEXT = "Snapchat birthday countdown";
export const DAY18_LABEL = "Snapchat birthday countdown";

export const DAY18_FAQ = [
  {
    q: "How do I do a birthday countdown on Snapchat?",
    a: "Make a Plan from My Plans on your profile with the birthday's date, then invite friends. Or type the days left on a Snap and post it to My Story.",
  },
  {
    q: "How to do birthday countdown on Instagram?",
    a: "Start a story, tap Stickers, select Countdown, name it, set the date and time, and share.",
  },
  {
    q: "Can I still make a Snapchat countdown?",
    a: "Not where Plans are available. You can still see old Countdowns, but you can't create new ones.",
  },
  {
    q: "Who gets notified when a birthday countdown for Instagram ends?",
    a: "You and everyone who turned on reminders for your countdown.",
  },
];

const row = (cells: string[]) => `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
const ig = (id: string, text: string) => `<a href="https://help.instagram.com/${id}">${text}</a>`;
const snap = (id: string, text: string) => `<a href="https://help.snapchat.com/hc/en-us/articles/${id}">${text}</a>`;

/** The full post body. Marker sentence below makes the migration idempotent. */
export const DAY18_BODY = [
  "<p>A Snapchat birthday countdown works differently now: Snapchat is replacing Countdowns with Plans, so make a Plan or type the days left on a Snap. On Instagram, add the Countdown sticker to a story and set the date and time.</p>",
  "<h2>At a glance</h2>",
  "<table><thead><tr><th>App</th><th>Where the countdown is</th><th>Steps</th><th>Who sees it</th></tr></thead><tbody>",
  row(["Instagram", "Countdown sticker in Stories", "Stickers, Countdown, name it, set date and time", "Anyone who can see your story"]),
  row(["Snapchat Plan", "My Plans on your profile", "New Plan, title, date, time, Create, invite", "Friends you invite"]),
  row(["Snapchat Snap", "Text on a Snap in My Story", "Take a Snap, tap T, type days left, Send To, My Story", "People who can view your Story"]),
  "</tbody></table>",
  "<h2>How to do birthday countdown on Instagram</h2>",
  "<ol><li>Start a story with a photo or video.</li><li>Tap Stickers at the top.</li><li>Select Countdown.</li><li>Enter a countdown name, such as \"Priya turns 30\", and set the date and time you want it to end.</li><li>Tap the color picker at the top if you want another color, then share the story.</li></ol>",
  "<p>Anyone who can see your story can tap the arrow in the corner of the countdown to get a reminder or share it to their own story. When it ends, you and everyone who turned on reminders get a notification.</p>",
  "<p>Instagram says stickers may be unavailable in Japan and in European countries, and not every sticker is available to everyone. If you can't see it, update the app.</p>",
  "<h2>Birthday countdown on Snapchat: what works now</h2>",
  "<p>Snapchat Support says Countdowns are being replaced by Plans. If Plans are available in your region, you can still see your old Countdowns, but you can't create new ones.</p>",
  "<h3>Make a Plan</h3>",
  "<ol><li>Go to your profile.</li><li>Scroll down to My Plans and tap New Plan, or Create a Plan if you have none.</li><li>Add a title, date and time, or turn on All Day.</li><li>Tap Create.</li><li>Open the Plan, tap Add, pick your friends and confirm.</li></ol>",
  "<p>Friends get the invite in a Chat, where they can tap Going, Maybe or Can't Go, and they get reminders. To plan with just one friend, open their Friendship Profile and use Our Plans.</p>",
  "<h3>Count down with a Snap</h3>",
  "<p>Take a Snap, tap T on the Preview screen, type \"5 days to go\", tap Send To and choose My Story. Post a new one each day with the new number.</p>",
  "<p>On the day itself, Snapchat shows a birthday cake next to a friend's name on the date they entered as their birthday.</p>",
  "<h2>Two worked examples</h2>",
  "<p><strong>Your own party.</strong> You turn 30 on March 14 and dinner is at 7 pm. On March 13, post a story with a Countdown sticker named \"Dinner for my 30th\", set to March 14 at 7 pm. Friends who want a nudge tap the arrow for a reminder. To keep the story on your profile longer than a day, add it to a highlight.</p>",
  "<p><strong>A friend's party.</strong> Sam's party is on June 21 and five of you are going. Create a Plan titled \"Sam's birthday\", set it to June 21 and add the others. From June 16, post one Snap a day: \"5 days to go\", then \"4 days to go\", down to \"Today\" on the 21st.</p>",
  "<h2>Edge cases</h2>",
  "<h3>Stories disappear</h3>",
  "<p>An Instagram story disappears after 24 hours unless you add it to a highlight, and Snaps on My Story normally delete after 24 hours. A countdown posted two weeks early won't stay up for two weeks, so post closer to the date or post again.</p>",
  "<h3>February 29 birthdays</h3>",
  "<p>The help pages we read don't say what to do in a year without a February 29. Pick February 28 or March 1 yourself and use that as the date. Our <a href=\"/birthday-countdown\">free birthday countdown</a> counts to February 28 in those years.</p>",
  "<h3>Time zones</h3>",
  "<p>The same help pages don't say which time zone applies. If friends live elsewhere, write yours in the name, like \"Dinner, 7 pm Eastern\".</p>",
  "<h2>Track every birthday privately</h2>",
  "<p>A story countdown is for showing friends. To keep track of everyone's birthday yourself, our <a href=\"/birthday-countdown-app\">birthday countdown app</a> gives each saved birthday its own countdown, with the nearest at the top and a reminder before each one. It's free on the web, iPhone and Android. Start with the <a href=\"/free\">free birthday reminder app</a>.</p>",
  "<h2>Snapchat birthday countdown FAQ</h2>",
  ...DAY18_FAQ.map((item) => `<h3>${item.q}</h3><p>${item.a}</p>`),
  '<p>Want a reminder before the day? <a href="/signup">Set up free birthday reminders</a>.</p>',
  `<p>Steps checked against the Instagram Help Center (${ig("151273688993748", "using stickers")}, ${ig("1729008150678239", "how long stories stay up")}) and Snapchat Support (${snap("21930772695572", "Plans")}, ${snap("7012322034196", "adding text")}, ${snap("7012391403284", "posting to My Story")}, ${snap("9482229148564", "My Story timer")}, ${snap("7012335460372", "Friend Emojis")}).</p>`,
].join("");

const MARKER = "so make a Plan or type the days left on a Snap";

/** The post as the plan wants it (see buildDay15Post). */
export function buildDay18Post(existing: Day9Post | null, now: Date): { next: Day9Next; changes: string[] } {
  const base = existing ?? {};
  const next: Day9Next = {
    title: DAY18_H1,
    slug: DAY18_SLUG,
    metaTitle: DAY18_TITLE,
    excerpt: DAY18_EXCERPT,
    body: base.body?.includes(MARKER) ? base.body : DAY18_BODY,
    status: "published",
    author: base.author?.trim() ? base.author : DAY18_AUTHOR,
    template: base.template || "how-to",
    publishedAt: base.publishedAt && new Date(base.publishedAt) <= now ? new Date(base.publishedAt) : now,
  };
  const changed =
    !existing ||
    (["title", "metaTitle", "excerpt", "body", "status", "author"] as const).some((k) => existing[k] !== next[k]);
  return { next, changes: changed ? [existing ? `Update ${DAY18_PATH}` : `New post at ${DAY18_PATH}`] : [] };
}

export const DAY18_FOOTER_LINK: NavLink = {
  id: "f-countdown-social-post",
  label: DAY18_LABEL,
  href: DAY18_PATH,
  order: 0,
  visible: true,
  external: false,
};

/** Add the post to a saved footer's "Explore" group, after the Day 17 post. */
export function addCountdownPostToFooter(nav: Partial<NavigationConfig>): {
  next: Partial<NavigationConfig>;
  changes: string[];
} {
  const groups = nav.footer?.groups;
  if (!Array.isArray(groups)) return { next: nav, changes: [] };
  const index = groups.findIndex((g) => g.id === "footer-explore" || g.title?.trim().toLowerCase() === "explore");
  if (index < 0 || groups[index].links.some((l) => l.href === DAY18_PATH)) return { next: nav, changes: [] };

  const sorted = [...groups[index].links].sort((a, b) => a.order - b.order);
  const after = sorted.findIndex((l) => l.href === DAY17_PATH);
  sorted.splice(after >= 0 ? after + 1 : sorted.length, 0, DAY18_FOOTER_LINK);
  const links = sorted.map((link, order) => ({ ...link, order }));

  const nextGroups = groups.map((g, i) => (i === index ? { ...g, links } : g));
  return {
    next: { ...nav, footer: { ...nav.footer!, groups: nextGroups } },
    changes: [`Footer "Explore": added "${DAY18_LABEL}" -> ${DAY18_PATH}`],
  };
}
