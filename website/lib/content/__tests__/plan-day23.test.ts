import { describe, expect, it } from "vitest";

import { sanitizePostHtml } from "@/lib/blog/sanitize";
import { buildPostTitle } from "@/lib/blog/seo-meta";

import { DAY23_ANSWER, updateDay23Post } from "../migrations/plan-day23";

// The dated parts of the live post, read on 2026-12-27.
const LIVE = {
  title: "Raksha Bandhan 2026 in India",
  metaTitle: "Raksha Bandhan 2026 in India | Birthdayreminders",
  body: [
    "<h2>When is Raksha Bandhan in 2026?</h2>",
    "<p><strong>Raksha Bandhan 2026 falls on Friday, August 28.</strong> The date moves every year.</p>",
    "<p>2026 \u2014 Friday, August 28</p>",
    "<p>2027 \u2014 Tuesday, August 17</p>",
    "<h2>The takeaway</h2>",
    "<p>Raksha Bandhan 2026 is Friday, August 28, close enough that it's worth setting a reminder now rather than relying on memory.</p>",
  ].join(""),
};

describe("Day 23: Raksha Bandhan moves to 2027", () => {
  it("changes the title, heading, answer and takeaway, and keeps the year list", () => {
    const { next, changes } = updateDay23Post(LIVE);
    expect(changes).toHaveLength(3);
    expect(next.title).toBe("Raksha Bandhan 2027 in India");
    expect(buildPostTitle({ title: next.title!, metaTitle: next.metaTitle })).toEqual({
      absolute: "Raksha Bandhan 2027 in India | Birthdayreminders",
    });
    expect(next.body).toContain("<h2>When is Raksha Bandhan in 2027?</h2>");
    expect(next.body).toContain(`<strong>${DAY23_ANSWER}.</strong>`);
    expect(next.body).toContain("<p>Raksha Bandhan 2027 is Tuesday, August 17, and it's worth setting a reminder now");
    expect(next.body).toContain("<p>2026 \u2014 Friday, August 28</p><p>2027 \u2014 Tuesday, August 17</p>");
    expect(next.body!.match(/2026/g)).toHaveLength(1);
    expect(sanitizePostHtml(next.body!)).toContain(DAY23_ANSWER);
  });

  it("works whatever way the apostrophe is saved", () => {
    for (const quote of ["&#39;", "\u2019"]) {
      const { next } = updateDay23Post({ ...LIVE, body: LIVE.body.replace("it's", `it${quote}s`) });
      expect(next.body).toContain(`August 17, and it${quote}s worth`);
    }
  });

  it("changes nothing the second time", () => {
    const first = updateDay23Post(LIVE);
    expect(updateDay23Post({ ...LIVE, ...first.next })).toEqual({ next: {}, changes: [] });
  });

  it("fixes a title left behind when the body was already updated", () => {
    const { body } = updateDay23Post(LIVE).next;
    expect(Object.keys(updateDay23Post({ ...LIVE, body }).next)).toEqual(["title", "metaTitle"]);
  });

  it("leaves a missing or reworded post alone", () => {
    expect(updateDay23Post(null).changes).toEqual([]);
    const body = "<p>Rakhi is on 28 August this year.</p>";
    expect(updateDay23Post({ ...LIVE, body })).toEqual({ next: {}, changes: [] });
  });
});
