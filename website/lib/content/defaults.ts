/**
 * Every piece of copy the admin panel can override, lifted verbatim from the
 * code that used to hardcode it (`app/(marketing)/page.tsx`, `app/layout.tsx`,
 * `lib/site.ts`, `components/site-footer.tsx`, the legal pages).
 *
 * These constants — not the database — are what the public site renders when
 * `MONGODB_URI` is unset, the connection fails, or a field was never filled in.
 * Keeping them typed and complete is what makes the "no DB configured" build
 * pixel-identical to the pre-admin site.
 */
import { siteConfig, navLinks } from "@/lib/site";

import {
  COUNTDOWN_DESCRIPTION,
  COUNTDOWN_KEYWORDS,
  COUNTDOWN_LABEL,
  COUNTDOWN_PATH,
  COUNTDOWN_TITLE,
} from "./birthday-countdown-page";
import {
  HALF_DESCRIPTION,
  HALF_KEYWORDS,
  HALF_LABEL,
  HALF_PATH,
  HALF_TITLE,
} from "./half-birthday-page";
import {
  LIST_DESCRIPTION,
  LIST_KEYWORDS,
  LIST_LABEL,
  LIST_PATH,
  LIST_TITLE,
} from "./birthday-list-template-page";
import {
  CAL_DESCRIPTION,
  CAL_KEYWORDS,
  CAL_LABEL,
  CAL_PATH,
  CAL_TITLE,
} from "./birthday-calendar-template-page";
import {
  EMAIL_DESCRIPTION,
  EMAIL_KEYWORDS,
  EMAIL_LABEL,
  EMAIL_PATH,
  EMAIL_TITLE,
} from "./birthday-email-reminders-page";
import {
  ANDROID_DESCRIPTION,
  ANDROID_KEYWORDS,
  ANDROID_LABEL,
  ANDROID_PATH,
  ANDROID_TITLE,
} from "./android-page";
import { IOS_DESCRIPTION, IOS_KEYWORDS, IOS_LABEL, IOS_PATH, IOS_TITLE } from "./ios-page";
import { DAY15_LABEL, DAY15_PATH } from "./migrations/plan-day15";
import { DAY16_LABEL, DAY16_PATH } from "./migrations/plan-day16";
import { DAY17_LABEL, DAY17_PATH } from "./migrations/plan-day17";
import { DAY18_LABEL, DAY18_PATH } from "./migrations/plan-day18";
import { DAY19_LABEL, DAY19_PATH } from "./migrations/plan-day19";
import { DAY20_LABEL, DAY20_PATH } from "./migrations/plan-day20";
import { DAY22_LABEL, DAY22_PATH } from "./migrations/plan-day22";
import { SEO_LANDING_PAGES } from "./seo-pages";
import type {
  BuiltInPages,
  LandingSection,
  LandingVariant,
  LegalDoc,
  LegalDocKey,
  NavigationConfig,
  PageMeta,
  SectionType,
  SiteSettings,
} from "./types";

/** GA4 measurement ID that used to live in `app/layout.tsx`. */
export const DEFAULT_GA_MEASUREMENT_ID = "G-SFK13RXJQR";

/** Microsoft Clarity project for birthdayreminders.us. */
export const DEFAULT_CLARITY_PROJECT_ID = "zcll4egsnf";

/** Google Search Console verification token from `app/layout.tsx`. */
export const DEFAULT_GOOGLE_VERIFICATION =
  "xwM26jsFYgHe7X5juAC2xRjQJxjFQUyNrA0udEjiD74";

