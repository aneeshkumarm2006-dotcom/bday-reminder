import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 30-day plan Day 6: the old long URL must answer with a real 301 (the plan's
  // redirect checker expects 301, and Next's permanentRedirect() sends 308).
  // The database redirect rule stays as the fallback.
  async redirects() {
    return [
      {
        source: "/blog/the-best-birthday-reminder-apps-in-2025-honest-comparison-for-busy-people",
        destination: "/blog/best-birthday-reminder-apps",
        statusCode: 301,
      },
      // 30-day plan, Day 7: the old countdown guide gives way to the countdown
      // tool. This rule wins over the post, which is still in the database.
      {
        source: "/blog/how-many-days-until-your-birthday-a-complete-birthday-countdown-guide",
        destination: "/birthday-countdown",
        statusCode: 301,
      },
      // 30-day plan, Day 19: two old countdown posts give way to the ideas post.
      {
        source: "/blog/make-every-birthday-more-exciting-with-a-countdown",
        destination: "/blog/birthday-countdown-ideas",
        statusCode: 301,
      },
      {
        source: "/blog/birthday-countdowns-are-a-thing-im-obsessed",
        destination: "/blog/birthday-countdown-ideas",
        statusCode: 301,
      },
      // 30-day plan, Day 22: three posts merged into one.
      {
        source: "/blog/never-miss-an-important-birthday-again",
        destination: "/blog/how-to-never-forget-a-birthday-again",
        statusCode: 301,
      },
      {
        source: "/blog/a-simple-guide-to-remembering-important-birthdays",
        destination: "/blog/how-to-never-forget-a-birthday-again",
        statusCode: 301,
      },
      {
        source: "/blog/simple-ways-to-stay-organized-for-every-birthday",
        destination: "/blog/how-to-never-forget-a-birthday-again",
        statusCode: 301,
      },
      // January plan, Jan 2: two posts on golden anniversary decor become one.
      {
        source: "/blog/50th-anniversary-decorations",
        destination: "/blog/50th-anniversary-color-ideas-create-a-beautiful-golden-celebration",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
