/**
 * 30-day plan, Day 19: the new "birthday countdown ideas" post (25 ideas),
 * which replaces two old countdown posts. Their URLs 301 to it from
 * next.config.ts and the build step sets them to draft, the Day 7 way. Same
 * post shape as Day 18 (see plan-day18.ts). Every function here is pure and
 * idempotent.
 */
import type { NavigationConfig, NavLink } from "../types";
import type { Day9Next, Day9Post } from "./plan-day9";
import { DAY18_PATH } from "./plan-day18";

export const DAY19_SLUG = "birthday-countdown-ideas";
export const DAY19_PATH = `/blog/${DAY19_SLUG}`;

export const DAY19_OLD_SLUGS = [
  "make-every-birthday-more-exciting-with-a-countdown",
  "birthday-countdowns-are-a-thing-im-obsessed",
];

/** The plan's title tag (stored as the post's SEO title). 51 characters. */
export const DAY19_TITLE = "Birthday Countdown Ideas: 25 Fun Ways to Count Down";

/** The keyword-led H1 (the post's title). */
export const DAY19_H1 = "25 birthday countdown ideas for kids, partners, friends and work";

/** Meta description (the post excerpt): 140 to 160 characters, contains the keyword. */
export const DAY19_EXCERPT =
  "25 birthday countdown ideas for kids, partners, friends, coworkers and people far away, with what you need, when to start and which one to pick first.";

export const DAY19_AUTHOR = "Birthday Reminders Editorial Team";

/** Link text used when other pages point here, and the footer label. */
export const DAY19_LINK_TEXT = "birthday countdown ideas";
export const DAY19_LABEL = "Birthday countdown ideas";

export const DAY19_FAQ = [
  {
    q: "What are some good birthday countdown ideas?",
    a: "Numbered envelopes suit almost anyone. A paper chain is good for kids, a clue a day for a partner, throwback photos for friends and scheduled texts for someone far away.",
  },
  {
    q: "How many days before a birthday should you start a countdown?",
    a: "A week suits most people. Keep it to a week or less for small children, and go up to 30 days for a cross-off calendar, a big birthday or your own.",
  },
  {
    q: "What are easy birthday countdown ideas for kids?",
    a: "A seven-ring paper chain, numbered paper bags, or a paper cake that gains one candle a day. Keep balloons for children aged 8 and up.",
  },
  {
    q: "What are some long distance birthday countdown ideas?",
    a: "Mail seven dated envelopes at least two weeks early inside the US, and earlier for another country, or schedule one text for each day of the last week. Then call as it turns midnight in their time zone.",
  },
];

