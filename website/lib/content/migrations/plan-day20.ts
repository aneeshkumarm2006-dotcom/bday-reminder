/**
 * 30-day plan, Day 20: the new "birthday reminder message" post, 40 texts and
 * emails. Same shape as Day 18 (see plan-day18.ts). Scheduling steps come from
 * the Apple, WhatsApp, Google, Microsoft and Slack help pages linked at the
 * end of the body. Every function here is pure and idempotent.
 */
import type { NavigationConfig, NavLink } from "../types";
import { DAY18_PATH } from "./plan-day18";
import type { Day9Next, Day9Post } from "./plan-day9";

export const DAY20_SLUG = "birthday-reminder-message-ideas";
export const DAY20_PATH = `/blog/${DAY20_SLUG}`;

/** The plan's title tag (stored as the post's SEO title). 55 characters. */
export const DAY20_TITLE = "Birthday Reminder Messages: 40 Texts and Emails to Send";

/** The keyword-led H1 (the post's title). */
export const DAY20_H1 = "Birthday reminder message ideas: 40 texts and emails to copy";

/** Meta description (the post excerpt): 140 to 160 characters, contains the keyword. */
export const DAY20_EXCERPT =
  "Copy a birthday reminder message for friends, family, coworkers, clients or a group chat: 40 texts and emails, plus when to send each one and how early.";

export const DAY20_AUTHOR = "Birthday Reminders Editorial Team";

/** Link text used when other pages point here, and the footer label. */
export const DAY20_LINK_TEXT = "birthday reminder message";
export const DAY20_LABEL = "Birthday reminder message";

export const DAY20_FAQ = [
  {
    q: "How do you write a birthday reminder message?",
    a: "Give the date, say what's happening and ask for one thing by a set day. \"Mom's birthday is Sunday, call her before lunch\" is enough.",
  },
  {
    q: "How do I politely remind someone it's my birthday?",
    a: "Send a birthday reminder message with a plan in it instead of a hint: \"My birthday's Saturday, dinner at 7, are you in?\" They get the date and an easy way to answer.",
  },
  {
    q: "How early should you send a birthday reminder text?",
    a: "We'd send it one to two weeks before for a dinner or party, then again the day before. For a phone call, the evening before or that morning is early enough.",
  },
  {
    q: "Can you schedule a birthday reminder message on WhatsApp?",
    a: "Yes, from 10 minutes to 14 days ahead, in one-to-one and group chats. WhatsApp announced it in November 2026 as a gradual rollout, so you may not have it yet. It isn't in WhatsApp Business.",
  },
];

