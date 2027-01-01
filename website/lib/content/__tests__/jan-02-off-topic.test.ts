import { describe, expect, it } from "vitest";

import nextConfig from "../../../next.config";
import { JAN2_KEEP_SLUG, JAN2_RETIRED } from "../migrations/jan-02-off-topic";

describe("Jan 2: off-topic posts", () => {
  it("keeps the post with clicks, the close call and the two the plan wants to keep", () => {
    for (const slug of [
      JAN2_KEEP_SLUG,
      "10-beautiful-pink-flowers-that-add-color-to-every-celebration",
      "raksha-bandhan",
      "how-do-roman-numerals-work",
    ]) {
      expect(slug in JAN2_RETIRED, slug).toBe(false);
    }
    expect(Object.keys(JAN2_RETIRED)).toHaveLength(9);
  });

  it("answers a 301 from next.config for every retired post that has a target", async () => {
    const rules = (await nextConfig.redirects?.()) ?? [];
    for (const [slug, to] of Object.entries(JAN2_RETIRED)) {
      const rule = rules.find((r) => r.source === `/blog/${slug}`);
      if (to) expect(rule).toMatchObject({ destination: to, statusCode: 301 });
      else expect(rule, slug).toBeUndefined();
    }
  });
});
