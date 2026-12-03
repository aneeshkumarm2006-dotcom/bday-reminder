import type { Metadata } from "next";
import Link from "next/link";

import { HalfBirthdayTool } from "@/components/marketing/half-birthday-tool";
import { Faq } from "@/components/marketing/landing-sections";
import { PageGraph } from "@/components/page-graph";
import { getPageMeta } from "@/lib/content/get";
import {
  HALF_DESCRIPTION,
  HALF_FAQ,
  HALF_H1,
  HALF_LEAD,
  HALF_PATH,
  HALF_RESULT_CTA,
  HALF_SECTIONS,
  HALF_TABLE,
  HALF_TITLE,
} from "@/lib/content/half-birthday-page";
import { metadataForPath } from "@/lib/content/metadata";
import { halfBirthdayMonthTable } from "@/lib/half-birthday";

/**
 * 30-day plan, Day 8: the free half birthday calculator.
 *
 * Built like Day 7's /birthday-countdown: the calculator comes first and the
 * copy under it is short. The copy is in `lib/content/half-birthday-page.ts`
 * (where the tests count its words); the title and description can still be
 * tuned on /seoteam/meta. Being a real route file, it wins over the page
 * builder's `[slug]` catch-all, and the slug is reserved.
 *
 * The month table never changes, so it's plain server-rendered HTML.
 */
export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return metadataForPath(HALF_PATH, { absoluteTitle: true });
}

export default async function HalfBirthdayCalculatorRoute() {
  const meta = await getPageMeta(HALF_PATH);
  const rows = halfBirthdayMonthTable();

  return (
    <>
      <PageGraph
        path={HALF_PATH}
        name={meta.title || HALF_TITLE}
        description={meta.description || HALF_DESCRIPTION}
        about="app"
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Half birthday calculator" }]}
        faq={HALF_FAQ.items.map((item) => ({ q: item.q, a: item.a }))}
        customJsonLd={meta.customJsonLd}
      />

      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(60%_60%_at_50%_0%,var(--biro-tint),transparent_70%)] opacity-70"
        />
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-12 pt-14 text-center sm:pt-20">
          <h1 className="max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
            {HALF_H1}
          </h1>
          <p className="mt-4 max-w-xl text-balance text-lg leading-relaxed text-ink-secondary">
            {HALF_LEAD.join(" ")}
          </p>
          <div className="mt-8 w-full">
            <HalfBirthdayTool ctaLabel={HALF_RESULT_CTA} />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-2xl px-5 py-12">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink sm:text-3xl">
          {HALF_TABLE.heading}
        </h2>
        <p className="mt-3 leading-relaxed text-ink-secondary">{HALF_TABLE.intro}</p>
        <div className="mt-6 overflow-x-auto rounded-lg border border-border-subtle">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Each birthday month and its half birthday month</caption>
            <thead className="border-b border-border-subtle bg-surface-sunken text-xs text-ink-muted">
              <tr>
                {HALF_TABLE.columns.map((column) => (
                  <th key={column} scope="col" className="px-4 py-2.5 font-medium">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.birthday} className="border-b border-border-subtle last:border-0">
                  <th scope="row" className="px-4 py-3 font-medium text-ink">
                    {row.birthday}
                  </th>
                  <td className="px-4 py-3 text-ink-secondary">{row.half}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-2xl flex-col gap-12 px-5 py-8">
        {HALF_SECTIONS.map((section) => (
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
          id: "half-birthday-faq",
          type: "faq",
          visible: true,
          anchor: "faq",
          heading: HALF_FAQ.heading,
          sub: HALF_FAQ.sub,
          items: HALF_FAQ.items,
        }}
      />
    </>
  );
}
