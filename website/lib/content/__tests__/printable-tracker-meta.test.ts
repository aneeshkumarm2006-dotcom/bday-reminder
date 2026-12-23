import { describe, expect, it } from "vitest";

import { migratePrintableMeta } from "../migrations/printable-tracker-meta";
import { birthdayTrackerPrintablePage as page } from "../seo-pages/birthday-tracker-printable";

describe("printable tracker title and description", () => {
  it("fits in a search result and leads with the query", () => {
    expect(page.title.length).toBeLessThanOrEqual(60);
    expect(page.description.length).toBeLessThanOrEqual(160);
    expect(page.title.toLowerCase()).toContain("birthday tracker printable");
  });

  it("fixes the saved copy once and leaves everything else alone", () => {
    const saved = { title: "Free Printable Birthday Tracker | Birthday Tracker Printable | Birthday Reminders", description: "old", keywords: ["a"], hero: { heading: "H1" } };
    const { next, changes } = migratePrintableMeta(saved);
    expect(changes).toHaveLength(2);
    expect(next).toEqual({ ...saved, title: page.title, description: page.description });
    expect(migratePrintableMeta(next).changes).toEqual([]);
  });

  it("adds nothing to a document that doesn't override them", () => {
    expect(migratePrintableMeta({ hero: {} })).toEqual({ next: { hero: {} }, changes: [] });
  });
});
