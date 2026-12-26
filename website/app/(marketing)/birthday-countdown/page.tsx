import type { Metadata } from "next";
import Link from "next/link";

import { BirthdayCountdownTool, CountdownMonthTable } from "@/components/marketing/birthday-countdown-tool";
import { HalfBirthdayToolLink } from "@/components/marketing/half-birthday-tool-link";
import { Faq } from "@/components/marketing/landing-sections";
import { ToolLinkStrip } from "@/components/marketing/tool-link-strip";
import { PageGraph } from "@/components/page-graph";
import {
  COUNTDOWN_FAQ,
  COUNTDOWN_H1,
  COUNTDOWN_LEAD,
  COUNTDOWN_PATH,
  COUNTDOWN_RESULT_CTA,
  COUNTDOWN_SECTIONS,
  COUNTDOWN_TABLE,
  COUNTDOWN_TITLE,
  COUNTDOWN_DESCRIPTION,
} from "@/lib/content/birthday-countdown-page";
import { getPageMeta } from "@/lib/content/get";
import { metadataForPath } from "@/lib/content/metadata";

/**
 * 30-day plan, Day 7: the free birthday countdown tool.
 *
 * A tool page, so the calculator comes first and the copy under it is short.
 * The copy is in `lib/content/birthday-countdown-page.ts` (where the tests
 * count its words); the title and description can still be tuned on
 * /seoteam/meta like any other route. Being a real route file, it also wins
 * over the page builder's `[slug]` catch-all, and the slug is reserved.
 *
 * ISR like the keyword pages: the month table is server-rendered from the
 * server's date so crawlers see real numbers, and the browser recomputes it
 * from the viewer's own date as soon as it hydrates.
 */
export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return metadataForPath(COUNTDOWN_PATH, { absoluteTitle: true });
}

export default async function BirthdayCountdownRoute() {
  const meta = await getPageMeta(COUNTDOWN_PATH);
  const now = new Date();
  const serverToday = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

  return (
    <>
      <PageGraph
        path={COUNTDOWN_PATH}
        name={meta.title || COUNTDOWN_TITLE}
        description={meta.description || COUNTDOWN_DESCRIPTION}
        about="app"
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Birthday countdown" }]}
        faq={COUNTDOWN_FAQ.items.map((item) => ({ q: item.q, a: item.a }))}
        customJsonLd={meta.customJsonLd}
      />

      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(60%_60%_at_50%_0%,var(--biro-tint),transparent_70%)] opacity-70"
        />
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-12 pt-14 text-center sm:pt-20">
          <h1 className="max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
            {COUNTDOWN_H1}
          </h1>
          <p className="mt-4 max-w-xl text-balance text-lg leading-relaxed text-ink-secondary">
            {COUNTDOWN_LEAD.join(" ")}
          </p>
          <div className="mt-8 w-full">
            <BirthdayCountdownTool ctaLabel={COUNTDOWN_RESULT_CTA} />
          </div>
        </div>
      </section>

      {/* 30-day plan, Day 8: the sister tool for half birthdays. */}
      <HalfBirthdayToolLink />

      {/* 30-day plan, Day 18: points at the Instagram and Snapchat countdown post. */}
      <ToolLinkStrip tools={["countdown-social-post", "countdown-ideas-post"]} />

      <section className="mx-auto w-full max-w-2xl px-5 py-12">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink sm:text-3xl">
          {COUNTDOWN_TABLE.heading}
        </h2>
        <p className="mt-3 leading-relaxed text-ink-secondary">{COUNTDOWN_TABLE.intro}</p>
        <div className="mt-6">
          <CountdownMonthTable serverToday={serverToday} columns={COUNTDOWN_TABLE.columns} />
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-2xl flex-col gap-12 px-5 py-8">
        {COUNTDOWN_SECTIONS.map((section) => (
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
          id: "birthday-countdown-faq",
          type: "faq",
          visible: true,
          anchor: "faq",
          heading: COUNTDOWN_FAQ.heading,
          sub: COUNTDOWN_FAQ.sub,
          items: COUNTDOWN_FAQ.items,
        }}
      />
    </>
  );
}
