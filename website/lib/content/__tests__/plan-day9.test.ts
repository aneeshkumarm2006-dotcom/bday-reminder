import { describe, expect, it } from "vitest";

import { faqFromPostHtml } from "@/lib/blog/faq";
import { sanitizePostHtml } from "@/lib/blog/sanitize";
import { buildPostTitle, wordCount } from "@/lib/blog/seo-meta";

import { HALF_SECTIONS } from "../half-birthday-page";
import {
  DAY9_AUTHOR,
  DAY9_BODY,
  DAY9_EXCERPT,
  DAY9_FAQ,
  DAY9_H1,
  DAY9_IDEAS,
  DAY9_PATH,
  DAY9_SLUG,
  DAY9_TITLE,
  buildDay9Post,
} from "../migrations/plan-day9";

const NOW = new Date("2026-12-03T12:00:00Z");
const text = DAY9_BODY.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

describe("Day 9: what is a half birthday post", () => {
  it("uses the plan's URL, title tag and keyword H1", () => {
    expect(DAY9_PATH).toBe("/blog/what-is-a-half-birthday");
    expect(DAY9_TITLE).toBe("What Is a Half Birthday? Meaning, How to Find It + 20 Ideas");
    expect(DAY9_H1).toBe("What is a half birthday?");
    expect(DAY9_BODY).not.toContain("<h1");
  });

  it("renders the title tag word for word, without the sitewide suffix", () => {
    expect(buildPostTitle({ title: DAY9_H1, metaTitle: DAY9_TITLE })).toEqual({ absolute: DAY9_TITLE });
  });

  it("answers the search in the first two sentences", () => {
    const [first, second] = text.split(/(?<=\.)\s/);
    expect(first.toLowerCase()).toContain("a half birthday is the day exactly six months after your birthday");
    expect(second).toContain("your half birthday is September 12");
  });

  it("is 300 to 400 words, the 20 ideas and the FAQ included", () => {
    const words = text.split(" ").length;
    console.log(`Day 9 body: ${words} words (wordCount: ${wordCount(DAY9_BODY)})`);
    expect(wordCount(DAY9_BODY)).toBeLessThanOrEqual(400);
    expect(words).toBeGreaterThanOrEqual(300);
    expect(words).toBeLessThanOrEqual(400);
  });

  it("has no em or en dashes anywhere", () => {
    expect(DAY9_BODY + DAY9_EXCERPT + DAY9_TITLE + DAY9_H1).not.toMatch(/[—–]/);
  });

  it("lists exactly 20 short half birthday ideas", () => {
    expect(DAY9_IDEAS).toHaveLength(20);
    expect(new Set(DAY9_IDEAS).size).toBe(20);
    for (const idea of DAY9_IDEAS) expect(idea.split(" ").length).toBeLessThanOrEqual(8);
    expect((DAY9_BODY.match(/<li>/g) ?? []).length).toBe(20);
    expect(DAY9_BODY).toContain("<h2>20 half birthday ideas</h2>");
  });

  it("puts the also-target keywords in H2s and the FAQ", () => {
    expect(DAY9_BODY).toContain("<h2>Half birthday meaning</h2>");
    expect(DAY9_BODY).toContain("<h2>How to find your half birthday</h2>");
    const questions = DAY9_FAQ.map((f) => f.q.toLowerCase()).join(" | ");
    expect(questions).toContain("half birthday mean");
    expect(questions).toContain("half birthday ideas");
  });

  it("links to the Day 8 tool with the keyword as link text, and to /signup", () => {
    expect(DAY9_BODY).toContain('<a href="/half-birthday-calculator">half birthday calculator</a>');
    expect(DAY9_BODY).toContain('href="/signup"');
  });

  it("has a table and 4 FAQ questions that become FAQ schema", () => {
    expect(DAY9_BODY).toContain("<th>Birthday</th><th>Half birthday</th>");
    expect(faqFromPostHtml(DAY9_BODY)).toEqual(DAY9_FAQ);
    expect(DAY9_FAQ).toHaveLength(4);
  });

  it("has a 140 to 160 character meta description with the keyword", () => {
    expect(DAY9_EXCERPT.length).toBeGreaterThanOrEqual(140);
    expect(DAY9_EXCERPT.length).toBeLessThanOrEqual(160);
    expect(DAY9_EXCERPT.toLowerCase()).toContain("what is a half birthday");
  });

  it("survives the sanitizer unchanged", () => {
    expect(sanitizePostHtml(DAY9_BODY)).toBe(DAY9_BODY);
  });

  it("creates a published post when the slug is free", () => {
    const { next, changes } = buildDay9Post(null, NOW);
    expect(next).toMatchObject({
      slug: DAY9_SLUG,
      title: DAY9_H1,
      metaTitle: DAY9_TITLE,
      excerpt: DAY9_EXCERPT,
      body: DAY9_BODY,
      status: "published",
      author: DAY9_AUTHOR,
      publishedAt: NOW,
    });
    expect(changes[0]).toContain("New post");
    expect(buildDay9Post(next, NOW).changes).toEqual([]);
  });

  it("updates a post already at the slug, keeping its byline and date", () => {
    const old = new Date("2026-01-01T00:00:00Z");
    const { next, changes } = buildDay9Post(
      { slug: DAY9_SLUG, title: "Half birthdays", body: "<p>Old</p>", status: "draft", author: "Sam", publishedAt: old },
      NOW,
    );
    expect(next.body).toBe(DAY9_BODY);
    expect(next.author).toBe("Sam");
    expect(next.status).toBe("published");
    expect(next.publishedAt).toEqual(old);
    expect(changes).toContain("Published");
    expect(buildDay9Post(next, NOW).changes).toEqual([]);
  });

  it("the calculator page links back with the keyword as link text", () => {
    const links = HALF_SECTIONS.flatMap((s) => s.paragraphs.flat()).filter(
      (p): p is { text: string; href: string } => typeof p !== "string",
    );
    expect(links).toContainEqual({ text: "what is a half birthday", href: DAY9_PATH });
  });
});

describe("faqFromPostHtml", () => {
  it("only reads H3 questions under an FAQ H2, one block per answer", () => {
    const html =
      "<h2>Intro</h2><h3>Not this?</h3><p>No.</p>" +
      "<h2>Frequently asked questions</h2><h3>Is it free?</h3><p>Yes.</p><p>Closing line.</p><h3>Note</h3><p>Skip.</p>" +
      "<h2>More</h2><h3>Later?</h3><p>No.</p>";
    expect(faqFromPostHtml(html)).toEqual([{ q: "Is it free?", a: "Yes." }]);
    expect(faqFromPostHtml("<p>No headings</p>")).toEqual([]);
  });
});
