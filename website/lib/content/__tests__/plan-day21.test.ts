import { describe, expect, it } from "vitest";

import {
  DAY21_LINK_TEXT,
  DAY21_META,
  migrateDay21Meta,
  migrateDay21PageContent,
} from "../migrations/plan-day21";
import { getSeoLandingPage } from "../seo-pages";
import { anniversaryReminderAppPage as page } from "../seo-pages/anniversary-reminder-app";

const DASHES = /[\u2013\u2014]/;
const FALSE_CLAIMS = /whatsapp|\bsms\b|one tap|greeting/i;

const slot = (section: string) => ({ id: `slot-${section}`, kind: "section", section, visible: true });
const OLD_LAYOUT = ["hero", "contrast", "photo", "features", "howItWorks", "faq", "related", "cta"].map(slot);
const ids = (layout: unknown) => (layout as { id: string }[]).map((it) => it.id);

/** The shape of what's saved live: the old claims, plus a question added in /seoteam. */
const stored = () => ({
  title: "Anniversary Reminder App | Never Miss a Wedding Anniversary | Birthday Reminders",
  description: "Get reminded on push, email, SMS, or WhatsApp, then send a greeting in one tap.",
  hero: { badge: "kept", heading: "old", subheading: "old" },
  features: { heading: "old", sub: "", rows: [], cards: [{ id: "card-greeting", title: "one tap" }] },
  howItWorks: { heading: "old", steps: [{ id: "step-greet" }] },
  faq: {
    heading: "Frequently asked questions",
    sub: "",
    items: [{ id: "team-1", q: "How does an Anniversary Reminder App help you?", a: "It helps." }],
  },
  cta: { heading: "old", body: "old", ctaLabel: "Edited button", ctaHref: "/signup" },
  layout: OLD_LAYOUT.map((it) => ({ ...it })),
});

describe("Day 21: /anniversary-reminder-app copy", () => {
  it("meets the plan", () => {
    expect(page.title).toBe("Anniversary Reminder App: Free for iPhone & Android");
    expect(page.description.length).toBeGreaterThanOrEqual(140);
    expect(page.description.length).toBeLessThanOrEqual(160);
    expect(page.hero.heading).toBe("Anniversary reminder app");
    expect(page.hero.subheading.split(". ")[0]).toMatch(/anniversary reminder app/);
    expect(page.keywords).toContain("anniversary reminder app for iphone");
    expect(page.faq.items.filter((f) => /anniversary/i.test(f.q) && /reminder/i.test(f.q)).length).toBeGreaterThanOrEqual(4);
    expect(JSON.stringify(page)).not.toMatch(DASHES);
    expect(JSON.stringify(page)).not.toMatch(FALSE_CLAIMS);
    expect(DAY21_LINK_TEXT).toBe("anniversary reminder app");
  });

  it("puts the table under the hero and the iPhone H2 after the features", () => {
    const def = getSeoLandingPage("anniversary-reminder-app")!;
    expect(ids(def.layout)).toEqual([
      "slot-hero", "group-anniversary-glance", "slot-contrast", "slot-photo", "slot-features",
      "group-anniversary-iphone", "group-anniversary-examples", "slot-howItWorks", "slot-faq",
      "slot-related", "slot-cta",
    ]);
    expect(def.layout[5]).toMatchObject({ heading: "Anniversary reminders on iPhone" });
  });
});

describe("Day 21 migration", () => {
  it("replaces the saved meta once", () => {
    const { next, changes } = migrateDay21Meta({ path: "/anniversary-reminder-app", title: "old", description: "old", keywords: [] });
    expect(next).toMatchObject(DAY21_META);
    expect(changes).toHaveLength(3);
    expect(migrateDay21Meta(next).changes).toEqual([]);
  });

  it("replaces the saved sections whole and adds the three H2s once", () => {
    const { next } = migrateDay21PageContent(stored());
    expect(JSON.stringify(next)).not.toMatch(FALSE_CLAIMS);
    expect(JSON.stringify(next)).not.toMatch(/card-greeting|step-greet|team-1/);
    expect(next.faq).toEqual(page.faq);
    expect(next.hero).toMatchObject({ badge: "kept", heading: page.hero.heading, tagline: page.hero.tagline });
    expect(next.cta).toMatchObject({ body: page.cta.body, ctaLabel: "Edited button" });
    expect(ids(next.layout)).toEqual(ids(getSeoLandingPage("anniversary-reminder-app")!.layout));
    expect(migrateDay21PageContent(next).changes).toEqual([]);
  });

  it("leaves an empty draft alone and never invents a layout", () => {
    expect(migrateDay21PageContent({}).changes).toEqual([]);
    expect(migrateDay21PageContent({ hero: { heading: "old" } }).next.layout).toBeUndefined();
    expect(migrateDay21PageContent({ layout: [] }).next.layout).toEqual([]);
  });
});