export const DEFAULT_SETTINGS: SiteSettings = {
  identity: {
    name: siteConfig.name,
    tagline: siteConfig.tagline,
    description: siteConfig.description,
    contactEmail: siteConfig.contactEmail,
  },
  // No logo file by default: the wordmark is the drawn ring plus the site name,
  // which is what shipped. Uploading one replaces it without a code change.
  brand: {
    logoUrl: "",
    logoDarkUrl: "",
    logoAlt: "",
    logoHeight: 28,
    showRing: true,
    showWordmark: true,
    wordmark: "",
    faviconUrl: "",
  },
  // Empty colours and a zero radius mean "use the tokens in globals.css" — the
  // marketing shell only emits a custom property for a value that is actually set.
  appearance: {
    accent: "",
    accentDark: "",
    radius: 0,
    defaultTheme: "system",
    showThemeToggle: true,
    animations: true,
  },
  // Both apps (Circle the date) are live. A store with `enabled: false` or no
  // URL falls back to a "Coming soon to…" chip.
  appStores: {
    appStore: {
      enabled: true,
      url: "https://apps.apple.com/us/app/circle-the-date/id6804632200",
      label: "App Store",
      eyebrow: "Download on the",
    },
    googlePlay: {
      enabled: true,
      url: "https://play.google.com/store/apps/details?id=com.circlethedate.app",
      label: "Google Play",
      eyebrow: "GET IT ON",
    },
  },
  // The sample data in the rendered product shots. Lifted verbatim from what
  // `components/app-preview.tsx` used to hardcode, so the demo is unchanged
  // until someone edits it.
  productDemo: {
    feedTitle: "Upcoming",
    thisWeekLabel: "This week",
    thisMonthLabel: "This month",
    todayLabel: "Today",
    inDaysLabel: "in {n} days",
    rows: [
      { id: "demo-1", name: "Michael Brooks", sub: "Brother · turns 29", offset: 0, pet: false },
      { id: "demo-2", name: "Mochi", sub: "Pet", offset: 3, pet: true },
      { id: "demo-3", name: "Aunt Mae", sub: "Family · turns 61", offset: 16, pet: false },
    ],
    reminder: {
      headline: "It's Michael's birthday today, he turns 29.",
      relation: "Brother",
      greeting: "Happy birthday, Michael! 🎉",
      sendLabel: "Send greeting",
      doneLabel: "Mark as done",
      undoLabel: "Done · undo",
      cancelLabel: "Cancel",
      deliveredLabel: "Delivered",
      againLabel: "Send another",
    },
    widgetTitle: "Upcoming",
  },
  seo: {
    titleTemplate: `%s · ${siteConfig.name}`,
    defaultTitle: `${siteConfig.name} - ${siteConfig.tagline}`,
    defaultDescription: siteConfig.description,
    keywords: [
      "birthday reminder",
      "birthday app",
      "reminder app",
      "anniversary reminder",
      "shared family calendar",
      "family birthday calendar",
      "SMS birthday reminders",
      "group birthday tracker",
      "never miss a birthday",
    ],
    ogImage: "",
    // The two lines on the card `app/opengraph-image.tsx` draws, which is what
    // social platforms get whenever no image file is set.
    ogHeadline: siteConfig.tagline,
    ogSubline: "Never miss a birthday: free on web, iOS & Android.",
    twitterHandle: "",
    verification: {
      google: DEFAULT_GOOGLE_VERIFICATION,
      bing: "",
      pinterest: "",
    },
    indexingEnabled: true,
  },
  analytics: {
    ga4MeasurementId: DEFAULT_GA_MEASUREMENT_ID,
    gtmContainerId: "",
    clarityProjectId: DEFAULT_CLARITY_PROJECT_ID,
  },
  socials: [],
  announcement: {
    enabled: false,
    text: "",
    linkLabel: "",
    linkHref: "",
    dismissible: true,
    startAt: null,
    endAt: null,
  },
  robotsExtraDisallows: [],
  // On by default: `/llms.txt` is a plain summary of pages that are already
  // public, and crawlers (and SEO audits) expect it to be there rather than 404.
  llmsTxtEnabled: true,
  structuredData: {
    organization: {
      enabled: true,
      name: siteConfig.name,
      legalName: "",
      alternateName: "",
      foundingDate: "",
      logoUrl: `${siteConfig.url}/icons/512`,
      description: siteConfig.description,
      email: siteConfig.contactEmail,
      contactPoint: {
        enabled: true,
        contactType: "customer support",
        // Empty falls back to organization.email → identity.contactEmail, so the
        // address is stated in one place and can't drift between the two nodes.
        email: "",
        telephone: "",
      },
    },
    website: {
      enabled: true,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en-US",
    },
    // `softwareApplication` is the settings key, not the emitted @type — renaming
    // it would orphan every stored document, so it stays while the node it builds
    // is a WebApplication.
    softwareApplication: {
      enabled: true,
      name: siteConfig.name,
      applicationCategory: "LifestyleApplication",
      applicationSubCategory: "Birthday and event reminders",
      // "Any" is schema.org's convention for platform-agnostic software. "Web
      // browser" is not an operating system, and naming iOS or Android here would
      // claim shipped native apps that don't exist yet.
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      price: "0",
      priceCurrency: "USD",
      description: siteConfig.description,
    },
  },
};

/* --------------------------------- landing -------------------------------- */