/** The full post body. Marker sentence below makes the migration idempotent. */
export const DAY20_BODY = [
  "<p>A good birthday reminder message goes out before the day and says three things: the date, the plan and what you need back. Here's one for friends: \"My birthday's Saturday, March 20. Dinner at 7, the Thai place on Main Street. Are you in? I'm booking on Wednesday.\"</p>",
  "<p>That's number 1 of the 40 below. They're grouped by who gets them, and every email has a subject line. The names, dates, places and amounts are made up, so swap in your own.</p>",
  "<h2>When to send a birthday reminder message</h2>",
  "<table><thead><tr><th>Who it's for</th><th>Channel</th><th>When we'd send it</th><th>Why</th></tr></thead><tbody>",
  "<tr><td>Friends, about your own birthday</td><td>Text or WhatsApp</td><td>1 to 2 weeks before, then the day before</td><td>They can still keep the evening free</td></tr>",
  "<tr><td>Family, to mail a card</td><td>Email or text</td><td>10 days before</td><td>Time to buy it, plus 1 to 5 days in the mail</td></tr>",
  "<tr><td>Family, to make a call</td><td>Text</td><td>The evening before, or that morning</td><td>There's nothing to prepare</td></tr>",
  "<tr><td>Coworkers, card or collection</td><td>Email or Slack</td><td>1 week before, last call 2 days before</td><td>People are out, or forget to bring cash</td></tr>",
  "<tr><td>Client</td><td>Email</td><td>A few days before to your team, on the day to the client</td><td>Someone has to agree to call or send the card</td></tr>",
  "<tr><td>Group chat, for a party</td><td>The chat itself</td><td>1 week before, then the day before</td><td>Headcount first, address and time second</td></tr>",
  "</tbody></table>",
  "<p>The timings are our suggestion. The 1 to 5 days is what USPS lists for First-Class Mail.</p>",
  "<h2>Birthday reminder messages for friends</h2>",
  "<p>Most of these are about your own birthday. Give people a plan they can say yes or no to, and it won't sound like fishing.</p>",
  "<p><strong>1. One week before, short and plain</strong></p>",
  "<blockquote><p>My birthday's Saturday, March 20. Dinner at 7, the Thai place on Main Street. Are you in? I'm booking on Wednesday.</p></blockquote>",
  "<p><strong>2. Low expectations</strong></p>",
  "<blockquote><p>Public notice: I turn a year older on Friday. There will be cheap wine, one cake and no speeches. My place, 8 pm. Attendance will be noted.</p></blockquote>",
  "<p><strong>3. For the friend who always forgets</strong></p>",
  "<blockquote><p>Before you ask me on the 15th how my birthday was: it's on the 14th. This month. You have now been told. Bring cake and we're even.</p></blockquote>",
  "<p><strong>4. No party, just a call</strong></p>",
  "<blockquote><p>I'm not doing a party this year, but Tuesday's my birthday and I'd love to hear your voice. Are you free for a quick call after 6?</p></blockquote>",
  "<p><strong>5. Birthday party reminder for the day before</strong></p>",
  "<blockquote><p>Tomorrow! 4 pm, 18 Cedar Street, use the side gate. Food's covered, so just bring a folding chair and something cold to drink.</p></blockquote>",
  "<p><strong>6. Still no reply</strong></p>",
  "<blockquote><p>Still need a yes or no from you for Saturday. The restaurant wants a final number by Thursday noon, and a no won't hurt my feelings.</p></blockquote>",
  "<p><strong>7. To a mutual friend, about someone who won't mention it</strong></p>",
  "<blockquote><p>Sam's birthday is Thursday and Sam will never bring it up. I'm taking lunch over at 12:30. Want to come, or just sign the card?</p></blockquote>",
  "<p><strong>8. To their partner, before a surprise</strong></p>",
  "<blockquote><p>Quick check before Friday: does Priya still think it's just dinner for two? We'll all be there by 6:45, so please don't walk in before 7.</p></blockquote>",
  "<p><strong>9. They forgot your birthday</strong></p>",
  "<blockquote><p>So, my birthday was Monday. You missed it, you're forgiven, and you owe me tacos. Is Thursday or Friday better?</p></blockquote>",
  "<p><strong>10. Email: a weekend away for a 40th</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Nina's 40th, May 7 to 9: yes or no by March 31</p><p>Hi all,</p><p>Nina turns 40 on May 8 and we're renting a cabin by the lake, Friday to Sunday. It sleeps eight. Your share is $140 for both nights, due to me by April 10, and we'll split the food once we're there.</p><p>Please reply yes or no by March 31. If you can only make Saturday dinner, tell me that and I'll set a place for you.</p><p>Dana</p></blockquote>",
  "<h2>Birthday reminder messages for family</h2>",
  "<p>In a family, a reminder birthday message is usually about somebody else's day. Say who it is, then ask for one thing: a call, a card, or half the money for the gift.</p>",
  "<p><strong>11. To a sibling, about Mom</strong></p>",
  "<blockquote><p>Mom's birthday is Sunday. Call her before lunch, she's out with Aunt Carol from 1. This is your only warning. Love you.</p></blockquote>",
  "<p><strong>12. To a sibling, splitting a gift</strong></p>",
  "<blockquote><p>Dad's birthday is the 20th and I found the fishing jacket he wanted. It's $90, so $45 each. Send me yours by Friday and I'll order it then.</p></blockquote>",
  "<p><strong>13. To a grandparent, about your child</strong></p>",
  "<blockquote><p>Theo turns 5 on the 22nd. He's in size 6 now, and all he talks about is diggers. A digger book would make his week.</p></blockquote>",
  "<p><strong>14. To a teenager, about Grandma</strong></p>",
  "<blockquote><p>It's Grandma's birthday. Call her after school, don't text. Five minutes is plenty. Ask about the garden and she'll do the talking.</p></blockquote>",
  "<p><strong>15. To your spouse, about your side</strong></p>",
  "<blockquote><p>My brother's birthday is Thursday. I'll get the card if you pick up a bottle of something on your way home tomorrow. Deal?</p></blockquote>",
  "<p><strong>16. Kids' birthday party reminder, to a guest's parents</strong></p>",
  "<blockquote><p>Hi, it's Jo, Maya's mom. Maya's party is Saturday, 2 pm at ours, pickup at 4. It's pizza and cake. Does Eli have any allergies?</p></blockquote>",
  "<p><strong>17. Email: cards in the mail for an 80th</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Grandpa turns 80 on June 12: mail your card by June 5</p><p>Hi everyone,</p><p>Grandpa's 80th is Saturday, June 12, and we want him to open a stack of cards at breakfast. Please get yours in the mail by June 5, or sooner if you're outside the US.</p><p>Skip the printed verse if you can. Write down one thing you remember doing with him. He's still on Birch Lane, and I'll send the full address to anyone who needs it.</p><p>Love, Ruth</p></blockquote>",
  "<p><strong>18. Email: the next three birthdays</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Three family birthdays in April</p><p>Hi all, three are coming up, so nobody gets to say they didn't know:</p><ul><li>April 4: Aunt Carol. She'd like a phone call.</li><li>April 17: Leah turns 9. Party at ours, 2 pm.</li><li>April 29: Uncle Ray. No gifts, and he means it, but he'd love visitors.</li></ul><p>Could one of you make Ray's cake? First to reply gets the job.</p><p>Ruth</p></blockquote>",
  "<p>Is one of the kids asking every morning how many days are left? Try one of these <a href=\"/blog/birthday-countdown-ideas\">birthday countdown ideas</a>.</p>",
  "<h2>Texts and emails for coworkers</h2>",
  "<p>Tell people where the card is and when you need it back, and make any collection optional. Leave the person's age out.</p>",
  "<p><strong>19. Email: sign the card</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Please sign Priya's card by Thursday noon</p><p>Hi all,</p><p>Priya's birthday is Friday. The card is in the blue folder on Marcus's desk. Sign it by noon on Thursday and put it back in the folder, because she walks past that desk about ten times a day.</p><p>Thanks, Elena</p></blockquote>",
  "<p><strong>20. Email: an optional collection</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Optional: gift for Marcus, closes Wednesday at 5</p><p>Hi everyone,</p><p>Marcus's birthday is next Friday and a few of us are getting him a gift card for the bike shop. If you'd like to chip in, bring it to my desk by 5 pm on Wednesday.</p><p>There's no set amount, and I won't tell anyone who gave what. The card goes around on Thursday, and signing it is free.</p><p>Elena</p></blockquote>",
  "<p><strong>21. Email: last call</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Last call for Marcus's gift: 5 pm today</p><p>I'm buying the gift card tonight. If you meant to chip in and forgot, I'm at my desk until 5. If you'd rather not, you can delete this in peace.</p><p>Elena</p></blockquote>",
  "<p><strong>22. Email: a private heads-up to a manager</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Elena's birthday is next Tuesday</p><p>Hi Tom,</p><p>Just for you: Elena's birthday is Tuesday. You have your one-to-one with her that morning, which would be a good time to say it in person. She doesn't like a fuss, so I'd skip the team call.</p><p>Do you want a card on your desk by Monday? I can pick one up.</p><p>Sofia</p></blockquote>",
  "<p><strong>23. Email: cake at 3, keep it quiet</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Cake for Dev, Thursday at 3 pm, Room 4 (Dev doesn't know)</p><p>Hi all,</p><p>We're having cake for Dev on Thursday at 3 pm in Room 4. The calendar says \"budget review\", so please play along. I've left Dev off this email. Don't forward it.</p><p>Be there at 2:55. You'll be back at your desk by 3:20.</p><p>Marcus</p></blockquote>",
  "<p><strong>24. Slack: cover for us</strong></p>",
  "<blockquote><p>Can you cover the front desk from 2:45 to 3:15 on Thursday? We're setting up Dev's cake in Room 4. I'll save you a corner piece.</p></blockquote>",
  "<p><strong>25. Slack: a video from a remote team</strong></p>",
  "<blockquote><p>Priya's birthday is Friday and we're making a video. Record ten seconds on your phone and send it to me by Wednesday. Pajamas are fine.</p></blockquote>",
  "<p><strong>26. Slack: your own birthday, no fuss</strong></p>",
  "<blockquote><p>It's my birthday tomorrow, so I'm bringing pastries. They'll be by the printer at 9. No singing, please. Do you want almond or plain?</p></blockquote>",
  "<h2>Client birthday messages</h2>",
  "<p>Start inside your own team, so the client hears from one person and not three. Then keep the note to the client short, with nothing to sell in it.</p>",
  "<p><strong>27. Email: who's calling the client?</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Ms. Okafor's birthday is Friday: who's calling?</p><p>Hi both,</p><p>Ms. Okafor's birthday is Friday, and one of us should call. Jon, you spoke to her last, so I'd suggest you, before 11. Please leave the renewal out of it. That can wait until Monday.</p><p>Can you confirm by Wednesday?</p><p>Grace</p></blockquote>",
  "<p><strong>28. Email: mail the card today</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Card for Mr. Alvarez, to go out today</p><p>Hi Ben,</p><p>Could you mail the card on my desk to Mr. Alvarez today? His birthday is next Wednesday. Check the address against their last invoice first, because they moved offices in the fall. The card is signed and only needs a stamp.</p><p>Thank you, Grace</p></blockquote>",
  "<p><strong>29. Email: to the client, on the day</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Happy birthday, Ms. Okafor</p><p>Dear Ms. Okafor,</p><p>Happy birthday from Jon, Ben and me. I hope today has a long lunch in it and no meetings after. This one doesn't need a reply.</p><p>Warmly, Grace Lin</p></blockquote>",
  "<p><strong>30. Text: to a client you already text</strong></p>",
  "<blockquote><p>Happy birthday, Daniel, and I hope somebody else is cooking tonight. Grace at the framing shop</p></blockquote>",
  "<p><strong>31. Email: a few days early, because you'll be away</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Happy birthday for Tuesday, Daniel</p><p>Hi Daniel,</p><p>Your birthday is Tuesday and I'll be on a plane, so I'm saying it now: happy birthday. I hope you get that hike in.</p><p>I'm back on Thursday. If you need anything before then, Ben has your file and is in all week.</p><p>Best, Grace</p></blockquote>",
  "<p><strong>32. Email: to the client's assistant, about a delivery</strong></p>",
  "<blockquote><p><strong>Subject:</strong> Is the office open on Friday for a small delivery?</p><p>Hello Tessa,</p><p>We'd like to send Ms. Okafor something small for her birthday on Friday. Will she be in, and is there someone at the front desk before noon? If she's working from home that day, we can deliver on Thursday.</p><p>If you have a rule about gifts, tell me and we'll send a card. Please don't mention it to her.</p><p>Thank you, Grace Lin</p></blockquote>",
  "<h2>Group chat birthday reminder texts</h2>",
  "<p>A group chat buries things fast. Put the day first and end with something people can answer in one word.</p>",
  "<p><strong>33. Headcount for Saturday</strong></p>",
  "<blockquote><p>Birthday dinner, Saturday, March 20 at 7. Reply with a number: 0, 1 or 2 of you. I'm giving the restaurant the total at noon on Wednesday.</p></blockquote>",
  "<p><strong>34. A new chat for a surprise</strong></p>",
  "<blockquote><p>New chat, no Sam in it. The surprise is Friday at 6. Before you post, check you're in this one and not the old one. Who can bring ice?</p></blockquote>",
  "<p><strong>35. The day before the party</strong></p>",
  "<blockquote><p>Tomorrow, 5 pm, 18 Cedar Street. Park on Hill Road, the driveway's full. Nina has the cake, Omar has the candles. Who has a lighter?</p></blockquote>",
  "<p><strong>36. Siblings, sharing out the calls</strong></p>",
  "<blockquote><p>Dad's 70th is Sunday. Let's not all call at 9 and then leave him with a quiet day. I'll take 9. Who wants noon, 3 and 6?</p></blockquote>",
  "<p><strong>37. Parents of the party guests</strong></p>",
  "<blockquote><p>Rosa's party is Sunday at the trampoline place on Route 9. Drop-off 10, pickup noon. Socks are a must. Reply \"staying\" if you're staying.</p></blockquote>",
  "<p><strong>38. A chat across time zones</strong></p>",
  "<blockquote><p>Lena's birthday is tomorrow and she's in Los Angeles. 9 am in New York is 6 am for her, so no calls before noon Eastern. Let her sleep.</p></blockquote>",
  "<p><strong>39. The team or the club</strong></p>",
  "<blockquote><p>It's Leo's birthday on Friday, so Leo pays for nothing after practice. First round's mine. Who's got the second?</p></blockquote>",
  "<p><strong>40. The monthly roundup</strong></p>",
  "<blockquote><p>October birthdays in this chat: Omar on the 2nd, Jess on the 11th, Kofi on the 27th. One cake for all three on the 15th. Who's baking?</p></blockquote>",
  "<h2>How to schedule a birthday reminder text or email</h2>",
  "<p>Write it while you're thinking of it and let your phone or inbox send it on the right day.</p>",
  "<table><thead><tr><th>App</th><th>What to do</th><th>Good to know</th></tr></thead><tbody>",
  "<tr><td>Messages on iPhone</td><td>Open the conversation, tap the plus button, tap Send Later, pick a time</td><td>Up to 14 days ahead, and only with iMessage</td></tr>",
  "<tr><td>WhatsApp</td><td>Press and hold the send button, pick the date and time</td><td>10 minutes to 14 days ahead, in one-to-one and group chats</td></tr>",
  "<tr><td>Google Messages on Android</td><td>Touch and hold Send, choose a time, tap Send</td><td>If your phone is offline at that time, it sends when you reconnect</td></tr>",
  "<tr><td>Gmail</td><td>Click the arrow next to Send, then Schedule send</td><td>Uses the time zone you schedule in</td></tr>",
  "<tr><td>Outlook</td><td>Open the dropdown next to Send, then Schedule send</td><td>In new Outlook, Outlook on the web and Outlook.com. New Outlook can't do it for IMAP or POP accounts</td></tr>",
  "<tr><td>Slack</td><td>Click the schedule icon next to send. On a phone, tap and hold the paper plane</td><td>Handy for numbers 24 to 26</td></tr>",
  "</tbody></table>",
  "<p>Don't see it in WhatsApp? The company announced scheduled messages on November 25, 2026, and said they would roll out over the following weeks. WhatsApp Business doesn't have them.</p>",
  "<h2>Two reminders, date by date</h2>",
  "<p><strong>Cards for Grandpa.</strong> His birthday is Saturday, June 12, 2027. Send number 17 on June 2, ten days before, and ask for cards in the mail by June 5. That leaves a week for a delivery USPS lists at 1 to 5 days. Write to anyone outside the US well before June 2, because the 1 to 5 days is for US mail only.</p>",
  "<p><strong>Your own dinner.</strong> It's on Saturday, March 20, 2027. On March 13, post number 33 in the group chat. While you're there, schedule a day-before message like number 35 for Friday, March 19 at 5 pm. That's six days ahead, inside WhatsApp's 14.</p>",
  "<h2>Before you press send</h2>",
  "<h3>February 29 birthdays</h3>",
  "<p>There's no February 29 in 2027. Ask the person whether they celebrate on February 28 or March 1, then put that date in the message.</p>",
  "<h3>Time zones</h3>",
  "<p>An email you schedule in Gmail for 9 am in New York arrives at 6 am in Los Angeles. Pick the hour that suits the person reading it, and write the zone next to any start time.</p>",
  "<h3>Group chats</h3>",
  "<p>Check that the birthday person isn't in the chat before you schedule a surprise. In WhatsApp, anyone who joins the group after you schedule a message won't see it, so tell late arrivals yourself.</p>",
  "<h3>Long texts</h3>",
  "<p>Each text above is under 160 characters, the most a single SMS holds. Add an emoji or a curly quote and, according to Twilio's docs, the limit drops to 70. Past that, the text is split into parts.</p>",
  "<h2>Get reminded in time to send it</h2>",
  "<p>Most of these messages only work if you remember before the day. Our <a href=\"/free\">free birthday reminder app</a> tells you first: a week before and on the day at 9:00 AM unless you change it, as a push notification and in the app's own feed, and by email if you turn it on. The app reminds you, not the other person, so you still press send. You can change the timing for one person, with more notice for a grandfather who needs a card than for a friend who needs a text.</p>",
  "<p>There's more on <a href=\"/birthday-email-reminders\">birthday email reminders</a> if you live in your inbox. The <a href=\"/birthday-countdown-app\">birthday countdown app</a> puts the nearest birthday at the top. Relatives can add the dates they know to a shared <a href=\"/family-birthday-calendar\">family birthday calendar</a>.</p>",
  "<h2>Birthday reminder message FAQ</h2>",
  ...DAY20_FAQ.map((item) => `<h3>${item.q}</h3><p>${item.a}</p>`),
  "<p><a href=\"/signup\">Set up free birthday reminders</a> and you'll hear about the next one in time.</p>",
  "<p>Scheduling steps checked against the help pages for <a href=\"https://support.apple.com/guide/iphone/schedule-text-messages-to-send-later-iph5ae9a7be6/ios\">iPhone Messages</a>, <a href=\"https://blog.whatsapp.com/say-it-at-the-right-time-with-scheduled-messages\">WhatsApp</a> (and its <a href=\"https://faq.whatsapp.com/26520821867570209/\">FAQ</a>), <a href=\"https://support.google.com/messages/answer/10456318?hl=en\">Google Messages</a>, <a href=\"https://support.google.com/mail/answer/9214606?hl=en&amp;co=GENIE.Platform%3DDesktop\">Gmail</a>, <a href=\"https://support.microsoft.com/en-us/outlook/mail/delay-or-schedule-sending-email-messages-in-outlook\">Outlook</a> and <a href=\"https://slack.com/help/articles/201457107-Send-schedule-and-draft-messages\">Slack</a>. Mail times are from <a href=\"https://www.usps.com/ship/first-class-mail.htm\">USPS</a>, and SMS length is from <a href=\"https://www.twilio.com/docs/glossary/what-sms-character-limit\">Twilio</a>.</p>",
].join("");

