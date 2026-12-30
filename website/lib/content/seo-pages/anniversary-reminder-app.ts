import type { SeoLandingPageSource } from "./types";

/** Day 21: the table under the hero. */
export const ANNIVERSARY_GLANCE_GROUP = {
  id: "group-anniversary-glance",
  kind: "blocks" as const,
  visible: true,
  heading: "The app at a glance",
  sub: "",
  background: "none" as const,
  blocks: [
    {
      id: "block-anniversary-glance",
      type: "comparisonTable" as const,
      heading: "",
      columns: ["Feature", "In this app"],
      rows: [
        { id: "glance-price", cells: ["Price", "Free, with no ads and no paid tier"] },
        { id: "glance-platforms", cells: ["Works on", "iPhone (iOS 16.4 or later), Android and the web"] },
        { id: "glance-dates", cells: ["Dates you can save", "Wedding, dating and work anniversaries, or any yearly date you name yourself"] },
        { id: "glance-when", cells: ["When it reminds you", "A week before and on the day, at 9:00 AM, unless you change it"] },
        { id: "glance-channels", cells: ["How it reaches you", "Push notification, email or the in-app feed"] },
        { id: "glance-milestones", cells: ["Milestone years", "Every fifth year, the reminder gives the number (10th, 25th, 50th), if you save the year"] },
      ],
    },
  ],
};

export const ANNIVERSARY_IPHONE_HEADING = "Anniversary reminders on iPhone";

export const ANNIVERSARY_IPHONE_GROUP = {
  id: "group-anniversary-iphone",
  kind: "blocks" as const,
  visible: true,
  heading: ANNIVERSARY_IPHONE_HEADING,
  sub: "",
  background: "none" as const,
  blocks: [
    {
      id: "block-anniversary-iphone",
      type: "richText" as const,
      html: [
        "<p>Anniversary reminders on iPhone can come from our app or from two apps you already have. The right one depends on how many dates you have to keep.</p>",
        "<h3>Circle the date, for more than a couple of dates</h3>",
        "<p>You choose once how far ahead you want to hear, and every anniversary you save follows it. You can share a list with family, including anyone on Android. Allow notifications when your iPhone asks, or nothing will pop up. Importing your iPhone contacts brings in birthdays only, so add the anniversaries by hand. The widget and the import steps are on our <a href=\"/ios\">birthday app for iPhone</a> page.</p>",
        "<h3>Apple Reminders, for a single date</h3>",
        "<p>If your own wedding anniversary is the only one you need, the Reminders app is enough.</p>",
        "<ol><li>Add a reminder and tap the Edit Details button.</li><li>Turn on Date and pick your next anniversary.</li><li>Tap Repeat and choose once a year.</li><li>Tap Early Reminder and choose how far ahead you want to hear.</li></ol>",
        "<p>With a date and no time, the notification comes at 9:00 AM by default.</p>",
        "<h3>Apple Calendar, if you check it every day</h3>",
        "<p>Add the anniversary as an event, tap it, then tap Edit. Tap Alert and choose when to be reminded. The event also has to repeat every year, or you'll only hear about it once. If you can't find the repeat setting, use Apple Reminders instead. The Birthdays calendar shows birthdays from Contacts, so add anniversaries yourself. For the birthdays, see <a href=\"/blog/how-to-add-birthdays-to-iphone-calendar\">how to add birthdays on iPhone calendar</a>.</p>",
        "<p>Steps checked against Apple Support: <a href=\"https://support.apple.com/guide/iphone/add-details-iphec7a1de82/ios\">repeats and early reminders</a>, <a href=\"https://support.apple.com/en-us/102484\">using Reminders</a>, <a href=\"https://support.apple.com/guide/iphone/create-and-edit-events-in-calendar-iph3d110f84/ios\">calendar alerts</a> and <a href=\"https://support.apple.com/guide/iphone/use-multiple-calendars-iph3d1110d4/ios\">the Birthdays calendar</a>.</p>",
      ].join(""),
    },
  ],
};

export const ANNIVERSARY_EXAMPLES_GROUP = {
  id: "group-anniversary-examples",
  kind: "blocks" as const,
  visible: true,
  heading: "When your reminders arrive",
  sub: "",
  background: "none" as const,
  blocks: [
    {
      id: "block-anniversary-examples",
      type: "richText" as const,
      html: [
        "<p>These examples use the settings a new account starts with.</p>",
        "<h3>Your parents' 25th</h3>",
        "<p>They married on June 20, 2002, and you saved that date, year included, on your mom's profile. You get a reminder at 9:00 AM on June 13, 2027 and another on June 20. Both say it's her 25th anniversary, and the first leaves you a week to book a table.</p>",
        "<h3>Sam's five years at work</h3>",
        "<p>Sam started on April 5, 2022. Save it as an anniversary, and on March 29 and April 5, 2027 you hear that it's Sam's 5th. Want the reminder to say \"work anniversary\"? Choose Custom and type that as the name.</p>",
        "<h3>A wedding on February 29</h3>",
        "<p>In years with no leap day, the app uses February 28. A couple who married on February 29, 2020 would come up on February 21 and February 28 in 2027.</p>",
        "<h3>Couples, travel and late additions</h3>",
        "<p>Save a couple's anniversary on one partner only, or you'll get every reminder twice. Reminders arrive in your local time, and after a flight they switch to the new time zone once you open the app. If you add a date three days before it happens, you've missed the week-ahead reminder, but the one on the day still comes.</p>",
        "<p>If you like watching the days tick down, the same app works as a <a href=\"/birthday-countdown-app\">birthday countdown app</a>. On a Pixel or Galaxy, start with the <a href=\"/android\">birthday reminder app for Android</a>. For what's included, see our <a href=\"/free\">free birthday reminder app</a> page.</p>",
      ].join(""),
    },
  ],
};