export const DEFAULT_LANDING_SECTIONS: LandingSection[] = [
  {
    id: "hero",
    type: "hero",
    visible: true,
    badge: "Free on iPhone, Android & web · No ads",
    heading: "Free birthday reminder app: remember every birthday",
    // 30-day plan, Day 1: the old H1 kept as the line under the new one. Set
    // here so it shows whether or not the homepage has a saved copy in
    // /seoteam (a saved blank tagline falls back to this too).
    tagline: "Remember, and act.",
    // First sentence carries "birthday reminders" and "birthday app" (plan, Day 1);
    // the second keeps the old headline line as the subheading.
    subheading:
      "Birthday Reminders is the free birthday app that reminds you before every birthday, anniversary and date you'd hate to miss. Remember every birthday and act before it passes: send a greeting in one tap.",
    primaryCta: { label: "Start free on the web", href: "/signup" },
    secondaryCta: { label: "", href: "/login" },
    footnote: "Free, no ads, no paid tier.",
    storeLead: "Get our app, Circle the date, free:",
    showAppScreens: true,
  },
  {
    id: "value-prop",
    type: "valueProp",
    visible: true,
    headingParts: {
      lead: "Most apps stop at",
      muted: "remembering",
      mid: ". The point is to",
      accent: "do something",
      tail: "before the moment passes.",
    },
    body: "A reminder that arrives at the right time, in your timezone, with the person's name and age, plus a one-tap way to send the message. That's the whole idea.",
  },
  {
    id: "photo",
    type: "photo",
    visible: true,
    anchor: "",
    heading: "",
    sub: "",
    photo: {
      imageUrl:
        "https://res.cloudinary.com/de26l2h0a/image/upload/v1789056764/circlethedate-blog/birthday-reminders-party-hat-cake-and-clock.webp",
      imageAlt:
        "A woman in a party hat holding a birthday cake in one hand and a wall clock in the other, the two halves a birthday reminder app handles",
      caption:
        "Two halves of the same problem: knowing whose day it is, and knowing about it while there is still time to do something.",
      width: 2000,
      height: 1504,
    },
  },
  {
    id: "features",
    type: "features",
    visible: true,
    anchor: "features",
    heading: "Everything you need to never forget",
    sub: "Built around one idea: counting down to a date for someone you care about. A birthday reminder app that holds birthdays, anniversaries, and whatever else you add, with nothing in the way.",
    rows: [
      {
        id: "row-reminders",
        icon: "Bell",
        eyebrow: "Reminders that reach you",
        title: "On every channel, at the right local time",
        body: "Push, email, SMS/WhatsApp, and an in-app feed: pick any combination, globally or per person. Reminders fire at the time you choose in your own timezone, and re-anchor automatically when you travel. Set them days ahead, on the day, or both.",
        points: [
          "Multiple lead times per event (7 days before and on the day)",
          "WhatsApp/SMS with a fair-use cap, then it falls back to push & email",
          "A persistent in-app feed so nothing ever gets lost",
        ],
        preview: "app",
        reverse: false,
      },
      {
        id: "row-greeting",
        icon: "MessageCircle",
        eyebrow: "Act in one tap",
        title: "Send a greeting before the moment passes",
        body: "On the day, if you have their number, the reminder opens your messaging app with a friendly, editable message ready to go. You always review and send it yourself, never auto-sent.",
        points: [
          "Pre-filled, editable template: “Happy birthday, [Name]! 🎉”",
          "Opens your own WhatsApp or SMS, addressed to them",
          "Mark as done or snooze right from the reminder",
        ],
        preview: "reminder",
        reverse: true,
      },
      {
        id: "row-widget",
        icon: "Smartphone",
        eyebrow: "Always in view",
        title: "A home-screen widget for the next 3",
        body: "Keep the next three birthdays and events one glance away. The widget updates itself as the days pass, and tapping a name jumps straight to their profile.",
        points: [
          "Name, date, and days remaining at a glance",
          "Updates on its own, no need to open the app",
          "Tap a person to open their profile",
        ],
        preview: "widget",
        reverse: false,
      },
    ],
    cards: [
      {
        id: "card-lists",
        icon: "Users",
        title: "Shared family lists",
        body: "One shared family birthday calendar instead of six private ones. Invite family, everyone can add and edit, and each person keeps their own reminder settings.",
      },
      {
        id: "card-calendar",
        icon: "CalendarDays",
        title: "Calendar sync",
        body: "Subscribe to your birthday reminder calendar in Apple Calendar, Google Calendar, or Outlook. It stays in sync as you add, edit, and remove people.",
      },
      {
        id: "card-gifts",
        icon: "Gift",
        title: "Gift notes",
        body: "Keep a running list of gift ideas, sizes, and preferences for each person, private to you and your list.",
      },
      {
        id: "card-pets",
        icon: "PawPrint",
        title: "Pets & every event",
        body: "Birthdays, anniversaries, and custom events, for people and pets. Each one reminds you independently.",
      },
      {
        id: "card-dates",
        icon: "CalendarDays",
        title: "Smart dates",
        body: "Year is optional, ages are shown only when known, and Feb 29 is handled the way you choose.",
      },
      {
        id: "card-everywhere",
        icon: "Globe",
        title: "One account, everywhere",
        body: "Web, iOS, and Android: same data, instantly synced. Log in anywhere and pick up where you left off.",
      },
    ],
  },
  {
    id: "how-it-works",
    type: "howItWorks",
    visible: true,
    anchor: "how",
    heading: "Three steps, then you can forget about forgetting",
    steps: [
      {
        id: "step-add",
        offset: -7,
        title: "Add the people who matter",
        body: "Type a name and a date, or import from your contacts or a spreadsheet. Year is optional.",
      },
      {
        id: "step-remind",
        offset: -1,
        title: "Get reminded in time",
        body: "Choose how far ahead and which channels. Reminders arrive at your time, in your timezone.",
      },
      {
        id: "step-greet",
        offset: 0,
        title: "Send a greeting",
        body: "On the day, open your messages with a ready-to-send note, then mark it done.",
      },
    ],
  },
  {
    id: "latest-posts",
    type: "latestPosts",
    visible: true,
    anchor: "blog",
    heading: "Latest from the blog",
    sub: "Notes on remembering people, planning a bit further ahead, and what to do when you've left it too late.",
    ctaLabel: "View all posts",
  },
  {
    id: "faq",
    type: "faq",
    visible: true,
    anchor: "faq",
    heading: "Frequently asked questions",
    sub: "Reminders, shared lists, and what happens on the day itself.",
    items: [
      {
        id: "faq-1",
        q: "What is a birthday reminder app?",
        a: "It's somewhere to keep the dates you'd rather not forget, with something that tells you before each one arrives. Birthday Reminders holds birthdays, anniversaries, pets, and any date you want to name, sends a reminder ahead of time, and on the day opens your messages with a greeting ready to send.",
      },
      {
        id: "faq-2",
        q: "How does a birthday app help me manage birthdays and other occasions?",
        a: "It takes the dates out of your head and puts them somewhere that can reach you. Add people once — or import them from your contacts in a single pass — and every year after that, the reminder comes to you instead of you having to go and check.",
      },
      {
        id: "faq-tracker",
        q: "What is the best way to keep track of birthdays?",
        a: "Pick one place, put every date in it, and let it do the remembering. A birthday tracker holds the birthdays, anniversaries, and pets' dates for family, friends, and coworkers in a single list, and tells you before each one instead of waiting for you to go and look.",
      },
      {
        id: "faq-3",
        q: "What is a shared family calendar for birthdays?",
        a: "One list of the family's dates that everyone can see and add to. It stops the whole thing resting on the one relative who happens to remember everybody, and each person still picks how they'd like to be reminded.",
      },
      {
        id: "faq-family-share",
        q: "Can I share birthday reminders with my family?",
        a: "Yes. Invite people to a family birthday calendar and everyone in it can add and edit dates, so the list keeps up without one person maintaining it. Reminders aren't shared, though — each member gets their own, on the channels and at the times they picked.",
      },
      {
        id: "faq-4",
        q: "Can I get SMS birthday reminders?",
        a: "Yes, along with WhatsApp, push, email, and an in-app feed. SMS and WhatsApp have a monthly fair-use cap, since every message costs real money to send; past the cap, the reminder still reaches you by push and email.",
      },
      {
        id: "faq-calendar-sync",
        q: "Can I sync birthday reminders with my calendar?",
        a: "Yes. Subscribe once and your birthday reminder calendar shows up in Google Calendar, Apple Calendar, or Outlook, next to everything else you have on. Add someone or fix a date and the feed catches up on its own, so there's nothing to re-import.",
      },
      {
        id: "faq-free",
        q: "Can I get free birthday reminders?",
        a: "Yes, and free in the boring sense: no contact limit, no ads, and no paid tier to upgrade to. Reminders, the widget, calendar sync, and shared lists are all in the free account on web, iOS, and Android. The one limit is the monthly fair-use cap on SMS and WhatsApp, because those cost money to send.",
      },
      {
        id: "faq-5",
        q: "Can I use it as an anniversary reminder?",
        a: "Yes. Anniversaries, pets, and custom dates behave like birthdays and get their own reminder settings. The one difference is age, which only shows on birthdays.",
      },
      {
        id: "faq-6",
        q: "What is a group birthday tracker?",
        a: "A shared list for a family, a friend group, or a team. Anyone in it can add and edit dates, everyone sees the same list, and reminders go to each member individually rather than to one organizer who then has to tell everyone else.",
      },
      {
        id: "faq-7",
        q: "What should I look for in a birthday reminder app?",
        a: "Three things, really: whether the reminder arrives somewhere you'll actually see it, whether other people can share the list, and what happens when you pass the free contact limit. The rest is detail.",
      },
      {
        id: "faq-8",
        q: "How do I make sure I never miss a birthday again?",
        a: "Get the dates out of your memory and into something that can interrupt you, then set the reminder earlier than feels necessary — a week is usually right, because it leaves time to post something. After that, the only job left is answering the notification.",
      },
      {
        id: "faq-app-name",
        q: "What's the difference between Birthday Reminders and Circle the date?",
        a: "Birthday Reminders is this website; Circle the date is our app on the App Store and Google Play. It's the same account, the same people and the same reminders, so you can start on one and pick up on the other.",
      },
    ],
  },
  {
    id: "get-the-app",
    type: "getTheApp",
    visible: true,
    anchor: "get-the-app",
    heading: "Start with the people you don't want to forget",
    body: "Download Circle the date, our free app for iPhone and Android, or use Birthday Reminders on the web right now.",
    ctaLabel: "Start free on the web",
    ctaHref: "/signup",
    storeBadges: true,
    footnote: "",
  },
];

