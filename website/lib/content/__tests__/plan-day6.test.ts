import { describe, expect, it } from "vitest";

import { sanitizePostHtml } from "@/lib/blog/sanitize";

import {
  DAY6_BODY,
  DAY6_EXCERPT,
  DAY6_NEW_PATH,
  DAY6_OLD_PATH,
  DAY6_TITLE,
  bumpYearInText,
  migrateDay6Post,
  relinkToNewPath,
} from "../migrations/plan-day6";

const EM_DASH = "—";

describe("Day 6: best birthday reminder apps post", () => {
  const { next, changes } = migrateDay6Post({
    title: "The Best Birthday Reminder Apps in 2025 (Honest Comparison for Busy People)",
    metaTitle: "",
    excerpt: "Our 2025 picks",
    body: "<p>Old post from 2025.</p>",
  });
  const text = next.body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

  it("meets the plan", () => {
    expect(next.title).toBe(DAY6_TITLE);
    expect(next.metaTitle).toBe("Best Birthday Reminder Apps: 7 Free Options Compared (2026)");
    expect(DAY6_TITLE.length).toBeLessThan(65);
    expect(text).not.toMatch(/\b2025\b/);
    // Keyword in the first sentence; winner named in the first two sentences.
    const [first, second] = text.split(/(?<=\.)\s/);
    expect(first.toLowerCase()).toContain("best birthday reminder app");
    expect(`${first} ${second}`).toContain("Birthday Reminders");
    expect(next.body).toContain("<th>App</th><th>iPhone</th><th>Android</th><th>Free?</th><th>Reminder types</th><th>Best for</th>");
    expect((next.body.match(/<tr>/g) ?? []).length).toBe(8); // header + 7 free apps
    expect(next.body).toContain("<h2>Best birthday reminder app for Android</h2>");
    expect(next.body).toContain("<h2>Best birthday reminder app for iPhone</h2>");
    expect(next.body).not.toContain("<h1");
    expect(changes.length).toBeGreaterThan(3);
  });

  it("is 300 to 400 words with no em dashes", () => {
    const words = text.split(" ").length;
    expect(words).toBeGreaterThanOrEqual(300);
    expect(words).toBeLessThanOrEqual(400);
    expect(next.body + DAY6_EXCERPT + DAY6_TITLE).not.toContain(EM_DASH);
  });

  it("has a 140 to 160 character meta description with the keyword", () => {
    expect(next.excerpt).toBe(DAY6_EXCERPT);
    expect(DAY6_EXCERPT.length).toBeGreaterThanOrEqual(140);
    expect(DAY6_EXCERPT.length).toBeLessThanOrEqual(160);
    expect(DAY6_EXCERPT.toLowerCase()).toContain("best birthday reminder apps");
  });

  it("links to the app page and to /signup", () => {
    expect(DAY6_BODY).toContain('href="/free"');
    expect(DAY6_BODY).toContain('href="/signup"');
  });

  it("the old URL answers with a real 301 in one hop", async () => {
    const { default: config } = await import("../../../next.config");
    const rules = (await config.redirects?.()) ?? [];
    const rule = rules.find((r) => r.source === DAY6_OLD_PATH);
    expect(rule).toMatchObject({ destination: DAY6_NEW_PATH, statusCode: 301 });
  });

  it("is idempotent", () => {
    expect(migrateDay6Post(next).changes).toEqual([]);
  });

  it("survives the sanitizer, table included", () => {
    expect(sanitizePostHtml(next.body)).toContain("<table><thead><tr><th>App</th>");
  });

  it("relinks the old URL and never touches 2025 inside a tag", () => {
    expect(relinkToNewPath(`<a href="${DAY6_OLD_PATH}">x</a>`)).toBe(`<a href="${DAY6_NEW_PATH}">x</a>`);
    expect(bumpYearInText('<img src="/a-2025.png"> in 2025')).toBe('<img src="/a-2025.png"> in 2026');
  });
});