const MARKER = "says three things: the date, the plan and what you need back";

/** The post as the plan wants it (see buildDay15Post). */
export function buildDay20Post(existing: Day9Post | null, now: Date): { next: Day9Next; changes: string[] } {
  const base = existing ?? {};
  const next: Day9Next = {
    title: DAY20_H1,
    slug: DAY20_SLUG,
    metaTitle: DAY20_TITLE,
    excerpt: DAY20_EXCERPT,
    body: base.body?.includes(MARKER) ? base.body : DAY20_BODY,
    status: "published",
    author: base.author?.trim() ? base.author : DAY20_AUTHOR,
    template: base.template || "listicle",
    publishedAt: base.publishedAt && new Date(base.publishedAt) <= now ? new Date(base.publishedAt) : now,
  };
  const changed =
    !existing ||
    (["title", "metaTitle", "excerpt", "body", "status", "author"] as const).some((k) => existing[k] !== next[k]);
  return { next, changes: changed ? [existing ? `Update ${DAY20_PATH}` : `New post at ${DAY20_PATH}`] : [] };
}

export const DAY20_FOOTER_LINK: NavLink = {
  id: "f-reminder-message-post",
  label: DAY20_LABEL,
  href: DAY20_PATH,
  order: 0,
  visible: true,
  external: false,
};