export const DEFAULT_LANDING: LandingVariant = {
  sections: DEFAULT_LANDING_SECTIONS,
};

/**
 * A complete, copy-free section of each type. Used when the admin adds a
 * section that has no counterpart in the defaults, so every key still exists
 * (deep-merge needs a shape to merge onto).
 */
export const SECTION_TEMPLATES: Record<SectionType, LandingSection> = {
  hero: {
    id: "hero",
    type: "hero",
    visible: true,
    badge: "",
    heading: "",
    tagline: "",
    subheading: "",
    primaryCta: { label: "", href: "/" },
    secondaryCta: { label: "", href: "/" },
    footnote: "",
    storeLead: "",
    showAppScreens: false,
  },
  valueProp: {
    id: "value-prop",
    type: "valueProp",
    visible: true,
    headingParts: { lead: "", muted: "", mid: "", accent: "", tail: "" },
    body: "",
  },
  features: {
    id: "features",
    type: "features",
    visible: true,
    anchor: "features",
    heading: "",
    sub: "",
    rows: [],
    cards: [],
  },
  howItWorks: {
    id: "how-it-works",
    type: "howItWorks",
    visible: true,
    anchor: "how",
    heading: "",
    steps: [],
  },
  latestPosts: {
    id: "latest-posts",
    type: "latestPosts",
    visible: true,
    anchor: "blog",
    heading: "",
    sub: "",
    ctaLabel: "",
  },
  faq: {
    id: "faq",
    type: "faq",
    visible: true,
    anchor: "faq",
    heading: "",
    sub: "",
    items: [],
  },
  getTheApp: {
    id: "get-the-app",
    type: "getTheApp",
    visible: true,
    anchor: "get-the-app",
    heading: "",
    body: "",
    ctaLabel: "",
    ctaHref: "/signup",
    storeBadges: false,
    footnote: "",
  },
  photo: {
    id: "photo",
    type: "photo",
    visible: true,
    anchor: "",
    heading: "",
    sub: "",
    photo: { imageUrl: "", imageAlt: "", caption: "", width: 0, height: 0 },
  },
  blocks: {
    id: "blocks",
    type: "blocks",
    visible: true,
    anchor: "",
    heading: "",
    sub: "",
    background: "none",
    blocks: [],
  },
};