/** The full post body. Marker phrase below makes the migration idempotent. */
export const DAY19_BODY = [
  `<p>Of the 25 birthday countdown ideas here, start with numbered envelopes: seven notes, numbered 7 to 1, with one opened each day of the last week. It works for a small child or a friend abroad, and all you need is envelopes, paper and a pen.</p>`,
  `<p>The other 24 are grouped by who they're for, each with what you need and when to start. The table has our first pick for each group.</p>`,
  `<h2>At a glance</h2>`,
  `<table><thead><tr><th>Who it's for</th><th>Start with</th><th>What you need</th><th>When to start</th></tr></thead><tbody>`,
  `<tr><td>Anyone</td><td>Numbered envelopes (1)</td><td>Envelopes, paper and a pen</td><td>7 days before</td></tr>`,
  `<tr><td>Kids under 8</td><td>Paper chain (4)</td><td>Paper strips and tape</td><td>7 days before</td></tr>`,
  `<tr><td>Kids 8 and up</td><td>Balloon pop (9)</td><td>Balloons and slips of paper</td><td>5 days before</td></tr>`,
  `<tr><td>Partner</td><td>A clue a day (11)</td><td>A booked plan</td><td>5 days before</td></tr>`,
  `<tr><td>Friends</td><td>Throwback photos (14)</td><td>A group chat</td><td>7 days before</td></tr>`,
  `<tr><td>Long distance</td><td>Scheduled texts (19)</td><td>A phone</td><td>7 days before</td></tr>`,
  `<tr><td>Office</td><td>Card relay (22)</td><td>One card</td><td>5 working days before</td></tr>`,
  `<tr><td>Big birthday</td><td>A decade a day (23)</td><td>Old photos</td><td>One day per decade</td></tr>`,
  `</tbody></table>`,
  `<h2>Birthday countdown ideas for anyone</h2>`,
  `<h3>1. Numbered envelopes</h3>`,
  `<p>Number seven envelopes from 7 down to 1 and put one small thing in each. Number 7 gets opened a week before and number 1 the day before. If you're stuck for what to write, here's a full week:</p>`,
  `<ul><li>7: the funniest thing that's happened since their last birthday</li><li>6: a photo of the two of you, with the place on the back</li><li>5: "You pick dinner tonight"</li><li>4: a bad joke</li><li>3: a question, such as "What was your best day this year?"</li><li>2: "Movie tonight, your choice"</li><li>1: one thing you love about them</li></ul>`,
  `<p><strong>You need:</strong> seven envelopes, paper and a pen. <strong>Start:</strong> 7 days before.</p>`,
  `<h3>2. Cross-off calendar</h3>`,
  `<p>Circle the birthday and cross off one day every evening. Hang it where everyone passes, like the fridge door. If you don't have a wall calendar, our <a href="/birthday-calendar-template">free birthday calendar template</a> prints a single month with a square for every day.</p>`,
  `<p><strong>You need:</strong> a calendar and a marker. <strong>Start:</strong> 30 days before, or on the 1st of the birthday month. For a child under 8, start a week before.</p>`,
  `<h3>3. A countdown on your phone</h3>`,
  `<p>There's nothing to make and nothing to remember each morning. Our <a href="/birthday-countdown">free birthday countdown</a> shows the days, hours, minutes and seconds to one date, with no sign-up. For several birthdays at once, the home screen widget in our free app lists the next three with the days left.</p>`,
  `<p><strong>You need:</strong> a phone. <strong>Start:</strong> any time.</p>`,
  `<h2>Birthday countdown ideas for kids</h2>`,
  `<h3>4. Paper chain</h3>`,
  `<p>Write 7 to 1 on seven strips of paper, loop them into a chain and hang it where your child can reach. Take one ring off at the same time every day, with the last one coming off the night before. The chain gets shorter as the day gets closer, so even a child who can't read can see how long is left. For a child of 8 or older, go up to 14 rings and write a joke inside each.</p>`,
  `<p><strong>You need:</strong> paper strips, a marker, and tape or a stapler. <strong>Start:</strong> 7 days before.</p>`,
  `<h3>5. Numbered paper bags</h3>`,
  `<p>Clip seven numbered paper bags to a string and let your child open one each morning. Put in a drawing, a clue about the cake, or the day's job: "choose the party music", "help ice the cupcakes". The US Consumer Product Safety Commission (CPSC) says to keep small balls and toys with small parts away from children under 3, so stick to paper surprises at that age.</p>`,
  `<p><strong>You need:</strong> small paper bags, string and clothespins. <strong>Start:</strong> 7 days before.</p>`,
  `<h3>6. Candle-a-day paper cake</h3>`,
  `<p>Tape a paper cake to the wall with no candles on it, then add one paper candle a day. Start as many days ahead as the age they're turning. For a fifth birthday that's five days, so the fifth candle goes on the night before and the cake is finished when they wake up.</p>`,
  `<p><strong>You need:</strong> colored paper, scissors and a glue stick. <strong>Start:</strong> one day ahead for each year of age.</p>`,
  `<h3>7. Shrinking brick tower</h3>`,
  `<p>Stack seven big building bricks and stand a favorite figure on top. Take one brick away each evening. The figure drops a little lower every day and is standing on the floor on birthday morning.</p>`,
  `<p><strong>You need:</strong> seven large bricks and a figure. <strong>Start:</strong> 7 days before.</p>`,
  `<h3>8. One bedtime story a night</h3>`,
  `<p>Wrap seven books and let your child unwrap one each night. Library books are fine, and so are old favorites they haven't seen for a while. Save a story with a birthday in it for the last night.</p>`,
  `<p><strong>You need:</strong> seven books and some wrapping or newspaper. <strong>Start:</strong> 7 nights before.</p>`,
  `<h3>9. Balloon pop, for ages 8 and up</h3>`,
  `<p>Write a small plan on each of five slips, roll them up and push one into each balloon before you blow it up. Pop one a day, read the slip and pick up every piece. You'll see this suggested for much younger children, but the CPSC says to <a href="https://www.cpsc.gov/Newsroom/News-Releases/2023/CPSC-Reminds-Early-Holiday-Shoppers-to-Follow-These-Top-Safety-Tips">keep balloons away from children younger than 8</a> because they can be a choking hazard. For little ones, use the paper bags in idea 5.</p>`,
  `<p><strong>You need:</strong> five balloons, paper slips and a marker. <strong>Start:</strong> 5 days before.</p>`,
  `<h2>Countdown ideas for a boyfriend, girlfriend or spouse</h2>`,
  `<h3>10. One photo from each month</h3>`,
  `<p>Pick 12 photos, one for each month since their last birthday, and give or send one a day. The first is from last year's birthday and the last is from a few weeks ago. Write the place on the back, or one line about what happened just after it was taken.</p>`,
  `<p><strong>You need:</strong> 12 photos, printed or on your phone. <strong>Start:</strong> 12 days before.</p>`,
  `<h3>11. A clue a day to the plan</h3>`,
  `<p>Book something first, then give away one detail a day: "bring a jacket", "we need to leave by six", "you've talked about this since March". The clue on the last night gives it away. It suits a gift that's an outing: one study found that <a href="https://doi.org/10.1177/0956797614546556">looking forward to an experience</a> tends to be more pleasant and exciting than waiting for a thing.</p>`,
  `<p><strong>You need:</strong> a booked plan and five clues. <strong>Start:</strong> 5 days before.</p>`,
  `<h3>12. Song-a-day playlist</h3>`,
  `<p>Each morning send one song, like the one from your first road trip or the one they always sing wrong, with a line on why it's there. Add each song to a playlist as you go and play the whole thing at dinner on the day.</p>`,
  `<p><strong>You need:</strong> any music app. <strong>Start:</strong> 14 days before.</p>`,
  `<h3>13. Open-when notes</h3>`,
  `<p>These go by moment instead of number: "open with your coffee", "open when the meeting ends", "open in bed". Leave one a day where that moment happens, such as beside the kettle, in a laptop bag or under a pillow.</p>`,
  `<p><strong>You need:</strong> seven cards or folded notes. <strong>Start:</strong> 7 days before.</p>`,
  `<h2>Birthday countdown ideas for friends</h2>`,
  `<h3>14. Throwback photos in the group chat</h3>`,
  `<p>Each day one person posts an old photo of the birthday person and tells the story behind it. Agree who posts on which day first, or the keenest friend will use up all the good ones on Monday. Skip any photo they'd hate to see again.</p>`,
  `<p><strong>You need:</strong> a group chat and old photos. <strong>Start:</strong> 7 days before.</p>`,
  `<h3>15. A shared album that fills up</h3>`,
  `<p>Everyone adds one photo a day to a shared album, and the birthday person gets the link that morning. In Google Photos, anyone with access can see the album and add to it, so don't invite them early.</p>`,
  `<p><strong>You need:</strong> Google Photos or a similar app. <strong>Start:</strong> 14 days before.</p>`,
  `<h3>16. Story countdown</h3>`,
  `<p>Post the number of days left to your Instagram or Snapchat story, with a different photo each time. The steps have changed on Snapchat, so follow our guide to doing a <a href="/blog/birthday-countdown-instagram-snapchat">Snapchat birthday countdown</a>, which covers Instagram too.</p>`,
  `<p><strong>You need:</strong> Instagram or Snapchat. <strong>Start:</strong> 5 days before.</p>`,
  `<h3>17. Daily trivia about them</h3>`,
  `<p>Ask the group one question a day: "What was Dana's first job?", "Which food won't Dana touch?" Check the answers with a sibling or an old friend first. Keep score, and whoever comes last brings the cake.</p>`,
  `<p><strong>You need:</strong> seven questions and a group chat. <strong>Start:</strong> 7 days before.</p>`,
  `<h2>Long distance birthday countdown ideas</h2>`,
  `<h3>18. Dated envelopes by mail</h3>`,
  `<p>Write a date on each of seven envelopes, put them all in one large envelope and mail it. Keep the bundle flat: USPS takes large envelopes up to 13 ounces as First-Class Mail, but charges package prices if they're rigid or <a href="https://www.usps.com/ship/first-class-mail.htm">not evenly thick</a>. It lists 1 to 5 days for First-Class Mail inside the US, so two weeks leaves plenty of room. Abroad, the time varies by country, so allow longer. First-Class Mail International takes documents only: send letters and cards, not candy or gifts.</p>`,
  `<p><strong>You need:</strong> seven small envelopes, one large one and postage. <strong>Start:</strong> mail it at least 2 weeks before in the US, earlier for abroad.</p>`,
  `<h3>19. A week of texts, written in one sitting</h3>`,
  `<p>Write seven short messages in one evening and schedule one for each day. On an iPhone, Send Later works up to 14 days ahead if you're using iMessage, and the other person won't know it was scheduled. Google Messages on Android can schedule texts too, but if your phone is offline at that time, the text waits until it reconnects.</p>`,
  `<p><strong>You need:</strong> a phone and half an hour. <strong>Start:</strong> 7 days before.</p>`,
  `<h3>20. A midnight call in their time zone</h3>`,
  `<p>Add their city to your world clock and call a few minutes before midnight there, so you count down the last seconds together. For a friend in London, that's usually 7:00 PM the evening before in New York. Ask whether they plan to be awake.</p>`,
  `<p><strong>You need:</strong> a video call app and a world clock. <strong>Start:</strong> the last few minutes.</p>`,
  `<h2>Ideas for birthday countdowns at work</h2>`,
  `<h3>21. Scheduled channel posts</h3>`,
  `<p>Ask the person first, because not everyone wants their birthday announced. If they're happy with it, write five posts at once and schedule one for each morning. Slack has this built in: on a computer, click the schedule icon next to the send icon; on a phone, tap and hold the send icon. Stick to work-safe material, such as a project they rescued this year or their usual coffee order.</p>`,
  `<p><strong>You need:</strong> Slack or a similar chat app. <strong>Start:</strong> 5 working days before.</p>`,
  `<h3>22. Card relay</h3>`,
  `<p>Put one card in a folder with a list of names. It moves to a new desk every day, people sign and cross themselves off, and on the birthday it lands on the right desk. Leave their age out of it.</p>`,
  `<p><strong>You need:</strong> one card, a folder and a list of names. <strong>Start:</strong> 5 working days before.</p>`,
  `<h2>For a big birthday, or your own</h2>`,
  `<h3>23. A decade a day</h3>`,
  `<p>Give each day to one decade of their life, with a photo or a story from those years. A 40th takes four days and a 50th takes five. Ask a parent, sibling or old school friend for the early ones.</p>`,
  `<p><strong>You need:</strong> photos or stories from each decade. <strong>Start:</strong> one day ahead for each decade.</p>`,
  `<h3>24. A tiny bucket list before the number changes</h3>`,
  `<p>Write down four small things to do while you're still 29, or 49, and do one a week. Keep them small enough to happen: the cafe you always walk past, the swim you keep putting off, the friend you owe a call.</p>`,
  `<p><strong>You need:</strong> a list of four. <strong>Start:</strong> 30 days before.</p>`,
  `<h3>25. One line a day</h3>`,
  `<p>Each evening, write down one good thing from the past year. Go through your photos when you run out. On your birthday you'll have 30 lines to read back.</p>`,
  `<p><strong>You need:</strong> a notebook. <strong>Start:</strong> 30 days before.</p>`,
  `<h2>When to start a birthday countdown</h2>`,
  `<p>The start days here are our suggestions. For small children, stay at a week or less. A study of 3- to 8-year-olds found that children are past 7 before they grasp, as adults do, <a href="https://doi.org/10.1016/j.cogpsych.2016.10.003">how far away words like "last week" are</a>, so "20 more days" may not mean much to a 4-year-old. For older kids, partners and friends, 5 to 14 days is enough. Save 30 days for a cross-off calendar, a big birthday or your own.</p>`,
  `<p>Only three days left? Make a three-ring paper chain (idea 4), give three clues (idea 11) or post three throwback photos (idea 14).</p>`,
  `<h2>Two countdowns, date by date</h2>`,
  `<p><strong>A child turning 5 on Monday, June 14, 2027.</strong> Make a paper chain with seven rings, numbered 7 to 1. Ring 7 comes off at bedtime on Monday, June 7, ring 6 on June 8, and ring 1 on Sunday, June 13. The chain is gone when they wake up on the 14th.</p>`,
  `<p><strong>A friend in London turning 40 on Saturday, April 17, 2027, while you're in New York.</strong> Sit down on April 9 and schedule seven texts, one a day from April 10 to April 16. Set them for 3:00 AM your time and they arrive at 8:00 AM in London. Then call just before 7:00 PM your time on April 16, when it's almost midnight there.</p>`,
  `<h2>Leap days, time zones and missed days</h2>`,
  `<h3>February 29 birthdays</h3>`,
  `<p>2027 has no February 29, so ask which day they celebrate and count back from that. A seven-day countdown starts on February 21 for a February 28 birthday, or on February 22 for March 1. Our countdown page uses February 28 in those years.</p>`,
  `<h3>Time zones</h3>`,
  `<p>Count to midnight where they are. The gap can also move: London is usually five hours ahead of New York, but only four for a short time in March and again in the fall, when the clocks change on different dates.</p>`,
  `<h3>A missed day</h3>`,
  `<p>Open two the next day and carry on. Don't restart the count, or it will end after the birthday.</p>`,
  `<h3>A surprise party</h3>`,
  `<p>Count down to the birthday itself and say nothing about a party. If the party is on another day, a countdown to that date gives it away.</p>`,
  `<h2>Give yourself time to set it up</h2>`,
  `<p>Most of these need you to notice the date a week or two ahead. Our free <a href="/birthday-countdown-app">birthday countdown app</a>, called Circle the date on iPhone and Android, shows the days left for every birthday you save and can remind you a week or more before, in time to fill the envelopes and order the cake. It works on the web too, with no ads. Start with the <a href="/free">free birthday reminder app</a>.</p>`,
  `<h2>Birthday countdown ideas FAQ</h2>`,
  ...DAY19_FAQ.map((item) => `<h3>${item.q}</h3><p>${item.a}</p>`),
  `<p>Want a reminder in time to start? <a href="/signup">Set up free birthday reminders</a>.</p>`,
  `<p>Facts checked against the CPSC, Apple (<a href="https://support.apple.com/guide/iphone/schedule-text-messages-to-send-later-iph5ae9a7be6/ios">Send Later</a>), Google (<a href="https://support.google.com/messages/answer/6089066?hl=en">scheduled texts</a>, <a href="https://support.google.com/photos/answer/6131416">shared albums</a>), Slack (<a href="https://slack.com/help/articles/201457107-Send-and-schedule-messages">scheduled messages</a>), USPS (<a href="https://www.usps.com/ship/mail-shipping-services.htm">US mail</a>, <a href="https://www.usps.com/international/mail-shipping-services.htm">international mail</a>) and the abstracts of the two studies linked above.</p>`,
].join("");

