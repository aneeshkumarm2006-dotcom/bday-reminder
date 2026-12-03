import { ArrowRight, Check, Download } from "lucide-react";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import {
  Faq,
  FeatureCardBlock,
  FeatureRowBlock,
  GetTheApp,
  HowItWorks,
  ValueProp,
  previewFor,
} from "@/components/marketing/landing-sections";
import { PageGraph } from "@/components/page-graph";
import { primaryImageId, sitePhotoNode } from "@/lib/content/page-graph";
import { Reveal } from "@/components/reveal";
import { HeroTodayRing } from "@/components/today-rings";
import { buttonVariants } from "@/components/ui/button";
import { PageBlocks } from "@/components/marketing/page-blocks";
import { PhotoBand } from "@/components/marketing/photo-band";
import { StoreBadges } from "@/components/marketing/store-badges";
import { getAllSeoPageContent, getPageMeta } from "@/lib/content/get";
import type {
  SeoDownload,
  SeoLandingPageDef,
  SeoLayoutBlocksItem,
  SeoSectionKey,
} from "@/lib/content/seo-pages/types";

/**
 * Renderer for the keyword landing pages (`/birthday-calendar`, `/free`, …).
 *
 * Every section below is either a homepage section component reused verbatim or
 * built from the same exported primitives, so a landing page can never drift
 * from the site's design — only its words differ. The one genuinely new piece
 * is the hero, which takes the product shot(s) each brief asks for instead of
 * the homepage's fixed pair.
 *
 * Structured data comes out of here rather than the seven route files, so all
 * seven stay three lines long and can't drift apart.
 */