/**
 * Which section types the admin may add to the homepage.
 *
 * Everything except `hero`: a page gets one `<h1>`, and a second hero would
 * mint a second one. Duplicates of the rest are fine and sometimes wanted —
 * two FAQ blocks on one page, say — so the list is otherwise open.
 */
export const ADDABLE_SECTION_TYPES: SectionType[] = [
  "blocks",
  "photo",
  "valueProp",
  "features",
  "howItWorks",
  "latestPosts",
  "faq",
  "getTheApp",
];

/* ------------------------------- navigation ------------------------------- */

export const DEFAULT_NAV: NavigationConfig = {
  header: {
    links: navLinks.map((link, i) => ({
      id: `header-${i + 1}`,
      label: link.label,
      href: link.href,
      order: i,
      visible: true,
      external: false,
    })),
    ctas: {
      show: true,
      // An empty href renders a static chip instead of a button.
      signupLabel: "Get the app",
      signupHref: "/#get-the-app",
      loginLabel: "Log in",
    },
  },
  footer: {
    // One untitled group renders as a flat link row; a second group (or a
    // title) switches the footer to columns — which is what the keyword landing
    // pages need, since the footer is how they're linked from every other page
    // on the site, the homepage included.
    groups: [
      {
        id: "footer-explore",
        title: "Explore",
        // 30-day plan, Days 7, 8, 10, 11, 12, 13, 14 and 15: the countdown
        // tool, the half birthday calculator, the birthday list template, the
        // birthday calendar template, the birthday email reminders page, the
        // Android app page, the iPhone app page and the iPhone calendar post
        // sit right after the countdown app, each with its keyword as the link
        // text.
        links: SEO_LANDING_PAGES.map((page) => ({
          id: `f-${page.slug}`,
          label: page.label,
          href: `/${page.slug}`,
        }))
          .flatMap((link) =>
            link.href === "/birthday-countdown-app"
              ? [
                  link,
                  { id: "f-birthday-countdown", label: COUNTDOWN_LABEL, href: COUNTDOWN_PATH },
                  { id: "f-half-birthday-calculator", label: HALF_LABEL, href: HALF_PATH },
                  { id: "f-birthday-list-template", label: LIST_LABEL, href: LIST_PATH },
                  { id: "f-birthday-calendar-template", label: CAL_LABEL, href: CAL_PATH },
                  { id: "f-birthday-email-reminders", label: EMAIL_LABEL, href: EMAIL_PATH },
                  { id: "f-android", label: ANDROID_LABEL, href: ANDROID_PATH },
                  { id: "f-ios", label: IOS_LABEL, href: IOS_PATH },
                  { id: "f-iphone-calendar-post", label: DAY15_LABEL, href: DAY15_PATH },
                  { id: "f-google-calendar-post", label: DAY16_LABEL, href: DAY16_PATH },
                  { id: "f-facebook-post", label: DAY17_LABEL, href: DAY17_PATH },
                  { id: "f-countdown-social-post", label: DAY18_LABEL, href: DAY18_PATH },
                  { id: "f-countdown-ideas-post", label: DAY19_LABEL, href: DAY19_PATH },
                  { id: "f-reminder-message-post", label: DAY20_LABEL, href: DAY20_PATH },
                  { id: "f-remember-post", label: DAY22_LABEL, href: DAY22_PATH },
                ]
              : [link],
          )
          .map((link, i) => ({ ...link, order: i, visible: true, external: false })),
      },
      {
        id: "footer-main",
        title: "More",
        links: [
          { id: "f-blog", label: "Blog", href: "/blog", order: 0, visible: true, external: false },
          { id: "f-privacy", label: "Privacy", href: "/privacy", order: 1, visible: true, external: false },
          { id: "f-terms", label: "Terms", href: "/terms", order: 2, visible: true, external: false },
          { id: "f-contact", label: "Contact", href: "/contact", order: 3, visible: true, external: false },
        ],
      },
    ],
    tagline: "Free on web, iOS, and Android. No ads, no paid tier.",
    legalLine: "© {year} {name}. Made for people who don't want to forget.",
  },
};

/* -------------------------------- page meta ------------------------------- */

/** A PageMeta with every field empty — the base every override merges onto. */
export function emptyPageMeta(path: string): PageMeta {
  return {
    path,
    title: "",
    description: "",
    keywords: [],
    canonical: "",
    ogTitle: "",
    ogDescription: "",
    ogImage: "",
    twitterTitle: "",
    twitterDescription: "",
    noindex: false,
    nofollow: false,
    sitemap: { exclude: false, changeFrequency: "monthly", priority: 0.5 },
    customJsonLd: "",
  };
}

