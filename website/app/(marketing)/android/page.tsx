import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Faq } from "@/components/marketing/landing-sections";
import { PageGraph } from "@/components/page-graph";
import { buttonVariants } from "@/components/ui/button";
import { StoreBadge } from "@/components/marketing/store-badges";
import { ToolLinkStrip } from "@/components/marketing/tool-link-strip";
import {
  ANDROID_CTA,
  ANDROID_CTA_HREF,
  ANDROID_DESCRIPTION,
  ANDROID_FAQ,
  ANDROID_H1,
  ANDROID_LEAD,
  ANDROID_PATH,
  ANDROID_SECTIONS,
  ANDROID_TABLE,
  ANDROID_TITLE,
} from "@/lib/content/android-page";
import { getPageMeta, getSiteSettings } from "@/lib/content/get";
import { metadataForPath } from "@/lib/content/metadata";

/**
 * 30-day plan, Day 13: birthday reminder app for Android.
 *
 * An app page: the answer sits under the H1, then the Google Play badge (from
 * Site settings, so it follows the store URL there) and a button to /signup,
 * then the table, the copy and the FAQ. The copy is in
 * `lib/content/android-page.ts` (where the tests count its words); the title
 * and description can still be tuned on /seoteam/meta.
 * Being a real route file, it wins over the page builder's `[slug]`
 * catch-all, and the slug is reserved.
 */
export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return metadataForPath(ANDROID_PATH, { absoluteTitle: true });
}

export default async function AndroidRoute() {
  const [meta, settings] = await Promise.all([getPageMeta(ANDROID_PATH), getSiteSettings()]);

  return (
    <>
      <PageGraph
        path={ANDROID_PATH}
        name={meta.title || ANDROID_TITLE}
        description={meta.description || ANDROID_DESCRIPTION}
        about="app"
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Android app" }]}
        faq={ANDROID_FAQ.items.map((item) => ({ q: item.q, a: item.a }))}
        customJsonLd={meta.customJsonLd}
      />

      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(60%_60%_at_50%_0%,var(--biro-tint),transparent_70%)] opacity-70"
        />
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-12 pt-14 text-center sm:pt-20">
          <h1 className="max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
            {ANDROID_H1}
          </h1>
          <p className="mt-4 max-w-xl text-balance text-lg leading-relaxed text-ink-secondary">
            {ANDROID_LEAD.join(" ")}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <StoreBadge platform="googlePlay" config={settings.appStores.googlePlay} appName="Circle the date" />
            <Link
              href={ANDROID_CTA_HREF}
              className={`${buttonVariants({ size: "lg", variant: "secondary" })} gap-2 hover:-translate-y-0.5`}
            >
              {ANDROID_CTA}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 30-day plan, Day 16: points at the Google Calendar birthday post. */}
      <ToolLinkStrip tools={["google-calendar-post", "facebook-post"]} />

      <section className="mx-auto w-full max-w-2xl px-5 py-12">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink sm:text-3xl">
          {ANDROID_TABLE.heading}
        </h2>
        <p className="mt-3 leading-relaxed text-ink-secondary">{ANDROID_TABLE.intro}</p>
        <div className="mt-6 overflow-x-auto rounded-lg border border-border-subtle">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Birthday reminder app features on Android</caption>
            <thead className="border-b border-border-subtle bg-surface-sunken text-xs text-ink-muted">
              <tr>
                {ANDROID_TABLE.columns.map((column) => (
                  <th key={column} scope="col" className="px-4 py-2.5 font-medium">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ANDROID_TABLE.rows.map(([feature, detail]) => (
                <tr key={feature} className="border-b border-border-subtle last:border-0">
                  <th scope="row" className="px-4 py-3 font-medium text-ink">
                    {feature}
                  </th>
                  <td className="px-4 py-3 text-ink-secondary">{detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-2xl flex-col gap-12 px-5 py-8">
        {ANDROID_SECTIONS.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink">
              {section.heading}
            </h2>
            {section.paragraphs.map((parts, i) => (
              <p key={i} className="mt-4 text-pretty leading-relaxed text-ink-secondary">
                {parts.map((part, j) =>
                  typeof part === "string" ? (
                    part
                  ) : (
                    <Link
                      key={j}
                      href={part.href}
                      className="font-medium text-biro underline underline-offset-4 hover:text-biro-hover"
                    >
                      {part.text}
                    </Link>
                  ),
                )}
              </p>
            ))}
          </section>
        ))}
      </div>

      <Faq
        content={{
          id: "android-faq",
          type: "faq",
          visible: true,
          anchor: "faq",
          heading: ANDROID_FAQ.heading,
          sub: ANDROID_FAQ.sub,
          items: ANDROID_FAQ.items,
        }}
      />
    </>
  );
}
