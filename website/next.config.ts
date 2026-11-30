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
    ];
  },
};

export default nextConfig;
