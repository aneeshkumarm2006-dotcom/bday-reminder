import { Plus } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { CircleIcon } from "@/components/circle-icon";
import {
  AppDemo,
  AppHighlights,
  AppScreensGallery,
  ScreenPhone,
} from "@/components/marketing/app-screens";
import { PageBlocks } from "@/components/marketing/page-blocks";
import { StoreBadges, anyStoreLive } from "@/components/marketing/store-badges";
import { PhotoBand } from "@/components/marketing/photo-band";
import { ContentIcon } from "@/components/content-icon";
import { PostCard } from "@/components/blog/post-card";
import { Reveal } from "@/components/reveal";
import { HeroTodayRing, StepRing } from "@/components/today-rings";
import { buttonVariants } from "@/components/ui/button";
import { isDbConfigured } from "@/lib/blog/db";
import { getPublishedPosts } from "@/lib/blog/posts";
import type {
  BlocksSection as BlocksSectionContent,
  FaqSection as FaqSectionContent,
  FeaturePreview,
  FeaturesSection as FeaturesSectionContent,
  GetTheAppSection as GetTheAppSectionContent,
  HeroSection as HeroSectionContent,
  HowItWorksSection as HowItWorksSectionContent,
  LandingSection,
  LatestPostsSection as LatestPostsSectionContent,
  PhotoSection as PhotoSectionContent,
  ValuePropSection as ValuePropSectionContent,
} from "@/lib/content/types";

/**
 * The landing page's sections as pure, props-driven renderers.
 *
 * Every class name, animation, and layout decision here is exactly what used to
 * live inline in `app/(marketing)/page.tsx` — only the *copy* became data. That
 * split is the whole point of the section-based editor: the SEO team can rewrite
 * or reorder anything and the result is still on-brand, because the design
 * isn't editable, only the words are.
 */

/** Renders an ordered section list, skipping hidden ones. */
export function LandingSections({ sections }: { sections: LandingSection[] }) {
  return (
    <>
      {sections
        .filter((section) => section.visible)
        .map((section) => (
          <LandingSectionRenderer key={section.id} section={section} />
        ))}
    </>
  );
}

function LandingSectionRenderer({ section }: { section: LandingSection }) {
  switch (section.type) {
    case "hero":
      return <Hero content={section} />;
    case "valueProp":
      return <ValueProp content={section} />;
    case "features":
      return <Features content={section} />;
    case "howItWorks":
      return <HowItWorks content={section} />;
    case "latestPosts":
      return <LatestPosts content={section} />;
    case "faq":
      return <Faq content={section} />;
    case "getTheApp":
      return <GetTheApp content={section} />;
    case "blocks":
      return <BlocksBand content={section} />;
    case "photo":
      return <PhotoSectionBand content={section} />;
    default:
      return null;
  }
}

export function previewFor(preview: FeaturePreview) {
  switch (preview) {
    // Real screenshots of the shipping app, not drawn mocks.
    case "app":
      return <ScreenPhone id="people" />;
    case "reminder":
      return <ScreenPhone id="reminders" />;
    case "widget":
      return <ScreenPhone id="widget" />;
    default:
      return null;
  }
}

/* --------------------------- feature row & card --------------------------- */

/**
 * The two feature primitives are exported because the keyword landing pages
 * (`components/marketing/seo-landing.tsx`) render the same shapes from their own
 * content type. Structural props rather than the `FeatureRow`/`FeatureCard`
 * content types, so both callers fit without either importing the other's model.
 */
export interface FeatureRowContent {
  icon: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  preview: FeaturePreview;
}

export interface FeatureCardContent {
  icon: string;
  title: string;
  body: ReactNode;
  /** Landing cards have none; SEO pages carry the brief's bullets through. */
  points?: string[];
}

/** A feature told at full width, beside its rendered product shot. */
export function FeatureRowBlock({
  row,
  reverse = false,
}: {
  row: FeatureRowContent;
  reverse?: boolean;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <Reveal className={`group ${reverse ? "lg:order-2" : ""}`}>
        {/* Headline features get the filled circle, like today's date. */}
        <CircleIcon
          size="lg"
          variant="filled"
          className="transition-transform duration-300 ease-out group-hover:scale-110"
        >
          <ContentIcon name={row.icon} size={24} />
        </CircleIcon>
        <p className="mt-4 text-sm font-medium text-biro">{row.eyebrow}</p>
        <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.01em] text-ink">
          {row.title}
        </h3>
        <p className="mt-3 text-pretty leading-relaxed text-ink-secondary">{row.body}</p>
        <FeaturePoints points={row.points} />
      </Reveal>

      <Reveal delay={0.05} className={`flex justify-center ${reverse ? "lg:order-1" : ""}`}>
        <div className="transition-transform duration-500 ease-out hover:scale-[1.02]">
          {previewFor(row.preview)}
        </div>
      </Reveal>
    </div>
  );
}