/**
 * Per-route metadata that used to be hardcoded in each page file. The values
 * here are what renders when nothing is set in the admin; a `PageMeta` doc
 * overrides them field by field.
 */
export const DEFAULT_PAGE_META: Record<string, PageMeta> = {
  "/": {
    ...emptyPageMeta("/"),
    // The 30-day plan's Day 1 title, word for word. The homepage owns
    // "birthday reminders" and "birthday app"; /birthday-alarm no longer does.
    // The live title is the one saved in /seoteam/meta, which wins over this.
    title: "Birthday Reminders: Free Birthday Reminder App for iPhone & Android",
    description:
      "Birthday Reminders is a free birthday app for iPhone, Android and web. Get birthday reminders before every birthday and send a greeting in one tap.",
    keywords: [
      "birthday reminders",
      "birthday app",
      "birthday reminder app",
      "app for birthday reminder",
    ],
    canonical: "/",
    sitemap: { exclude: false, changeFrequency: "monthly", priority: 1 },
  },
  "/blog": {
    ...emptyPageMeta("/blog"),
    title: "Blog",
    description: `Tips, guides, and product news from ${siteConfig.name}.`,
    canonical: "/blog",
    sitemap: { exclude: false, changeFrequency: "weekly", priority: 0.7 },
  },
  "/privacy": {
    ...emptyPageMeta("/privacy"),
    title: "Privacy",
    description: `How ${siteConfig.name} handles your data. We don't sell it, and you can delete it anytime.`,
    canonical: "/privacy",
    sitemap: { exclude: false, changeFrequency: "yearly", priority: 0.5 },
  },
  "/terms": {
    ...emptyPageMeta("/terms"),
    title: "Terms",
    description: `The terms of using ${siteConfig.name} - a free birthday and event reminder app.`,
    canonical: "/terms",
    sitemap: { exclude: false, changeFrequency: "yearly", priority: 0.5 },
  },
  "/contact": {
    ...emptyPageMeta("/contact"),
    title: "Contact",
    description: `Get in touch with the ${siteConfig.name} team.`,
    canonical: "/contact",
    sitemap: { exclude: false, changeFrequency: "yearly", priority: 0.5 },
  },
  // 30-day plan, Day 7: the free countdown tool. Title word for word.
  [COUNTDOWN_PATH]: {
    ...emptyPageMeta(COUNTDOWN_PATH),
    title: COUNTDOWN_TITLE,
    description: COUNTDOWN_DESCRIPTION,
    keywords: [...COUNTDOWN_KEYWORDS],
    canonical: COUNTDOWN_PATH,
    sitemap: { exclude: false, changeFrequency: "monthly", priority: 0.8 },
  },
  // 30-day plan, Day 8: the half birthday calculator. Title word for word.
  [HALF_PATH]: {
    ...emptyPageMeta(HALF_PATH),
    title: HALF_TITLE,
    description: HALF_DESCRIPTION,
    keywords: [...HALF_KEYWORDS],
    canonical: HALF_PATH,
    sitemap: { exclude: false, changeFrequency: "monthly", priority: 0.8 },
  },
  // 30-day plan, Day 10: the birthday list template. Title word for word.
  [LIST_PATH]: {
    ...emptyPageMeta(LIST_PATH),
    title: LIST_TITLE,
    description: LIST_DESCRIPTION,
    keywords: [...LIST_KEYWORDS],
    canonical: LIST_PATH,
    sitemap: { exclude: false, changeFrequency: "monthly", priority: 0.8 },
  },
  // 30-day plan, Day 11: the birthday calendar template. Title word for word.
  [CAL_PATH]: {
    ...emptyPageMeta(CAL_PATH),
    title: CAL_TITLE,
    description: CAL_DESCRIPTION,
    keywords: [...CAL_KEYWORDS],
    canonical: CAL_PATH,
    sitemap: { exclude: false, changeFrequency: "monthly", priority: 0.8 },
  },
  // 30-day plan, Day 12: birthday email reminders. Title word for word.
  [EMAIL_PATH]: {
    ...emptyPageMeta(EMAIL_PATH),
    title: EMAIL_TITLE,
    description: EMAIL_DESCRIPTION,
    keywords: [...EMAIL_KEYWORDS],
    canonical: EMAIL_PATH,
    sitemap: { exclude: false, changeFrequency: "monthly", priority: 0.8 },
  },
  // 30-day plan, Day 13: birthday reminder app for Android. Title word for word.
  [ANDROID_PATH]: {
    ...emptyPageMeta(ANDROID_PATH),
    title: ANDROID_TITLE,
    description: ANDROID_DESCRIPTION,
    keywords: [...ANDROID_KEYWORDS],
    canonical: ANDROID_PATH,
    sitemap: { exclude: false, changeFrequency: "monthly", priority: 0.8 },
  },
  // 30-day plan, Day 14: birthday app for iPhone. Title word for word.
  [IOS_PATH]: {
    ...emptyPageMeta(IOS_PATH),
    title: IOS_TITLE,
    description: IOS_DESCRIPTION,
    keywords: [...IOS_KEYWORDS],
    canonical: IOS_PATH,
    sitemap: { exclude: false, changeFrequency: "monthly", priority: 0.8 },
  },
  // The keyword landing pages carry their brief's title and description as the
  // default. They're the site's second-most important URLs after the homepage,
  // hence the 0.8 priority; the SEO team can still override any of it.
  ...Object.fromEntries(
    SEO_LANDING_PAGES.map((page) => {
      const path = `/${page.slug}`;
      return [
        path,
        {
          ...emptyPageMeta(path),
          title: page.title,
          description: page.description,
          keywords: [...page.keywords],
          canonical: path,
          sitemap: {
            exclude: false,
            changeFrequency: "monthly" as const,
            priority: 0.8,
          },
        },
      ];
    }),
  ),
};