/**
 * Targets the "anniversary reminder app" cluster, the one query in the set that
 * isn't about birthdays. An anniversary is a date to plan for, so every section
 * argues lead time first and breadth second (weddings, work, adoption days,
 * pets), and leaves countdowns to /birthday-countdown-app.
 *
 * Claims that must stay true to the product:
 *   - milestone years are every fifth year and need a saved year
 *     (`isMilestoneYear` in backend/src/lib/dates.ts);
 *   - channels are push, email and the in-app feed: no greeting button;
 *   - reminders follow the new time zone only once the app is opened.
 *
 * 30-day plan, Day 21: the three exported groups are the new H2s, shared with
 * the build step that puts them into a layout saved in /seoteam.
 */
export const anniversaryReminderAppPage: SeoLandingPageSource = {
  slug: "anniversary-reminder-app",
  label: "Anniversary reminder app",
  blurb:
    "Wedding, dating, and work anniversaries, reminded far enough ahead to plan something.",
  title: "Anniversary Reminder App: Free for iPhone & Android",
  description:
    "A free anniversary reminder app for iPhone, Android and the web. Save wedding, dating and work anniversaries and get reminded a week ahead and on the day.",
  keywords: [
    "anniversary reminder app",
    "anniversary reminder app for iphone",
    "birthday and anniversary reminder app",
    "wedding anniversary reminder",
    "work anniversary reminder",
  ],
  hero: {
    badge: "Anniversaries, alongside the birthdays",
    heading: "Anniversary reminder app",
    tagline: "Hear about it a week early, while you can still book something",
    subheading:
      "Birthday Reminders is a free anniversary reminder app for iPhone, Android and the web. Save a wedding, dating or work anniversary once, and every year you get a reminder a week ahead and another on the day. On your phone, the app is called Circle the date.",
    primaryCta: { label: "Start for free", href: "/signup" },
    footnote: "Free on web, iOS, and Android. No ads, no paid tier.",
    visuals: ["app", "reminder"],
  },
  photo: {
    imageUrl:
      "https://res.cloudinary.com/de26l2h0a/image/upload/v1789056775/circlethedate-blog/anniversary-reminder-app-photographing-a-gift.webp",
    imageAlt:
      "Two hands photographing a ribbon-wrapped gift with a phone, the kind of date an anniversary reminder app keeps track of",
    caption:
      "Anniversaries get the same treatment as birthdays here: reminded early enough that you can still do something about it.",
    width: 2000,
    height: 1333,
  },
  contrast: {
    headingParts: {
      lead: "A reminder on",
      muted: "the morning itself",
      mid: " is often",
      accent: "too late",
      tail: "to book dinner",
    },
    body: "You know your own wedding date. The trouble starts when you remember it at eight in the morning, with nothing booked and a full day of work ahead. With a week's notice you can still get a table or put a card in the mail.",
  },
  features: {
    heading: "Birthdays and anniversaries in one list",
    sub: "Add an anniversary to someone's profile, next to their birthday, and it comes back every year.",
    rows: [
      {
        id: "row-every-anniversary",
        icon: "Heart",
        eyebrow: "More than weddings",
        title: "One list for every kind of anniversary",
        body: "Save your parents' wedding, the day you met your partner, a coworker's start date or the day the dog came home. They sit in the same list as the birthdays, with the closest date at the top.",
        points: [
          "Pick Anniversary, or pick Custom and name the date yourself",
          "Pets get their own profiles, so adoption days fit too",
          "No cap on how many people you add",
        ],
        preview: "app",
      },
      {
        id: "row-lead-time",
        icon: "Bell",
        eyebrow: "Enough warning to act on",
        title: "Reminders while there's still time",
        body: "A new account reminds you a week before and on the day. In Settings you can change that to 1 day, 3 days, 2 weeks or your own number of days, up to 365, and keep several on at once.",
        points: [
          "One setting for the days ahead covers every anniversary you save",
          "The time of day can be different for one anniversary, and on a shared list that time applies to everyone",
          "Push and the in-app feed are on from the start, and you can turn on email",
        ],
        preview: "reminder",
      },
      {
        id: "row-widget",
        icon: "Smartphone",
        eyebrow: "On your home screen",
        title: "A widget with your next three dates",
        body: "Birthdays and anniversaries share the widget, so you see the wedding date coming without opening the app.",
        points: [
          "Name, date and days left, with anniversaries labeled",
          "Medium or large on iPhone, resizable on Android",
          "Tap a name to open that person's profile",
        ],
        preview: "widget",
      },
    ],
    cards: [
      {
        id: "card-milestone",
        icon: "Award",
        title: "Milestone years get called out",
        body: "Before a 25th, the reminder reads \"Emma's 25th anniversary is in 7 days.\" Before a 24th, it's just \"Emma's anniversary is in 7 days.\"",
        points: [
          "Works for every fifth year: 5th, 10th, 15th and so on",
          "Needs the year, because the app counts from it",
        ],
      },
      {
        id: "card-shared",
        icon: "Users",
        title: "Share the date with family",
        body: "Invite your partner, a sibling or your parents to a shared list. Everyone can add and edit dates, and each person chooses how far ahead they're told.",
        points: [],
      },
      {
        id: "card-calendar-sync",
        icon: "CalendarDays",
        title: "See it in your own calendar",
        body: "Subscribe once from Apple Calendar, Google Calendar or Outlook, and the anniversaries you save show up there too. The calendar updates as you add or change people.",
        points: [],
      },
      {
        id: "card-snooze",
        icon: "Clock",
        title: "Snooze it until you can deal with it",
        body: "If a reminder lands in the middle of a meeting, snooze it for 1 hour, 4 hours or until tomorrow. Once the flowers are ordered, mark it as done.",
        points: [],
      },
    ],
  },
  howItWorks: {
    heading: "Add an anniversary in three steps",
    steps: [
      {
        id: "step-add",
        offset: -7,
        title: "Add the person and the date",
        body: "Enter their name and birthday, then tap Add event under Other dates. Anniversary is already selected, so fill in the month and day, plus the year if you know it. Tap Add event again to confirm, then save the person. Every date belongs to a person, so you'll need their birthday too, at least the month and day. For your own anniversary, add your partner.",
      },
      {
        id: "step-remind",
        offset: -1,
        title: "Check when you'll be reminded",
        body: "Keep the week-ahead and day-of reminders, or open Settings and choose how many days ahead you want to hear.",
      },
      {
        id: "step-day-of",
        offset: 0,
        title: "Get the reminder on the day",
        body: "It says whose day it is and, in a milestone year, which one: \"It's Emma's 25th anniversary today.\"",
      },
    ],
  },
  faq: {
    heading: "Anniversary reminder app FAQ",
    sub: "Short answers before you install.",
    items: [
      {
        id: "faq-7",
        q: "Is there a free anniversary reminder app?",
        a: "Yes. Circle the date is free on iPhone and Android, with no ads and no paid tier, and so is the web version, Birthday Reminders.",
      },
      {
        id: "faq-iphone",
        q: "What is a good anniversary reminder app for iPhone?",
        a: "Look for one that repeats every year, warns you days ahead and has a home screen widget. Circle the date does all three and needs iOS 16.4 or later. For a single date, Apple's own Reminders app will do.",
      },
      {
        id: "faq-iphone-steps",
        q: "How do I set an anniversary reminder on my iPhone?",
        a: "In Circle the date, enter the person's name and birthday, then tap Add event. Leave the type on Anniversary, enter the date, tap Add event again and save the person. In Apple's Reminders app, add a reminder with a date, then set Repeat and Early Reminder.",
      },
      {
        id: "faq-2",
        q: "Is there a birthday and anniversary reminder app that keeps both together?",
        a: "Yes. Circle the date keeps both in one list, and both start with the same reminders: a week before and on the day. Each anniversary sits on a person's profile, next to their birthday.",
      },
      {
        id: "faq-4",
        q: "Can I track work anniversaries too?",
        a: "Yes. Save the start date as an anniversary, or choose Custom and call it a work anniversary. Add the year if you want the 5th or 10th called out.",
      },
    ],
  },
  cta: {
    heading: "Put every anniversary in one place",
    body: "Start with the next one coming up. It's free, with no card to enter and nothing to upgrade to later.",
    ctaLabel: "Start for free",
    ctaHref: "/signup",
    footnote: "",
  },
  layout: [
    { id: "slot-hero", kind: "section", section: "hero", visible: true },
    ANNIVERSARY_GLANCE_GROUP,
    { id: "slot-contrast", kind: "section", section: "contrast", visible: true },
    { id: "slot-photo", kind: "section", section: "photo", visible: true },
    { id: "slot-features", kind: "section", section: "features", visible: true },
    ANNIVERSARY_IPHONE_GROUP,
    ANNIVERSARY_EXAMPLES_GROUP,
    { id: "slot-howItWorks", kind: "section", section: "howItWorks", visible: true },
    { id: "slot-faq", kind: "section", section: "faq", visible: true },
    { id: "slot-related", kind: "section", section: "related", visible: true },
    { id: "slot-cta", kind: "section", section: "cta", visible: true },
  ],
};
