import type { Metadata } from "next";
import Link from "next/link";

import { BirthdayCalendarTemplateTool } from "@/components/marketing/birthday-calendar-template-tool";
import { Faq } from "@/components/marketing/landing-sections";
import { PageGraph } from "@/components/page-graph";
import { getPageMeta } from "@/lib/content/get";
import {
  CAL_CTA,
  CAL_DESCRIPTION,
  CAL_FAQ,
  CAL_H1,
  CAL_LEAD,
  CAL_PATH,
  CAL_SECTIONS,
  CAL_TABLE,
  CAL_TITLE,
} from "@/lib/content/birthday-calendar-template-page";
import { metadataForPath } from "@/lib/content/metadata";

/**
 * 30-day plan, Day 11: the free birthday calendar template.
 *
 * Built like Day 10's /birthday-list-template: the calendar and its download
 * buttons come first and the copy under it is short. The copy is in
 * `lib/content/birthday-calendar-template-page.ts` (where the tests count its
 * words); the title and description can still be tuned on /seoteam/meta.
 * Being a real route file, it wins over the page builder's `[slug]`
 * catch-all, and the slug is reserved.
 */
export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return metadataForPath(CAL_PATH, { absoluteTitle: true });
}

export default async function BirthdayCalendarTemplateRoute() {
  const meta = await getPageMeta(CAL_PATH);
  
  return (
    <>
      <PageGraph
        path={CAL_PATH}
        name={meta.title || CAL_TITLE}
        description={meta.description || CAL_DESCRIPTION}
        about="app"
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Birthday calendar template" }]}
        faq={CAL_FAQ.items.map((item) => ({ q: item.q, a: item.a }))}
        customJsonLd={meta.customJsonLd}
      />

      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(60%_60%_at_50%_0%,var(--biro-tint),transparent_70%)] opacity-70"
        />
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-12 pt-14 text-center sm:pt-20">
          <h1 className="max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
            {CAL_H1}
          </h1>
          <p className="mt-4 max-w-xl text-balance text-lg leading-relaxed text-ink-secondary">
            {CAL_LEAD.join(" ")}
          </p>
          <div className="mt-8 w-full">
            <BirthdayCalendarTemplateTool ctaLabel={CAL_CTA} />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-2xl px-5 py-12">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink sm:text-3xl">
          {CAL_TABLE.heading}
        </h2>
        <p className="mt-3 leading-relaxed text-ink-secondary">{CAL_TABLE.intro}</p>
        <div className="mt-6 overflow-x-auto rounded-lg border border-border-subtle">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Birthday calendar template formats and how to get each one</caption>
            <thead className="border-b border-border-subtle bg-surface-sunken text-xs text-ink-muted">
              <tr>
                {CAL_TABLE.columns.map((column) => (
                  <th key={column} scope="col" className="px-4 py-2.5 font-medium">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CAL_TABLE.rows.map(([format, how, best]) => (
                <tr key={format} className="border-b border-border-subtle last:border-0">
                  <th scope="row" className="px-4 py-3 font-medium text-ink">
                    {format}
                  </th>
                  <td className="px-4 py-3 text-ink-secondary">{how}</td>
                  <td className="px-4 py-3 text-ink-secondary">{best}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-2xl flex-col gap-12 px-5 py-8">
        {CAL_SECTIONS.map((section) => (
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
          id: "birthday-calendar-template-faq",
          type: "faq",
          visible: true,
          anchor: "faq",
          heading: CAL_FAQ.heading,
          sub: CAL_FAQ.sub,
          items: CAL_FAQ.items,
        }}
      />
    </>
  );
}