const MARKER = "start with numbered envelopes";

/** The post as the plan wants it (see buildDay15Post). */
export function buildDay19Post(existing: Day9Post | null, now: Date): { next: Day9Next; changes: string[] } {
  const base = existing ?? {};
  const next: Day9Next = {
    title: DAY19_H1,
    slug: DAY19_SLUG,
    metaTitle: DAY19_TITLE,
    excerpt: DAY19_EXCERPT,
    body: base.body?.includes(MARKER) ? base.body : DAY19_BODY,
    status: "published",
    author: base.author?.trim() ? base.author : DAY19_AUTHOR,
    template: base.template || "listicle",
    publishedAt: base.publishedAt && new Date(base.publishedAt) <= now ? new Date(base.publishedAt) : now,
  };
  const changed =
    !existing ||
    (["title", "metaTitle", "excerpt", "body", "status", "author"] as const).some((k) => existing[k] !== next[k]);
  return { next, changes: changed ? [existing ? `Update ${DAY19_PATH}` : `New post at ${DAY19_PATH}`] : [] };
}

/** Point any link at either old post to the new one (not at slugs that only start the same way). */
export function relinkToCountdownIdeas(text: string): string {
  return text.replace(new RegExp(`/blog/(?:${DAY19_OLD_SLUGS.join("|")})(?![A-Za-z0-9-])`, "g"), DAY19_PATH);
}

