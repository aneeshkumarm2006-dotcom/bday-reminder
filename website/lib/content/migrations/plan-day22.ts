/**
 * 30-day plan, Day 22: four "never forget a birthday" posts become one. The
 * live /blog/how-to-never-forget-a-birthday-again keeps its URL, date, byline
 * and cover and gets the 7-method copy; the other three 301 to it from
 * next.config.ts and the build step sets them to draft, the Day 7 way. Every
 * function here is pure and idempotent.
 */
import type { NavigationConfig, NavLink } from "../types";
import type { Day9Next, Day9Post } from "./plan-day9";
import { DAY19_PATH } from "./plan-day19";

export const DAY22_SLUG = "how-to-never-forget-a-birthday-again";
export const DAY22_PATH = `/blog/${DAY22_SLUG}`;

export const DAY22_OLD_SLUGS = [
  "never-miss-an-important-birthday-again",
  "a-simple-guide-to-remembering-important-birthdays",
  "simple-ways-to-stay-organized-for-every-birthday",
];

/** The plan's title tag (stored as the post's SEO title). */
export const DAY22_TITLE = "How to Never Forget a Birthday Again: 7 Methods That Work";

/** The keyword-led H1 (the post's title). */
export const DAY22_H1 = "How to remember birthdays: 7 methods that work";

/** Meta description (the post excerpt). */
export const DAY22_EXCERPT =
  "How to remember birthdays: 7 methods ranked, from a free app to the fridge door, plus how early to set each reminder and what to say if you already forgot.";

/** Replaces the stored cover alt, which has a long dash. */
export const DAY22_COVER_ALT = "Woman in a lilac party hat laughing while friends clap behind her";

export const DAY22_AUTHOR = "Birthday Reminders Editorial Team";

/** Link text used when other pages point here, and the footer label. */
export const DAY22_LINK_TEXT = "how to remember birthdays";
export const DAY22_LABEL = "How to remember birthdays";

export const DAY22_FAQ = [
  {
    q: "What is the best way to remember birthdays?",
    a: "Save every date in one place that alerts you a week before and on the day. A reminder app can do it, and so can a birthday you add in Google Calendar.",
  },
  {
    q: "How do I remember birthdays on my iPhone?",
    a: "Add each birthday in Contacts and turn on the Birthdays calendar in the Calendar app. Then choose an alert under Settings, Apps, Calendar, Default Alert Times, Birthdays.",
  },
  {
    q: "How do I remember birthdays on Android?",
    a: "In the Google Calendar app, tap Create, then Event, choose Birthday, and add the name and date. You're reminded one week before and on the day.",
  },
  {
    q: "How do I keep track of birthdays and anniversaries together?",
    a: "Use one list that takes both. Circle the date keeps birthdays, anniversaries, pets and any other date you name together, sorted by whichever comes next.",
  },
];

