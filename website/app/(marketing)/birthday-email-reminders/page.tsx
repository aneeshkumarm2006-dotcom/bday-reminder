import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Faq } from "@/components/marketing/landing-sections";
import { PageGraph } from "@/components/page-graph";
import { buttonVariants } from "@/components/ui/button";
import {
  EMAIL_CTA,
  EMAIL_CTA_HREF,
  EMAIL_DESCRIPTION,
  EMAIL_FAQ,
  EMAIL_H1,
  EMAIL_LEAD,
  EMAIL_PATH,
  EMAIL_SECTIONS,
  EMAIL_TABLE,
  EMAIL_TITLE,
} from "@/lib/content/birthday-email-reminders-page";
import { getPageMeta } from "@/lib/content/get";
import { metadataForPath } from "@/lib/content/metadata";

/**
 * 30-day plan, Day 12: birthday email reminders.
 *
 * A plain content page: the answer sits under the H1, a button goes to
 * /signup, then the table, the copy and the FAQ. The copy is in
 * `lib/content/birthday-email-reminders-page.ts` (where the tests count its
 * words); the title and description can still be tuned on /seoteam/meta.
 * Being a real route file, it wins over the page builder's `[slug]`
 * catch-all, and the slug is reserved.
 */
export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return metadataForPath(EMAIL_PATH, { absoluteTitle: true });
}

export default async function BirthdayEmailRemindersRoute() {
  const meta = await getPageMeta(EMAIL_PATH);

  return (
    <>
      <PageGraph
        path={EMAIL_PATH}
        name={meta.title || EMAIL_TITLE}
        description={meta.description || EMAIL_DESCRIPTION}
        about="app"
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Birthday email reminders" }]}
        faq={EMAIL_FAQ.items.map((item) => ({ q: item.q, a: item.a }))}
        customJsonLd={meta.customJsonLd}
      />

      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(60%_60%_at_50%_0%,var(--biro-tint),transparent_70%)] opacity-70"
        />
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-12 pt-14 text-center sm:pt-20">
          <h1 className="max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
            {EMAIL_H1}
          </h1>
          <p className="mt-4 max-w-xl text-balance text-lg leading-relaxed text-ink-secondary">
            {EMAIL_LEAD.join(" ")}
          </p>
          <Link
            href={EMAIL_CTA_HREF}
            className={`${buttonVariants({ size: "lg" })} mt-8 gap-2 hover:-translate-y-0.5`}
          >
            {EMAIL_CTA}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-2xl px-5 py-12">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink sm:text-3xl">
          {EMAIL_TABLE.heading}
        </h2>
        <p className="mt-3 leading-relaxed text-ink-secondary">{EMAIL_TABLE.intro}</p>
        <div className="mt-6 overflow-x-auto rounded-lg border border-border-subtle">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Birthday email reminder settings and their defaults</caption>
            <thead className="border-b border-border-subtle bg-surface-sunken text-xs text-ink-muted">
              <tr>
                {EMAIL_TABLE.columns.map((column) => (
                  <th key={column} scope="col" className="px-4 py-2.5 font-medium">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {EMAIL_TABLE.rows.map(([setting, choice, start]) => (
                <tr key={setting} className="border-b border-border-subtle last:border-0">
                  <th scope="row" className="px-4 py-3 font-medium text-ink">
                    {setting}
                  </th>
                  <td className="px-4 py-3 text-ink-secondary">{choice}</td>
                  <td className="px-4 py-3 text-ink-secondary">{start}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-2xl flex-col gap-12 px-5 py-8">
        {EMAIL_SECTIONS.map((section) => (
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
          id: "birthday-email-reminders-faq",
          type: "faq",
          visible: true,
          anchor: "faq",
          heading: EMAIL_FAQ.heading,
          sub: EMAIL_FAQ.sub,
          items: EMAIL_FAQ.items,
        }}
      />
    </>
  );
}
