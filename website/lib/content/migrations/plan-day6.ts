/**
 * 30-day plan, Day 6: the "best birthday reminder apps" post.
 *
 * Posts live in Mongo, so the edits are applied by the build
 * (scripts/apply-plan-content.ts): the post moves to the short URL, the old
 * URL 301s to it in one hop, and the body is replaced with the plan's version.
 * House rule for blog posts: 300 to 400 words, no em dashes. The old body is
 * kept as a revision in /seoteam, so it can be restored. Every function here
 * is pure and idempotent.
 */

export const DAY6_OLD_SLUG = "the-best-birthday-reminder-apps-in-2025-honest-comparison-for-busy-people";
export const DAY6_NEW_SLUG = "best-birthday-reminder-apps";
export const DAY6_OLD_PATH = `/blog/${DAY6_OLD_SLUG}`;
export const DAY6_NEW_PATH = `/blog/${DAY6_NEW_SLUG}`;
export const DAY6_TITLE = "Best Birthday Reminder Apps: 7 Free Options Compared (2026)";

/** Meta description (the post excerpt): 140 to 160 characters, contains the keyword. */
export const DAY6_EXCERPT =
  "Compare the best birthday reminder apps of 2026: 7 free options for iPhone and Android, with reminder types, widgets and who each app suits best.";

const row = (cells: string[]) => `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;

/** The full post body. Marker sentence below makes the migration idempotent. */
export const DAY6_BODY = [
  // Plan item 6: the winner is named in the first two sentences.
  "<p>The best birthday reminder app for most people in 2026 is Birthday Reminders, which is free on the web and on iPhone and Android through our app, Circle the date. We built it, so weigh that, but it's the only one here that reminds you early, on the channel you check, with a message ready.</p>",
  "<p>We looked at seven free options and asked one question of each: will it stop you forgetting a birthday that matters? Here's how they compare.</p>",
  // Plan item 4: the at-a-glance table.
  "<h2>The 7 free birthday reminder apps at a glance</h2>",
  "<table><thead><tr><th>App</th><th>iPhone</th><th>Android</th><th>Free?</th><th>Reminder types</th><th>Best for</th></tr></thead><tbody>",
  row(["Birthday Reminders (Circle the date)", "Yes", "Yes", "Yes, no ads", "Push, email, SMS, WhatsApp", "Families and friend groups"]),
  row(["Google Calendar", "Yes", "Yes", "Yes", "Push, email", "Google users"]),
  row(["Apple Calendar", "Yes", "No", "Yes", "Push", "The bare minimum on iPhone"]),
  row(["Outlook", "Yes", "Yes", "Yes", "Push, pop-up", "Work calendar people"]),
  row(["Facebook", "Yes", "Yes", "Yes", "Push, in-app", "Friends still on Facebook"]),
  row(["Todoist", "Yes", "Yes", "Free plan", "Task alerts", "To-do list fans"]),
  row(["Any.do", "Yes", "Yes", "Free plan", "Task alerts", "Simple repeating lists"]),
  "</tbody></table>",
  // Plan item 5: the two platform H2s, word for word.
  "<h2>Best birthday reminder app for Android</h2>",
  "<p>On Android, our pick is Birthday Reminders through Circle the date, our <a href=\"/free\">free birthday reminder app</a> on Google Play. You get a home-screen widget with the next few birthdays and more than one heads-up per person, so a week's notice and a morning-of nudge can both be set.</p>",
  "<p>Don't want another app? Google Calendar turns the birthdays in your Google contacts into yearly events. It covers the basics, but one notification setting applies to every birthday by default.</p>",
  "<h2>Best birthday reminder app for iPhone</h2>",
  "<p>On iPhone, it's Birthday Reminders again, with Circle the date from the App Store. It adds a widget, lets you set different reminders for different people, and opens your messages with a greeting already written.</p>",
  "<p>The free fallback is Apple Calendar. It shows birthdays from your Contacts, but you get one default alert for everyone, up to a week ahead.</p>",
  "<h2>So which one should you actually use?</h2>",
  "<p>Only need a nudge on the day? Your phone's calendar is fine. Want time to plan a card, a call or a gift? Use a dedicated app. Circle the date is new to the app stores, so it has fewer reviews than older apps. Try it alongside your calendar first.</p>",
  '<p><a href="/signup">Start your free birthday list</a> in a couple of minutes.</p>',
].join("");

const MARKER = "We looked at seven free options and asked one question of each";

/** "2025" -> "2026" in text only, never inside a tag (links, image URLs). */
export function bumpYearInText(html: string): string {
  return html
    .split(/(<[^>]*>)/)
    .map((part) => (part.startsWith("<") ? part : part.replace(/\b2025\b/g, "2026")))
    .join("");
}

/** Point any link at the old URL to the new one. */
export function relinkToNewPath(html: string): string {
  return html.split(DAY6_OLD_PATH).join(DAY6_NEW_PATH);
}

type Post = { title?: string; metaTitle?: string; excerpt?: string; body?: string };

export function migrateDay6Post(post: Post): { next: Required<Post>; changes: string[] } {
  const changes: string[] = [];
  const next = {
    title: post.title ?? "",
    metaTitle: post.metaTitle ?? "",
    excerpt: post.excerpt ?? "",
    body: post.body ?? "",
  };
  if (next.title !== DAY6_TITLE) {
    next.title = DAY6_TITLE;
    changes.push(`Title and H1: "${DAY6_TITLE}"`);
  }
  if (next.metaTitle !== DAY6_TITLE) {
    next.metaTitle = DAY6_TITLE;
    changes.push("Title tag");
  }
  if (next.excerpt !== DAY6_EXCERPT) {
    next.excerpt = DAY6_EXCERPT;
    changes.push("Meta description (excerpt)");
  }
  if (!next.body.includes(MARKER)) {
    next.body = DAY6_BODY;
    changes.push("Body rewritten: winner first, 2026, comparison table, Android and iPhone H2s, 300 to 400 words");
  }
  return { next, changes };
}