export const DAY19_FOOTER_LINK: NavLink = {
  id: "f-countdown-ideas-post",
  label: DAY19_LABEL,
  href: DAY19_PATH,
  order: 0,
  visible: true,
  external: false,
};

/** Add the post to a saved footer's "Explore" group, after the Day 18 post. */
export function addCountdownIdeasToFooter(nav: Partial<NavigationConfig>): {
  next: Partial<NavigationConfig>;
  changes: string[];
} {
  const groups = nav.footer?.groups;
  if (!Array.isArray(groups)) return { next: nav, changes: [] };
  const index = groups.findIndex((g) => g.id === "footer-explore" || g.title?.trim().toLowerCase() === "explore");
  if (index < 0 || groups[index].links.some((l) => l.href === DAY19_PATH)) return { next: nav, changes: [] };

  const sorted = [...groups[index].links].sort((a, b) => a.order - b.order);
  const after = sorted.findIndex((l) => l.href === DAY18_PATH);
  sorted.splice(after >= 0 ? after + 1 : sorted.length, 0, DAY19_FOOTER_LINK);
  const links = sorted.map((link, order) => ({ ...link, order }));

  const nextGroups = groups.map((g, i) => (i === index ? { ...g, links } : g));
  return {
    next: { ...nav, footer: { ...nav.footer!, groups: nextGroups } },
    changes: [`Footer "Explore": added "${DAY19_LABEL}" -> ${DAY19_PATH}`],
  };
}