/** The full post body. Marker phrase below makes the migration idempotent. */
export const DAY22_BODY = [
  `<p>To remember birthdays, save every date in one place that alerts you twice: a week before, while there's time to mail a card, and again on the day. A reminder app can do that for everyone you know. If it's only a handful of people, Google Calendar is enough.</p>`,
  `<p>The order below is our opinion, and we make the app in number 1. All seven methods are free, apart from paper and ink.</p>`,
  `<h2>The 7 methods at a glance</h2>`,
  `<table><thead><tr><th>Method</th><th>Best for</th><th>Warns you early?</th><th>What it needs from you</th></tr></thead><tbody>`,
  `<tr><td>1. Reminder app</td><td>A long list, or people you buy gifts for</td><td>Yes, as many days ahead as you choose</td><td>Notifications or email switched on</td></tr>`,
  `<tr><td>2. Google, iPhone or Outlook calendar</td><td>A short list, no new app</td><td>Google: a week before and on the day, for birthdays you add there. iPhone: one alert you choose. Outlook: open one to check</td><td>A birthday saved for each person</td></tr>`,
  `<tr><td>3. Shared family list</td><td>Relatives who each know some of the dates</td><td>In an app, yes. In a spreadsheet, no</td><td>Relatives who'll add their side</td></tr>`,
  `<tr><td>4. Monthly check</td><td>Buying cards in one trip</td><td>Only if you look</td><td>Opening the list on the 1st</td></tr>`,
  `<tr><td>5. Wall calendar</td><td>The kitchen, and people who don't use apps</td><td>No</td><td>Copying the dates out by hand</td></tr>`,
  `<tr><td>6. Facebook</td><td>Friends you mostly know there</td><td>You can look ahead yourself</td><td>Friends who share their date</td></tr>`,
  `<tr><td>7. By heart</td><td>Your closest few</td><td>No</td><td>A date to tie each one to</td></tr>`,
  `</tbody></table>`,
  `<h2>First, get the dates into one list</h2>`,
  `<p>Start with the people you'd feel bad about missing: family, close friends, your partner's parents, a coworker or two. The day and month are enough. Some may already be saved in your phone's contacts, and others will be on Facebook (method 6).</p>`,
  `<p>If all you know is "sometime in June", ask the relative who always knows, or ask the person: "When's your birthday again? I'm writing it down this time."</p>`,
  `<h2>7 ways to remember birthdays, best first</h2>`,
  `<h3>1. A birthday reminder app</h3>`,
  `<p>Ours is called Circle the date on iPhone and Android, and Birthday Reminders on the web. It's one account, it's free with no ads, and there's no limit on how many people you add. Import birthdays from your contacts, Google or a CSV file, or type them in. Each one comes back every year, and a new phone doesn't wipe the list.</p>`,
  `<p>You hear about each birthday a week before and on the day, at 9:00 AM your time. Change that for everyone or for one person: two weeks for the friend whose gift you always order, the day itself for someone you'd only text. Reminders come as push notifications and in the app's own feed, and you can switch on email in Settings. If your iPhone asks about notifications, say yes, or no alert will pop up.</p>`,
  `<p>Start with the <a href="/free">free birthday reminder app</a>. It takes anniversaries and pets too, and works as a <a href="/birthday-countdown-app">birthday countdown app</a> if you like to see the days left.</p>`,
  `<h3>2. The calendar you already use</h3>`,
  `<ul><li><strong>Google Calendar, in the phone app:</strong> tap Create, then Event, choose Birthday, add the name and date, and tap Save. Reminders for a week before and on the day are already set; tap Add notification for an earlier one. Birthdays from Google Contacts show up too, but may come without reminders, so open one and check. On Android, the Google Contacts app can send its own alerts, up to 14 days ahead. For more, see our guide to setting a <a href="/blog/google-calendar-birthday-reminders">birthday reminder in Google Calendar</a>.</li><li><strong>iPhone:</strong> add the birthday to the person's card in Contacts and turn on the Birthdays calendar in the Calendar app. Then open Settings, Apps, Calendar, Default Alert Times, Birthdays, and choose an alert. That one choice covers every birthday, so for a second alert, make a repeating reminder in the Reminders app. Here's how to <a href="/blog/how-to-add-birthdays-to-iphone-calendar">add birthdays on iPhone calendar</a>, step by step.</li><li><strong>New Outlook:</strong> in Calendar, select Add calendar, then Birthdays, and turn on the birthday calendar. It fills from your contacts, which can take a few hours. Microsoft mentions automatic reminders for classic Outlook only, so open one birthday and check. If it has no reminder, add your own yearly event with one.</li></ul>`,
  `<h3>3. One shared family list</h3>`,
  `<p>Your sister knows the cousins and your dad knows his side, so pool the dates. In our <a href="/family-birthday-calendar">family birthday calendar</a>, everyone you invite can add and edit dates, and each person keeps their own reminder settings.</p>`,
  `<p>No app? Import our free <a href="/birthday-list-template">birthday list template</a> into Google Sheets and share it. A sheet stays silent, so agree on who sets the alerts.</p>`,
  `<h3>4. A look at the list on the 1st of each month</h3>`,
  `<p>Read through this month and next. Buy the cards in one trip and order anything that has to be delivered. Make the check itself a repeating calendar event.</p>`,
  `<p>In January, add the people who arrived last year: a new partner, a baby, a coworker.</p>`,
  `<h3>5. A birthday calendar on the wall</h3>`,
  `<p>Put it on the fridge door, where the whole house walks past. Print our <a href="/birthday-calendar-template">birthday calendar template</a> for month grids of 2027 and 2028, or the <a href="/birthday-tracker-printable">printable birthday tracker</a>, which fits 36 birthdays on one page.</p>`,
  `<p>The month grids have to be filled in again each year. On the tracker, only the ages go out of date. Pair either one with method 1 or 2.</p>`,
  `<h3>6. Facebook's Birthdays page, as a backup</h3>`,
  `<p>It shows today's, recent and upcoming birthdays. On a computer, open Friends, then Birthdays. In the phone app, open Menu, then Birthdays. Friends who hide their day and month won't trigger a notification, and an aunt without an account isn't there at all. So when you see a date you care about, copy it to your own list. Here's how to get a <a href="/blog/facebook-birthday-reminders">birthday reminder in Facebook</a>.</p>`,
  `<h3>7. The closest few, by heart</h3>`,
  `<p>Learn the ones you'd hate to need a phone for: your partner, your parents, your kids. Tie each to a date you already know, like "nine days after mine" or "the day before Halloween".</p>`,
  `<p>That trick is our own suggestion. A <a href="https://doi.org/10.1177/0956797610383436">2010 study in Psychological Science</a> found that people were more likely to remember a friend's birthday when it was close to their own. So the birthdays furthest from yours need a reminder most.</p>`,
  `<h2>How early should the reminder be?</h2>`,
  `<p>Set two, a week before and on the day. <a href="https://support.apple.com/en-us/126977">Apple suggests the same pair</a>: a week ahead to send a card, the day itself to phone. USPS lists First-Class Mail at 1 to 5 days within the US. For a card going abroad, a gift you order or a trip you book, we'd set two weeks or more.</p>`,
  `<p><strong>Your sister, May 3.</strong> You're reminded on April 26 and May 3. Mail the card on April 26 and, at the slow end of the USPS range, it arrives on May 1, two days early.</p>`,
  `<p><strong>Priya at work, October 9.</strong> Google Calendar alerts you on October 2 and October 9. In 2027 both are Saturdays, so the second is too late for an office card. Use the first: pass the card around from Monday, October 4 and hand it over on Friday, October 8.</p>`,
  `<h2>What to do when the reminder arrives</h2>`,
  `<p>Decide what you'll do for each person when you add them, and write it next to the name: text, call, card or gift. "Aunt Carol: call, before lunch" leaves you nothing to work out when the alert comes.</p>`,
  `<p>If you've saved a phone number, our app's reminder on the birthday itself opens your messaging app with a greeting you can edit. You press send. Need to nudge the rest of the family too? Copy a <a href="/blog/birthday-reminder-message-ideas">birthday reminder message</a>.</p>`,
  `<h2>What to say if you already forgot</h2>`,
  `<p>Send something today. Own it in one line, skip the excuses, then ask about them. Two to borrow:</p>`,
  `<ul><li>"Happy birthday, three days late, and that's on me. Did you get the dinner you wanted?"</li><li>"I missed your birthday and I'm annoyed with myself. Lunch on Saturday, my treat?"</li></ul>`,
  `<p>Then save the date before you put the phone down.</p>`,
  `<h2>Why do I always forget birthdays?</h2>`,
  `<p>Because you're asking yourself to think of one date, with no prompt, on the one day it counts. A <a href="https://doi.org/10.3758/s13423-022-02139-4">2023 review of research</a> on handing that kind of job to calendars, diaries and phone alerts called it "highly effective". The review covers things people mean to do later in general, not birthdays in particular.</p>`,
  `<h2>Leap days and time zones</h2>`,
  `<h3>February 29 birthdays</h3>`,
  `<p>In years without a leap day, our app uses February 28, unless you switch that person to March 1 or to leap years only. In Google Calendar, add a yearly event on February 28 or March 1, whichever your friend celebrates.</p>`,
  `<h3>Friends in another time zone</h3>`,
  `<p>Reminders follow your clock, not theirs. Say a friend in Sydney has a January 20 birthday. At 9:00 AM that day in New York, it's already 1:00 AM on January 21 for them, and you've missed it. Add a day-before reminder for anyone that far ahead of you.</p>`,
  `<h2>How to remember birthdays: FAQ</h2>`,
  ...DAY22_FAQ.map((item) => `<h3>${item.q}</h3><p>${item.a}</p>`),
  `<p>Got your list? <a href="/signup">Set up free birthday reminders</a>.</p>`,
  `<p>Steps checked against the help pages for <a href="https://support.google.com/calendar/answer/13748346?hl=en&amp;co=GENIE.Platform%3DAndroid">Google Calendar</a>, <a href="https://support.google.com/contacts/answer/12732221?hl=en&amp;co=GENIE.Platform%3DAndroid">Google Contacts</a>, <a href="https://support.apple.com/guide/iphone/change-calendar-settings-iphc37be2016/ios">iPhone Calendar</a>, <a href="https://support.microsoft.com/en-us/outlook/calendar/add-a-birthday-calendar-and-reminder-in-outlook">Outlook</a> and <a href="https://www.facebook.com/help/563229410363824">Facebook</a>. Mail times are from <a href="https://www.usps.com/ship/mail-shipping-services.htm">USPS</a>.</p>`,
].join("");

