import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CountdownToolLink } from "@/components/marketing/countdown-tool-link";
import { SeoLandingPage } from "@/components/marketing/seo-landing";
import { ToolLinkStrip } from "@/components/marketing/tool-link-strip";
import { getSeoPageContent } from "@/lib/content/get";
import { seoLandingMetadata } from "@/lib/content/metadata";

/** Keyword landing page — see `/birthday-calendar/page.tsx` for how these work. */
export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return seoLandingMetadata("birthday-countdown-app");
}

export default async function BirthdayCountdownAppRoute() {
  const page = await getSeoPageContent("birthday-countdown-app", "published");
  if (!page) notFound();

  return (
    <>
      <SeoLandingPage page={page} afterHero={
          <>
            <CountdownToolLink />
            <ToolLinkStrip tools={["android", "ios", "countdown-social-post", "countdown-ideas-post"]} />
          </>
        } />
    </>
  );
}