/* ------------------------------ built-in pages ---------------------------- */

/**
 * The copy that used to be hardcoded inside the routes that generate their own
 * body — the blog index, a post page's furniture, the 404, and the extras on
 * the contact page.
 *
 * Same contract as everything else here: these constants are what renders with
 * no database, and a stored document overrides them field by field. Each page
 * also carries block lists, so the admin can drop an image, an HTML block, or a
 * call to action onto a page it can't otherwise author.
 */
export const DEFAULT_BUILT_IN_PAGES: BuiltInPages = {
  blogIndex: {
    heading: "Blog",
    intro:
      "Party ideas, what to write in the card, which flowers mean what, and the odd printable. Some of it involves Birthday Reminders. Most of it doesn't.",
    emptyText: "No posts yet. Check back soon.",
    errorText: "The blog isn't available right now. Check back soon.",
    guidesHeading: "If you came here looking for something specific",
    guidesSub: "{count} guides, one topic each.",
    showGuides: true,
    blocksBefore: [],
    blocksAfter: [],
  },
  blogPost: {
    allPostsLabel: `Every post on the ${siteConfig.name} blog`,
    relatedHeading: "Keep reading",
    showRelated: true,
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    readingTimeLabel: "min read",
    blocksAfter: [],
  },
  notFound: {
    eyebrow: "404",
    heading: "We couldn't find that page",
    body: "The link may be out of date, or the page may have moved. Here are a few places to pick up from.",
    primaryCta: { label: "Back to home", href: "/" },
    secondaryCta: { label: "Read the blog", href: "/blog" },
    blocksAfter: [],
  },
  contact: {
    cardEnabled: true,
    cardHeading: "Email us",
    cardBody: "We usually reply within a couple of days.",
    cardIcon: "Mail",
    // The guidance that used to be a hardcoded `<ContactGuidance>` component.
    // It ships as a block rather than as part of the `contact` legal document
    // so it keeps its position *under* the email card, exactly where it was.
    blocksAfter: [
      {
        id: "contact-guidance",
        type: "html",
        width: "narrow",
        background: "none",
        html: [
          "<h2>What to write to us about</h2>",
          "<p>Bugs, mostly. If a reminder never arrived, or turned up at the wrong hour, tell us the name it was for and roughly when you expected it. That&rsquo;s usually enough to find the run it belongs to and see what it did.</p>",
          "<p>Imports are the other common one. If a spreadsheet went in with ninety names and came out with sixty, send us the file and we&rsquo;ll tell you which rows the parser couldn&rsquo;t read.</p>",
          "<p>Feature requests are fine too. And if you think you&rsquo;ve found a security problem, say so in the subject line; that one gets read first.</p>",
          "<h2>Things you don&rsquo;t need us for</h2>",
          "<p>You can delete your account yourself, under Settings, then Danger zone, on the web or in the app. It erases your people, events, reminders and shared list memberships on the spot. You don&rsquo;t have to ask, and we can&rsquo;t put it back.</p>",
          "<p>The same goes for how reminders reach you: the channel, the lead time and the hour they fire are all in Settings, and any of it can be overridden for one person from their profile. To get out of a shared list, open it and leave. The reminders stop for you straight away, and nothing you added to your own list goes with it.</p>",
          '<p>If the question is what we store, that&rsquo;s written out in the <a href="/privacy">privacy policy</a>, down to what the notification providers see when a reminder goes out.</p>',
          "<h2>How long we take</h2>",
          "<p>There&rsquo;s no support desk behind this address. It&rsquo;s read by the people who build the app, and weekends are slower. If a week goes by with nothing back, send it again rather than assume we decided not to answer; mail does occasionally land in the wrong folder.</p>",
        ].join("\n"),
      },
    ],
  },
};

/* ---------------------------------- legal --------------------------------- */

/**
 * The privacy / terms / contact bodies, converted once from their JSX to the
 * sanitizer-safe HTML subset the Tiptap editor produces.
 */