const MARKER = "save every date in one place that alerts you twice";

type Day22Post = Day9Post & { keywords?: unknown[] | null; coverImageAlt?: string | null };
type Day22Next = Day9Next & { keywords: never[]; coverImageAlt?: string };

/**
 * The merged post. Stored keyword rows are cleared: they auto-link phrases at
 * render time, including inside the method 1 heading.
 */
export function buildDay22Post(existing: Day22Post | null, now: Date): { next: Day22Next; changes: string[] } {
  const base = existing ?? {};
  const dashedAlt = /[\u2013\u2014]/.test(base.coverImageAlt ?? "");
  const next: Day22Next = {
    title: DAY22_H1,
    slug: DAY22_SLUG,
    metaTitle: DAY22_TITLE,
    excerpt: DAY22_EXCERPT,
    body: base.body?.includes(MARKER) ? base.body : DAY22_BODY,
    status: "published",
    author: base.author?.trim() ? base.author : DAY22_AUTHOR,
    template: base.template || "how-to",
    publishedAt: base.publishedAt && new Date(base.publishedAt) <= now ? new Date(base.publishedAt) : now,
    keywords: [],
    ...(dashedAlt ? { coverImageAlt: DAY22_COVER_ALT } : {}),
  };
  const changed =
    !existing ||
    dashedAlt ||
    !!existing.keywords?.length ||
    (["title", "metaTitle", "excerpt", "body", "status", "author"] as const).some((k) => existing[k] !== next[k]);
  return { next, changes: changed ? [existing ? `Update ${DAY22_PATH}` : `New post at ${DAY22_PATH}`] : [] };
}