export async function SeoLandingPage({
  page,
  afterHero,
}: {
  page: SeoLandingPageDef;
  /**
   * Rendered straight after the hero, from the route file rather than the
   * stored copy, so a link the plan needs on a page (the Day 7 countdown link)
   * can't be lost to a saved layout in /seoteam.
   */
  afterHero?: ReactNode;
}) {
  const path = `/${page.slug}`;
  // The cross-link strip names the other pages, so it has to read their
  // *edited* labels and blurbs — off the hardcoded registry, renaming a page in
  // the admin would leave its siblings still calling it by the old name.
  // `getAllSeoPageContent` is request-cached, so this is one read per request.
  const siblings = (await getAllSeoPageContent("published")).filter(
    (sibling) => sibling.slug !== page.slug,
  );
  const meta = await getPageMeta(path);

  /** True when the layout renders a given built-in band (hidden slots don't). */
  const shows = (key: SeoSectionKey) =>
    page.layout.some(
      (item) => item.kind === "section" && item.section === key && item.visible,
    );

  // Structured data may only describe what the page actually renders, so both
  // of these follow the layout's visibility flags rather than the content: a
  // hidden FAQ band must take its FAQPage markup with it (which is what the
  // layout editor tells the SEO team it does), and a hidden photo must not be
  // claimed as the page's primary image.
  const faqItems = shows("faq")
    ? page.faq.items.map((item) => ({ q: item.q, a: item.a }))
    : [];
  const photoNode = shows("photo") ? sitePhotoNode(page.photo, path) : null;

  /**
   * One built-in band. Everything here is either a homepage section component
   * reused verbatim or built from the same exported primitives, so a landing
   * page can never drift from the site's design — only its words and its order
   * differ.
   */
  const section = (key: SeoSectionKey) => {
    switch (key) {
      case "hero":
        return <SeoHero page={page} />;
      case "download":
        // Only the page that ships a file has one; the slot renders nothing on
        // the others rather than showing an empty band.
        return page.download ? <SeoDownloadBand download={page.download} /> : null;
      case "photo":
        // Blank `imageUrl` renders nothing, so a page without a photograph
        // keeps the slot (and the editor field) without an empty band.
        return <PhotoBand photo={page.photo} />;
      case "contrast":
        return (
          <ValueProp
            content={{
              id: `${page.slug}-contrast`,
              type: "valueProp",
              visible: true,
              headingParts: page.contrast.headingParts,
              body: page.contrast.body,
            }}
          />
        );
      case "features":
        return <SeoFeatures page={page} />;
      case "howItWorks":
        return (
          <HowItWorks
            content={{
              id: `${page.slug}-how`,
              type: "howItWorks",
              visible: true,
              anchor: "how",
              heading: page.howItWorks.heading,
              steps: page.howItWorks.steps,
            }}
          />
        );
      case "faq":
        return (
          <Faq
            content={{
              id: `${page.slug}-faq`,
              type: "faq",
              visible: true,
              anchor: "faq",
              heading: page.faq.heading,
              sub: page.faq.sub,
              items: page.faq.items,
            }}
          />
        );
      case "related":
        return <SeoRelatedPages siblings={siblings} related={page.related} />;
      case "cta":
        return (
          <GetTheApp
            content={{
              id: `${page.slug}-cta`,
              type: "getTheApp",
              visible: true,
              anchor: "get-the-app",
              heading: page.cta.heading,
              body: page.cta.body,
              ctaLabel: page.cta.ctaLabel,
              ctaHref: page.cta.ctaHref,
              storeBadges: true,
              footnote: page.cta.footnote,
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      {/* `about` points at the app by @id without redefining it: the node lives
          on the homepage alone, so one product doesn't become seven rival
          software entities across the cluster. */}
      <PageGraph
        path={path}
        name={meta.title || page.title}
        description={meta.description || page.description}
        about="app"
        breadcrumb={[{ name: "Home", path: "/" }, { name: page.label }]}
        faq={faqItems}
        {...(photoNode
          ? { nodes: [photoNode], primaryImageId: primaryImageId(path) }
          : {})}
        customJsonLd={meta.customJsonLd}
      />

      {/* The page *is* its layout: built-in bands and admin-authored block
          groups in one ordered list, so an image, a table, or a custom HTML
          section can sit anywhere on the page without touching this file. */}
      {page.layout
        .filter((item) => item.visible)
        .map((item) =>
          item.kind === "section" ? (
            <Fragment key={item.id}>
              {section(item.section)}
              {item.section === "hero" && afterHero}
            </Fragment>
          ) : (
            <SeoBlocksBand key={item.id} item={item} />
          ),
        )}
    </>
  );
}

/** An admin-authored group of page-builder blocks, slotted into the layout. */
function SeoBlocksBand({ item }: { item: SeoLayoutBlocksItem }) {
  if (item.blocks.length === 0) return null;
  const band =
    item.background === "sunken"
      ? "border-y border-border-subtle bg-surface-sunken/60"
      : item.background === "tint"
        ? "border-y border-border-subtle bg-biro-tint/50"
        : "";

  return (
    <section className={band}>
      {(item.heading || item.sub) && (
        <Reveal className="mx-auto mt-16 max-w-2xl px-5 text-center">
          {item.heading && (
            <h2 className="font-display text-3xl font-semibold tracking-[-0.01em] text-ink">
              {item.heading}
            </h2>
          )}
          {item.sub && <p className="mt-4 text-ink-secondary">{item.sub}</p>}
        </Reveal>
      )}
      <PageBlocks blocks={item.blocks} />
    </section>
  );
}

/**
 * True for an internal path that points at a file rather than a route
 * (`/birthday-tracker-printable.pdf`). Deliberately narrow: it only looks at
 * the last segment of a same-origin path, so a route that merely contains a dot
 * somewhere earlier isn't mistaken for an asset.
 */
function isFileHref(href: string): boolean {
  if (!href.startsWith("/")) return false;
  const last = href.split("?")[0].split("#")[0].split("/").pop() ?? "";
  return /\.[a-z0-9]{2,4}$/i.test(last);
}

/* ---------------------------------- hero ---------------------------------- */

/**
 * The homepage hero's layout, with the product shots chosen per page — an alarm
 * page leads with the reminder card, a widget-led page with the widget. The
 * second shot is hidden on small screens, exactly as on the homepage, so the
 * fold stays copy-first on a phone.
 */
function SeoHero({ page }: { page: SeoLandingPageDef }) {
  const { hero } = page;
  const [lead, ...rest] = hero.visuals;

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(60%_60%_at_50%_0%,var(--biro-tint),transparent_70%)] opacity-70"
      />
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-8 pt-16 text-center sm:pt-24">
        {hero.badge && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-ink-secondary transition-colors duration-300 hover:border-biro/40">
            {hero.badge}
          </span>
        )}

        <div className="mt-8">
          <HeroTodayRing size="xl" />
        </div>

        <h1 className="mt-8 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
          {hero.heading}
        </h1>
        {hero.tagline && (
          <p className="mt-3 max-w-3xl text-balance font-display text-xl font-semibold tracking-[-0.01em] text-biro-pressed sm:text-2xl">
            {hero.tagline}
          </p>
        )}
        <p className="mt-5 max-w-2xl text-balance text-lg leading-relaxed text-ink-secondary">
          {hero.subheading}
        </p>

        <div
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
          data-cta-location="hero"
        >
          {hero.primaryCta.label &&
            (isFileHref(hero.primaryCta.href) ? (
              // A file in `public/` isn't a route, so it can't be a <Link> —
              // the client router would try to navigate to it and hand the job
              // back to the browser anyway, minus the download hint.
              <a
                href={hero.primaryCta.href}
                download
                data-cta="download"
                className={`${buttonVariants({ size: "lg" })} gap-2 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(44,75,216,0.6)]`}
              >
                <Download size={17} aria-hidden="true" />
                {hero.primaryCta.label}
              </a>
            ) : (
              <Link
                href={hero.primaryCta.href}
                data-cta="hero_primary"
                className={`${buttonVariants({ size: "lg" })} hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(44,75,216,0.6)]`}
              >
                {hero.primaryCta.label}
              </Link>
            ))}
          {hero.secondaryCta.label && (
            <Link
              href={hero.secondaryCta.href}
              data-cta="hero_secondary"
              className={`${buttonVariants({ variant: "secondary", size: "lg" })} hover:-translate-y-0.5`}
            >
              {hero.secondaryCta.label}
            </Link>
          )}
        </div>
        <div data-cta-location="hero">
          <StoreBadges onlyLive appName="Circle the date" className="mt-5 justify-center" />
        </div>
        {hero.footnote && <p className="mt-4 text-sm text-ink-muted">{hero.footnote}</p>}
      </div>

      <div className="mx-auto w-full max-w-5xl px-5 pb-16 pt-4">
        <Reveal className="flex flex-wrap items-end justify-center gap-6">
          {previewFor(lead)}
          {rest.map((visual) => (
            <div key={visual} className="hidden sm:block sm:max-w-xs">
              {previewFor(visual)}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------- download -------------------------------- */

/**
 * The give-away band: what's in the file on the left, the button on the right.
 *
 * The link is a plain `<a download>` to a static asset — no interstitial, no
 * email gate, no route in between. That's the promise the page's title makes,
 * and routing the click through anything else would break it.
 */
function SeoDownloadBand({ download }: { download: SeoDownload }) {
  return (
    <section id="download" className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 pb-4 pt-8">
      <Reveal>
        <div className="grid gap-8 rounded-xl border border-border-subtle bg-surface p-6 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.45)] sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
          <div>
            <h2 className="text-balance font-display text-2xl font-semibold tracking-[-0.01em] text-ink">
              {download.heading}
            </h2>
            <p className="mt-3 text-pretty leading-relaxed text-ink-secondary">
              {download.body}
            </p>
            {download.points.length > 0 && (
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {download.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <Check
                      size={16}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-biro"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div
            className="flex flex-col items-start gap-3 lg:items-center lg:text-center"
            data-cta-location="download_band"
          >
            <a
              href={download.href}
              data-cta="download"
              download={download.fileName || undefined}
              className={`${buttonVariants({ size: "lg" })} gap-2 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(44,75,216,0.6)]`}
            >
              <Download size={17} aria-hidden="true" />
              {download.ctaLabel}
            </a>
            {download.meta && <p className="text-xs text-ink-muted">{download.meta}</p>}
            {download.secondaryCta.label && (
              <Link
                href={download.secondaryCta.href}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-biro underline-offset-4 hover:underline"
              >
                {download.secondaryCta.label}
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                />
              </Link>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* -------------------------------- features -------------------------------- */

/**
 * Same two-tier shape as the homepage: three headline features told beside a
 * product shot, then the rest as cards. The cards keep their brief's bullet
 * points here (the homepage's don't have any) — on a page whose whole job is to
 * answer one query thoroughly, throwing that detail away would be the wrong
 * trade.
 */
function SeoFeatures({ page }: { page: SeoLandingPageDef }) {
  const { features } = page;
  return (
    <section id="features" className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 py-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.01em] text-ink">
          {features.heading}
        </h2>
        <p className="mt-4 text-ink-secondary">{features.sub}</p>
      </Reveal>

      {features.rows.length > 0 && (
        <div className="mt-14 flex flex-col gap-20">
          {features.rows.map((row, i) => (
            <FeatureRowBlock key={row.id} row={row} reverse={i % 2 === 1} />
          ))}
        </div>
      )}

      {features.cards.length > 0 && (
        <div className="mt-20 grid gap-4 sm:grid-cols-2">
          {features.cards.map((card, i) => (
            <Reveal key={card.id} delay={i * 0.04} className="h-full [&>div]:h-full">
              <FeatureCardBlock card={card} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

/* ------------------------------ related pages ----------------------------- */

/**
 * The cluster's internal linking, rendered from the page list rather than
 * hand-maintained: every page links to all five siblings, so link equity flows
 * across the cluster and a new page joins it by existing.
 */
function SeoRelatedPages({
  siblings,
  related,
}: {
  siblings: SeoLandingPageDef[];
  related: SeoLandingPageDef["related"];
}) {
  if (siblings.length === 0) return null;

  return (
    <section className="border-y border-border-subtle bg-surface-sunken/60">
      <div className="mx-auto w-full max-w-5xl px-5 py-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink sm:text-3xl">
            {related.heading}
          </h2>
          <p className="mt-3 text-ink-secondary">{related.sub}</p>
          {/* Every keyword page links home with the homepage's own keyword as the
              anchor, so Google ranks the homepage, not this page, for it. */}
          <p className="mt-2 text-sm text-ink-secondary">
            All of these are part of one free app:{" "}
            <Link href="/" className="font-medium text-biro hover:text-biro-hover">
              birthday reminders
            </Link>{" "}
            for iPhone, Android and the web.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siblings.map((page, i) => (
            <Reveal key={page.slug} delay={i * 0.04} className="h-full [&>a]:h-full">
              <Link
                href={`/${page.slug}`}
                className="group flex h-full flex-col rounded-lg border border-border-subtle bg-surface p-5 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-biro/40 hover:shadow-[0_14px_34px_-18px_rgba(44,75,216,0.45)]"
              >
                <span className="font-display text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-biro">
                  {page.label}
                </span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {page.blurb}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-biro">
                  {related.ctaLabel}
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