export const DEFAULT_LEGAL: Record<LegalDocKey, LegalDoc> = {
  privacy: {
    key: "privacy",
    title: "Privacy policy",
    updated: "August 2026",
    intro: `${siteConfig.name} is built to help you remember the people who matter, not to harvest your data. Here's exactly what we store and why.`,
    html: [
      "<h2>What we store</h2>",
      "<ul>",
      "<li><strong>Your account:</strong> your name, email and/or phone number, timezone, and notification preferences, used to sign you in and send reminders.</li>",
      "<li><strong>The people you add:</strong> names, dates, optional photos, relationships, phone numbers, and any notes you write. This is your data; we only use it to power your reminders and your shared lists.</li>",
      "<li><strong>Reminders:</strong> the scheduled and sent reminders generated from your events, so your in-app feed persists.</li>",
      "</ul>",
      "<h2>What we don&rsquo;t do</h2>",
      "<ul>",
      "<li>We don&rsquo;t sell your data or share it with advertisers.</li>",
      "<li>We don&rsquo;t show ads.</li>",
      "<li>We never message the people you track on your behalf. The &ldquo;send greeting&rdquo; action opens <strong>your</strong> messaging app for you to send yourself.</li>",
      "</ul>",
      "<h2>Notifications</h2>",
      "<p>We use third parties to deliver push and email, and (where enabled) SMS/WhatsApp. Those providers process only what&rsquo;s needed to deliver a message. SMS/WhatsApp is capped each month to keep the app free; past the cap, reminders fall back to push and email automatically. Want the email side explained? See <a href=\"/birthday-email-reminders\">birthday email reminders</a>.</p>",
      "<h2>Your control</h2>",
      "<ul>",
      "<li>You can edit or delete any person, event, or note at any time.</li>",
      "<li>Deleting a person removes their events and pending reminders.</li>",
      "<li>You can leave a shared list, which stops its reminders for you immediately.</li>",
      "</ul>",
      "<h2>Deleting your data or your account</h2>",
      `<p>This applies to ${siteConfig.name}, published on the App Store and Google Play as <strong>Circle the date</strong>. Both names refer to the same app and the same account.</p>`,
      "<h3>Delete part of your data, keeping your account</h3>",
      "<ul>",
      "<li>Open a person and choose Delete. This also removes their events, their notes and gift notes, their photo, and any reminders still scheduled for them.</li>",
      "<li>Delete an individual event, note, or gift note from the person&rsquo;s page.</li>",
      "<li>Delete a shared list you own, or leave a list you were invited to.</li>",
      "<li>Disconnect a linked Google account from Settings; we revoke the token with Google and delete our stored copy.</li>",
      "</ul>",
      "<h3>Delete your whole account</h3>",
      "<ul>",
      "<li><strong>In the app:</strong> Settings &rarr; Delete account &rarr; confirm.</li>",
      `<li><strong>On the web:</strong> sign in at <a href="${siteConfig.url}/settings">birthdayreminders.us/settings</a>, then Settings &rarr; Delete account &rarr; confirm.</li>`,
      `<li><strong>If you cannot sign in:</strong> email <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a> from the address on the account and we will delete it for you.</li>`,
      "</ul>",
      "<h3>What is deleted, and what is kept</h3>",
      "<p><strong>Deleted immediately, with no retention period and no backup copy:</strong> your account and login, the people you added, their events, notes, gift notes and photos, every scheduled and sent reminder, shared lists you own, invitations you sent, your saved sign-in sessions, and any connected Google account (revoked with Google at the same time).</p>",
      "<p><strong>Kept:</strong> if someone else added a person to <em>their own</em> list, that entry belongs to them and stays in their account &mdash; it simply stops being linked to you. We keep an anonymous, account-wide count of messages sent for fair-use limits; it contains no personal information and cannot be traced back to you.</p>",
      "<p>Account deletion is immediate and cannot be undone.</p>",
      "<h2>Contact</h2>",
      `<p>Questions about privacy? Email <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a>.</p>`,
    ].join("\n"),
  },
  terms: {
    key: "terms",
    title: "Terms of service",
    updated: "August 2026",
    intro: `The basics of using ${siteConfig.name}. Plain language, no surprises.`,
    html: [
      `<p>By using ${siteConfig.name}, you agree to the following.</p>`,
      "<h2>The service</h2>",
      `<p>${siteConfig.name} helps you store birthdays and events and reminds you about them. It is provided free of charge, with no paid tier at launch. We may add, change, or remove features over time.</p>`,
      "<h2>Your account</h2>",
      "<ul>",
      "<li>You&rsquo;re responsible for keeping your login secure.</li>",
      "<li>You must be old enough to consent to this in your country.</li>",
      "<li>Keep the information you add accurate, and only add details you&rsquo;re allowed to.</li>",
      "</ul>",
      "<h2>Acceptable use</h2>",
      `<p>Use ${siteConfig.name} for its purpose of remembering and acting on the dates that matter to you and your shared lists. Don&rsquo;t use it to harass anyone, to send unsolicited bulk messages, or in any unlawful way.</p>`,
      "<h2>Reminders &amp; messaging</h2>",
      "<p>We make a best effort to deliver reminders on time, but can&rsquo;t guarantee delivery, because networks, devices, and third-party providers can fail. The &ldquo;send greeting&rdquo; action only ever opens your own messaging app; you choose to send.</p>",
      "<h2>No warranty</h2>",
      "<p>The service is provided &ldquo;as is.&rdquo; To the extent permitted by law, we disclaim warranties and aren&rsquo;t liable for missed reminders or indirect damages.</p>",
      "<h2>Contact</h2>",
      `<p>Questions about these terms? Email <a href="mailto:${siteConfig.contactEmail}">${siteConfig.contactEmail}</a>.</p>`,
    ].join("\n"),
  },
  contact: {
    key: "contact",
    title: "Contact",
    updated: "",
    intro:
      "Found a bug, have an idea, or need a hand? We'd love to hear from you.",
    html: [
      `<p>${siteConfig.name} is a small, free project. The fastest way to reach us is email. We read every message.</p>`,
      '<p>For privacy questions, see our <a href="/privacy">privacy policy</a>. For the terms of use, see our <a href="/terms">terms</a>.</p>',
    ].join("\n"),
  },
};