/** Point any link at the three old posts to the merged one. */
export function relinkToRememberPost(text: string): string {
  return text.replace(new RegExp(`/blog/(?:${DAY22_OLD_SLUGS.join("|")})(?![A-Za-z0-9-])`, "g"), DAY22_PATH);
}

export const DAY22_FOOTER_LINK: NavLink = {
  id: "f-remember-post",
  label: DAY22_LABEL,
  href: DAY22_PATH,
  order: 0,
  visible: true,
  external: false,
};

/** Add the post to a saved footer's "Explore" group, after the Day 19 (or Day 20) post. */
export function addRememberPostToFooter(nav: Partial<NavigationConfig>): {
  next: Partial<NavigationConfig>;
  changes: string[];
} {
  const groups = nav.footer?.groups;
  if (!Array.isArray(groups)) return { next: nav, changes: [] };
  const index = groups.findIndex((g) => g.id === "footer-explore" || g.title?.trim().toLowerCase() === "explore");
  if (index < 0 || groups[index].links.some((l) => l.href === DAY22_PATH)) return { next: nav, changes: [] };

  const sorted = [...groups[index].links].sort((a, b) => a.order - b.order);
  const after = Math.max(
    ...[DAY19_PATH, "/blog/birthday-reminder-message-ideas"].map((path) => sorted.findIndex((l) => l.href === path)),
  );
  sorted.splice(after >= 0 ? after + 1 : sorted.length, 0, DAY22_FOOTER_LINK);
  const links = sorted.map((link, order) => ({ ...link, order }));

  const nextGroups = groups.map((g, i) => (i === index ? { ...g, links } : g));
  return {
    next: { ...nav, footer: { ...nav.footer!, groups: nextGroups } },
    changes: [`Footer "Explore": added "${DAY22_LABEL}" -> ${DAY22_PATH}`],
  };
}