/** Add the post to a saved footer's "Explore" group, after the Day 19 post (or Day 18's). */
export function addReminderMessagePostToFooter(nav: Partial<NavigationConfig>): {
  next: Partial<NavigationConfig>;
  changes: string[];
} {
  const groups = nav.footer?.groups;
  if (!Array.isArray(groups)) return { next: nav, changes: [] };
  const index = groups.findIndex((g) => g.id === "footer-explore" || g.title?.trim().toLowerCase() === "explore");
  if (index < 0 || groups[index].links.some((l) => l.href === DAY20_PATH)) return { next: nav, changes: [] };

  const sorted = [...groups[index].links].sort((a, b) => a.order - b.order);
  const day19 = sorted.findIndex((l) => l.href === "/blog/birthday-countdown-ideas");
  const after = day19 >= 0 ? day19 : sorted.findIndex((l) => l.href === DAY18_PATH);
  sorted.splice(after >= 0 ? after + 1 : sorted.length, 0, DAY20_FOOTER_LINK);
  const links = sorted.map((link, order) => ({ ...link, order }));

  const nextGroups = groups.map((g, i) => (i === index ? { ...g, links } : g));
  return {
    next: { ...nav, footer: { ...nav.footer!, groups: nextGroups } },
    changes: [`Footer "Explore": added "${DAY20_LABEL}" -> ${DAY20_PATH}`],
  };
}