/** A supporting feature, in the card grid. */
export function FeatureCardBlock({ card }: { card: FeatureCardContent }) {
  return (
    <div className="group h-full rounded-lg border border-border-subtle bg-surface p-5 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-biro/40 hover:shadow-[0_14px_34px_-18px_rgba(44,75,216,0.45)]">
      <CircleIcon
        size="md"
        className="transition-transform duration-300 ease-out group-hover:scale-110"
      >
        <ContentIcon name={card.icon} size={20} />
      </CircleIcon>
      <h3 className="mt-4 font-display text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-biro">
        {card.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{card.body}</p>
      {card.points && card.points.length > 0 && <FeaturePoints points={card.points} compact />}
    </div>
  );
}

/** The biro-dot bullet list, shared by rows and cards. */
export function FeaturePoints({
  points,
  compact = false,
}: {
  points: string[];
  compact?: boolean;
}) {
  if (points.length === 0) return null;
  return (
    <ul className={`flex flex-col ${compact ? "mt-4 gap-2" : "mt-5 gap-2.5"}`}>
      {points.map((point) => (
        <li
          key={point}
          className="flex items-start gap-2.5 text-sm text-ink-secondary transition-colors duration-200 hover:text-ink [&:hover_span]:scale-150"
        >
          <span
            aria-hidden="true"
            className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-biro transition-transform duration-200 ease-out"
          />
          {point}
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------- hero ---------------------------------- */

/**
 * The hero: copy and the store badges on the left, the looping app demo on the
 * right (stacked under the copy on phones).
 *
 * When at least one store is live, its badge is the primary action and the
 * primary CTA becomes a quieter "on a computer?" link to the web app. With no
 * store live the hero falls back to the two ordinary buttons, so it never leads
 * with a "coming soon" chip.
 */
export async function Hero({ content }: { content: HeroSectionContent }) {
  const storesLive = await anyStoreLive();
  const primary = content.primaryCta;
  const secondary = content.secondaryCta;

  return (
    <>
      <section className="relative overflow-hidden">
        {/* A single, quiet biro-tint wash - no second accent (DESIGN.md §1). */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(60%_60%_at_30%_0%,var(--biro-tint),transparent_70%)] opacity-70"
        />
        <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-5 pb-16 pt-12 sm:pt-20 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col items-start gap-6" data-cta-location="hero">
            {content.badge && (
              <span className="inline-flex items-center rounded-full bg-biro-tint px-3.5 py-1.5 text-xs font-semibold text-biro-pressed sm:text-sm">
                {content.badge}
              </span>
            )}

            <h1 className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-6xl">
              {content.heading}
            </h1>
            {content.tagline && (
              <p className="-mt-2 font-display text-2xl font-semibold tracking-[-0.01em] text-biro-pressed sm:text-3xl">
                {content.tagline}
              </p>
            )}
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-ink-secondary">
              {content.subheading}
            </p>

            {storesLive ? (
              <div className="flex flex-col gap-3">
                {content.storeLead && (
                  <p className="text-sm font-semibold text-ink">{content.storeLead}</p>
                )}
                <StoreBadges onlyLive className="" appName="Circle the date" />
                {primary.label && (
                  <p className="text-sm text-ink-secondary">
                    On a computer?{" "}
                    <Link
                      href={primary.href}
                      data-cta="hero_primary"
                      className="font-semibold text-biro hover:text-biro-hover"
                    >
                      {primary.label} →
                    </Link>
                  </p>
                )}
              </div>
            ) : (
              <div className="flex flex-col gap-3 sm:flex-row">
                {primary.label && (
                  <Link
                    href={primary.href}
                    data-cta="hero_primary"
                    className={`${buttonVariants({ size: "lg" })} hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(44,75,216,0.6)]`}
                  >
                    {primary.label}
                  </Link>
                )}
                {secondary.label && (
                  <Link
                    href={secondary.href}
                    data-cta="hero_secondary"
                    className={`${buttonVariants({ variant: "secondary", size: "lg" })} hover:-translate-y-0.5`}
                  >
                    {secondary.label}
                  </Link>
                )}
              </div>
            )}

            {content.footnote && <p className="text-sm text-ink-muted">{content.footnote}</p>}
          </div>

          <Reveal className="flex justify-center">
            <AppDemo />
          </Reveal>
        </div>
      </section>

      {content.showAppScreens && (
        <>
          <AppHighlights />
          <AppScreensGallery />
        </>
      )}
    </>
  );
}

/* -------------------------------- value prop ------------------------------ */

export function ValueProp({ content }: { content: ValuePropSectionContent }) {
  const { lead, muted, mid, accent, tail } = content.headingParts;
  return (
    <section className="border-y border-border-subtle bg-surface-sunken/60">
      <div className="mx-auto w-full max-w-3xl px-5 py-16 text-center">
        <Reveal>
          <h2 className="text-balance font-display text-2xl font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-3xl">
            {lead} <span className="text-ink-muted">{muted}</span>
            {mid}
            <br className="hidden sm:block" /> <span className="text-biro">{accent}</span>{" "}
            {tail}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-ink-secondary">
            {content.body}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- features ------------------------------- */

const FAMILY_CALENDAR = "family birthday calendar";

/** Links the words "family birthday calendar" to that page; the copy stays as saved in /seoteam. */
export function linkFamilyCalendar(body: string): ReactNode {
  const at = body.indexOf(FAMILY_CALENDAR);
  if (at === -1) return body;
  return (
    <>
      {body.slice(0, at)}
      <Link href="/family-birthday-calendar" className="font-medium text-biro underline underline-offset-4">
        {FAMILY_CALENDAR}
      </Link>
      {body.slice(at + FAMILY_CALENDAR.length)}
    </>
  );
}

export function Features({ content }: { content: FeaturesSectionContent }) {
  return (
    <section
      id={content.anchor}
      className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 py-20"
    >
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.01em] text-ink">
          {content.heading}
        </h2>
        <p className="mt-4 text-ink-secondary">{content.sub}</p>
      </Reveal>

      {content.rows.length > 0 && (
        <div className="mt-14 flex flex-col gap-20">
          {content.rows.map((row) => (
            <FeatureRowBlock key={row.id} row={row} reverse={row.reverse} />
          ))}
        </div>
      )}

      {content.cards.length > 0 && (
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.cards.map((card) => (
            <Reveal key={card.id}>
              <FeatureCardBlock card={{ ...card, body: linkFamilyCalendar(card.body) }} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

/* ------------------------------- how it works ----------------------------- */

export function HowItWorks({ content }: { content: HowItWorksSectionContent }) {
  return (
    <section
      id={content.anchor}
      className="border-y border-border-subtle bg-surface-sunken/60"
    >
      <div className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.01em] text-ink">
            {content.heading}
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {content.steps.map((step, i) => (
            <Reveal key={step.id} delay={i * 0.05}>
              <div className="group flex flex-col items-center text-center sm:items-start sm:text-left">
                <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-3">
                  {/* Offsets are relative to the viewer's today, so the flow always
                      leads up to "today" on the step dated 0. */}
                  <StepRing
                    offset={step.offset}
                    size="lg"
                    state={step.offset === 0 ? "today" : "upcoming"}
                  />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-biro">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- latest posts ----------------------------- */

export async function LatestPosts({ content }: { content: LatestPostsSectionContent }) {
  // Gracefully absent when the blog DB isn't configured, is unreachable, or has
  // no published posts yet — no empty placeholders on the marketing page.
  if (!isDbConfigured()) return null;
  let posts;
  try {
    ({ posts } = await getPublishedPosts(1, 3));
  } catch {
    return null;
  }
  if (!posts || posts.length === 0) return null;

  return (
    <section
      id={content.anchor}
      className="border-y border-border-subtle bg-surface-sunken/60"
    >
      <div className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 py-20">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.01em] text-ink">
              {content.heading}
            </h2>
            <p className="mt-3 max-w-xl text-ink-secondary">{content.sub}</p>
          </div>
          {content.ctaLabel && (
            <Link
              href="/blog"
              className={`${buttonVariants({ variant: "secondary" })} shrink-0 self-start hover:-translate-y-0.5 sm:self-auto`}
            >
              {content.ctaLabel}
            </Link>
          )}
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            // h-full + a child <a> that fills it keeps every card the same height,
            // regardless of how many lines the title wraps to.
            <Reveal key={post.id} delay={i * 0.05} className="h-full [&>a]:h-full">
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- faq ---------------------------------- */

/**
 * The FAQ accordion. It emits no JSON-LD of its own: `FAQPage` is a subtype of
 * `WebPage`, so the questions belong on the page's own node in `<PageGraph>`
 * rather than in a second, competing page entity. Each route passes the same
 * `items` array to both, so the two still can't drift.
 */
export function Faq({ content }: { content: FaqSectionContent }) {
  return (
    <section
      id={content.anchor}
      className="mx-auto w-full max-w-3xl scroll-mt-20 px-5 py-20"
    >
      <Reveal className="text-center">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.01em] text-ink">
          {content.heading}
        </h2>
        <p className="mt-4 text-ink-secondary">{content.sub}</p>
      </Reveal>

      <div className="mt-12 flex flex-col gap-3">
        {content.items.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.03}>
            <details className="group rounded-lg border border-border-subtle bg-surface px-5 transition-colors duration-300 hover:border-biro/40 open:border-biro/40">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-base font-medium text-ink transition-colors duration-200 group-hover:text-biro [&::-webkit-details-marker]:hidden">
                {item.q}
                {/* A ring while closed; filled, like today's date, once open. */}
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-biro text-biro transition-[transform,background-color,color] duration-300 ease-out group-open:rotate-45 group-open:bg-biro group-open:text-paper"
                >
                  <Plus size={16} strokeWidth={2.6} />
                </span>
              </summary>
              <p className="pb-5 text-pretty leading-relaxed text-ink-secondary">
                {item.a}
              </p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- blocks band ------------------------------ */

/**
 * The homepage's own page-builder slot.
 *
 * Everything else in this file is a designed section whose shape is fixed; this
 * one renders whatever blocks the admin dropped into it, in order. It is what
 * makes "add an image here" or "put a table between these two sections" a
 * content change rather than a code change — and because the blocks reuse the
 * same visual language, adding one still can't take the page off-brand.
 */
/**
 * The homepage's photograph, rendered by the same component the keyword pages
 * use so the two can never drift apart.
 */
export function PhotoSectionBand({ content }: { content: PhotoSectionContent }) {
  return (
    <PhotoBand
      photo={content.photo}
      heading={content.heading}
      sub={content.sub}
      anchor={content.anchor}
    />
  );
}

export function BlocksBand({ content }: { content: BlocksSectionContent }) {
  if (content.blocks.length === 0) return null;

  const band =
    content.background === "sunken"
      ? "border-y border-border-subtle bg-surface-sunken/60"
      : content.background === "tint"
        ? "border-y border-border-subtle bg-biro-tint/50"
        : "";

  return (
    <section id={content.anchor || undefined} className={`scroll-mt-20 ${band}`}>
      {(content.heading || content.sub) && (
        <Reveal className="mx-auto mt-16 max-w-2xl px-5 text-center">
          {content.heading && (
            <h2 className="font-display text-3xl font-semibold tracking-[-0.01em] text-ink">
              {content.heading}
            </h2>
          )}
          {content.sub && <p className="mt-4 text-ink-secondary">{content.sub}</p>}
        </Reveal>
      )}
      <PageBlocks blocks={content.blocks} />
    </section>
  );
}

/* -------------------------------- get the app ----------------------------- */

/**
 * The closing download band: a dark card (the same in both themes, so the
 * black store badges always sit on dark), the date ring, both badges and a
 * quieter link to the web app. Rendered on the homepage and, with each page's
 * own copy, at the foot of all eight keyword pages.
 */
export function GetTheApp({ content }: { content: GetTheAppSectionContent }) {
  return (
    <section
      id={content.anchor}
      className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 py-20"
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#232020] px-6 py-12 text-[#f4f2ec] sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-2 border-[#7e93f0]/25"
          />
          <HeroTodayRing size="lg" />
          <h2 className="mt-6 max-w-2xl text-balance font-display text-3xl font-semibold tracking-[-0.01em] sm:text-4xl">
            {content.heading}
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-[#b7b2a8]">{content.body}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3" data-cta-location="get_the_app">
            {content.storeBadges && <StoreBadges className="" appName="Circle the date" tone="dark" />}
            {content.ctaLabel && (
              <Link
                href={content.ctaHref}
                data-cta="get_the_app"
                className="inline-flex h-14 items-center rounded-full border-2 border-white/25 px-6 font-semibold text-[#f4f2ec] transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/60"
              >
                {content.ctaLabel}
              </Link>
            )}
          </div>

          {content.footnote && (
            <p className="mt-5 text-sm text-[#b7b2a8]">{content.footnote}</p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
