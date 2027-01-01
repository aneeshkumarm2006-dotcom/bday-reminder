/**
 * Apply the 30-day plan's page edits to the copy saved in /seoteam.
 *
 * Each day's edits ship in code, but whatever the SEO team saved in the admin
 * lives in Mongo and wins over the code. This brings the saved documents in
 * line, like an editor would by hand: every changed document gets a revision
 * first (undo it from /seoteam -> Revisions) and an Activity-log entry.
 *
 *   npx tsx scripts/apply-plan-content.ts           # dry run
 *   npx tsx scripts/apply-plan-content.ts --apply   # writes
 *   npx tsx scripts/apply-plan-content.ts --auto    # build mode (npm run build)
 *
 * `--auto` applies each step once: a marker in `content_migrations` records it,
 * so later builds skip it and never undo an edit made in /seoteam afterwards.
 * Nothing in this mode can fail the build; no database or an error just logs a
 * warning. To add a day, add a step to STEPS with a new id.
 *
 * New steps write to the DRAFT only (`seoPageDraft`, `landingDraft`; Days 2
 * and 3 ran before this and wrote straight to the live page): nothing
 * changes on the live site until someone checks the
 * draft in /seoteam and clicks Publish. Titles on /seoteam/meta have no draft,
 * so those are pasted by hand after review instead of written here.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import mongoose from "mongoose";

import {
  DAY2_PATH,
  DAY2_SLUG,
  migrateDay2Meta,
  migrateDay2PageContent,
} from "../lib/content/migrations/plan-day2";
import {
  DAY4_PATH,
  DAY4_SLUG,
  migrateDay4Meta,
  migrateDay4PageContent,
} from "../lib/content/migrations/plan-day4";
import { DAY5_ALARM, DAY5_TRACKER } from "../lib/content/migrations/plan-day5";
import {
  DAY6_NEW_PATH,
  DAY6_NEW_SLUG,
  DAY6_OLD_PATH,
  DAY6_OLD_SLUG,
  migrateDay6Post,
  relinkToNewPath,
} from "../lib/content/migrations/plan-day6";
import {
  COUNTDOWN_OLD_BLOG_PATH,
  COUNTDOWN_OLD_BLOG_SLUG,
  COUNTDOWN_PATH,
} from "../lib/content/birthday-countdown-page";
import { addCountdownToFooter, relinkToCountdown } from "../lib/content/migrations/plan-day7";
import { addHalfBirthdayToFooter } from "../lib/content/migrations/plan-day8";
import { addListTemplateToFooter } from "../lib/content/migrations/plan-day10";
import { addCalendarTemplateToFooter } from "../lib/content/migrations/plan-day11";
import { addEmailRemindersToFooter } from "../lib/content/migrations/plan-day12";
import { addAndroidToFooter } from "../lib/content/migrations/plan-day13";
import { addIosToFooter } from "../lib/content/migrations/plan-day14";
import {
  DAY15_PATH,
  DAY15_SLUG,
  addIphoneCalendarPostToFooter,
  buildDay15Post,
} from "../lib/content/migrations/plan-day15";
import {
  DAY16_PATH,
  DAY16_SLUG,
  addGoogleCalendarPostToFooter,
  buildDay16Post,
} from "../lib/content/migrations/plan-day16";
import {
  DAY20_PATH,
  DAY20_SLUG,
  addReminderMessagePostToFooter,
  buildDay20Post,
} from "../lib/content/migrations/plan-day20";
import {
  DAY17_PATH,
  DAY17_SLUG,
  addFacebookPostToFooter,
  buildDay17Post,
} from "../lib/content/migrations/plan-day17";
import {
  DAY18_PATH,
  DAY18_SLUG,
  addCountdownPostToFooter,
  buildDay18Post,
} from "../lib/content/migrations/plan-day18";
import {
  DAY19_OLD_SLUGS,
  DAY19_PATH,
  DAY19_SLUG,
  addCountdownIdeasToFooter,
  buildDay19Post,
  relinkToCountdownIdeas,
} from "../lib/content/migrations/plan-day19";
import {
  DAY21_PATH,
  DAY21_SLUG,
  migrateDay21Meta,
  migrateDay21PageContent,
} from "../lib/content/migrations/plan-day21";
import {
  DAY22_OLD_SLUGS,
  DAY22_PATH,
  DAY22_SLUG,
  addRememberPostToFooter,
  buildDay22Post,
  relinkToRememberPost,
} from "../lib/content/migrations/plan-day22";
import { humanizeDay15Post } from "../lib/content/migrations/plan-day15-humanize";
import { PRINTABLE_PATH, PRINTABLE_SLUG, migratePrintableMeta } from "../lib/content/migrations/printable-tracker-meta";
import { DAY9_PATH, DAY9_SLUG, buildDay9Post } from "../lib/content/migrations/plan-day9";
import { Post } from "../lib/blog/models";
import { migrateDay1Tagline } from "../lib/content/migrations/plan-day1-tagline";
import { DAY3_SLUG, migrateDay3PageContent } from "../lib/content/migrations/plan-day3";
import { migrateFamilyForPublish, migrateHomeTitle } from "../lib/content/migrations/plan-publish-day1-day3";
import {
  AuditLogModel,
  ContentRevisionModel,
  LandingContentModel,
  NavigationConfigModel,
  PageMetaModel,
  RedirectModel,
  SINGLETON,
  SeoPageContentModel,
} from "../lib/content/models";
import { DAY23_PATH, DAY23_SLUG, updateDay23Post } from "../lib/content/migrations/plan-day23";
import { CAL_PATH } from "../lib/content/birthday-calendar-template-page";
import { editPost, relinkPost, type PostEdit } from "../lib/content/migrations/jan-edits";
import { JAN2_POST_EDITS, migrateJan2CalendarMeta } from "../lib/content/migrations/jan-02";
import { JAN2_RETIRED } from "../lib/content/migrations/jan-02-off-topic";

const AUTO = process.argv.includes("--auto");
const APPLY = AUTO || process.argv.includes("--apply");
const EDITOR = "30-day plan script";

type Plain = Record<string, unknown>;
type Migrate = (doc: Plain) => { next: Plain; changes: string[] };

function loadEnvLocal(): void {
  if (process.env.MONGODB_URI) return;
  try {
    const file = readFileSync(resolve(process.cwd(), ".env.local"), "utf8");
    for (const line of file.split("\n")) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!match) continue;
      const value = match[2].replace(/^["']|["']$/g, "");
      if (!process.env[match[1]]) process.env[match[1]] = value;
    }
  } catch {
    /* no .env.local; the variable may be set another way */
  }
}

function contentFields(doc: Plain): Plain {
  const rest = { ...doc };
  for (const key of ["_id", "__v", "createdAt", "updatedAt"]) delete rest[key];
  return rest;
}

async function record(entityType: string, entityId: string, snapshot: unknown, summary: string) {
  await ContentRevisionModel.create({ entityType, entityId, snapshot, savedBy: EDITOR });
  await AuditLogModel.create({ action: "update", entityType, entityId, summary, editor: EDITOR });
}

function report(label: string, changes: string[]) {
  if (changes.length === 0) {
    console.log(`  · ${label}: nothing to change`);
    return;
  }
  console.log(`  ${APPLY ? "✓" : "→"} ${label}:`);
  for (const change of changes) console.log(`      - ${change}`);
}

/** The /seoteam/meta override for one path. */
async function pageMeta(path: string, migrate: Migrate, summary: string) {
  const doc = await PageMetaModel.findOne({ path }).lean();
  if (!doc) {
    console.log(`  · SEO meta ${path}: none saved; the new code copy applies`);
    return 0;
  }
  const before = contentFields(doc as unknown as Plain);
  const { next, changes } = migrate(before);
  report(`SEO meta ${path}`, changes);
  if (APPLY && changes.length > 0) {
    await record("meta", path, before, summary);
    await PageMetaModel.updateOne(
      { path },
      { $set: { title: next.title, description: next.description, keywords: next.keywords } },
    );
  }
  return changes.length;
}

/** The /seoteam/seo-pages override (published and draft) for one keyword page. */
async function seoPage(slug: string, migrate: Migrate, summary: string) {
  const doc = await SeoPageContentModel.findOne({ slug }).lean();
  if (!doc) {
    console.log(`  · Keyword page /${slug}: none saved; the new code copy applies`);
    return 0;
  }
  const raw = doc as unknown as { published?: Plain; draft?: Plain };
  const pub = migrate(raw.published ?? {});
  const drf = migrate(raw.draft ?? {});
  report(`Keyword page /${slug} (published)`, pub.changes);
  report(`Keyword page /${slug} (draft)`, drf.changes);
  const count = pub.changes.length + drf.changes.length;
  if (APPLY && count > 0) {
    await record("seo-page", slug, raw.published ?? {}, summary);
    // Unpublished draft edits get overwritten too, so they need their own revision.
    if (drf.changes.length && hasContent(raw.draft) && JSON.stringify(raw.draft) !== JSON.stringify(raw.published ?? {})) {
      await record("seo-page", slug, raw.draft, `${summary} (draft before)`);
    }
    const set: Plain = {};
    if (pub.changes.length) set.published = pub.next;
    if (drf.changes.length) set.draft = drf.next;
    await SeoPageContentModel.updateOne({ slug }, { $set: set });
  }
  return count;
}

const hasContent = (v: unknown): v is Plain =>
  typeof v === "object" && v !== null && !Array.isArray(v) && Object.keys(v).length > 0;

/**
 * A keyword page's DRAFT only. Starts from the saved draft (or, if there is
 * none, from what's published, which is what the editor would open on), so the
 * live page is untouched until someone publishes.
 */
async function seoPageDraft(slug: string, migrate: Migrate, summary: string) {
  const doc = await SeoPageContentModel.findOne({ slug }).lean();
  if (!doc) {
    console.log(`  · Keyword page /${slug}: nothing saved; skipping`);
    return 0;
  }
  const raw = doc as unknown as { published?: Plain; draft?: Plain };
  const base = hasContent(raw.draft) ? raw.draft : (raw.published ?? {});
  const { next, changes } = migrate(base);
  report(`Keyword page /${slug} (draft)`, changes);
  if (APPLY && changes.length > 0) {
    await record("seo-page", slug, base, summary);
    await SeoPageContentModel.updateOne({ slug }, { $set: { draft: next } });
  }
  return changes.length;
}

/** The homepage's DRAFT only, the same way. */
async function landingDraft(
  migrate: (sections: unknown[]) => { next: unknown[]; changes: string[] },
  summary: string,
) {
  const doc = await LandingContentModel.findOne({ key: SINGLETON }).lean();
  if (!doc) {
    console.log("  · Homepage: nothing saved; skipping");
    return 0;
  }
  const raw = doc as unknown as { published?: Plain; draft?: Plain };
  const sectionsOf = (v?: Plain) => (Array.isArray(v?.sections) ? (v!.sections as unknown[]) : []);
  const fromDraft = sectionsOf(raw.draft).length > 0;
  const base = fromDraft ? raw.draft! : (raw.published ?? {});
  const { next, changes } = migrate(sectionsOf(base));
  report("Homepage (draft)", changes);
  if (APPLY && changes.length > 0) {
    await record("landing", SINGLETON, { sections: sectionsOf(base) }, summary);
    await LandingContentModel.updateOne({ key: SINGLETON }, { $set: { draft: { ...base, sections: next } } });
  }
  return changes.length;
}

/**
 * Publish a keyword page's draft, exactly like the Publish button: the live
 * copy becomes the draft (after `migrate` checks it against the plan).
 */
async function publishSeoPage(slug: string, migrate: Migrate, summary: string) {
  const doc = await SeoPageContentModel.findOne({ slug }).lean();
  if (!doc) {
    console.log(`  · Keyword page /${slug}: nothing saved; the code copy is already live`);
    return 0;
  }
  const raw = doc as unknown as { published?: Plain; draft?: Plain };
  const base = hasContent(raw.draft) ? raw.draft : (raw.published ?? {});
  const { next, changes } = migrate(base);
  if (JSON.stringify(next) !== JSON.stringify(raw.published ?? {})) changes.unshift("Published the draft");
  report(`Keyword page /${slug} (publish)`, changes);
  if (APPLY && changes.length > 0) {
    await record("seo-page", slug, raw.published ?? {}, summary);
    await SeoPageContentModel.updateOne(
      { slug },
      { $set: { draft: next, published: next, publishedAt: new Date() } },
    );
  }
  return changes.length;
}

/** Publish the homepage's draft the same way. */
async function publishLanding(
  migrate: (sections: unknown[]) => { next: unknown[]; changes: string[] },
  summary: string,
) {
  const doc = await LandingContentModel.findOne({ key: SINGLETON }).lean();
  if (!doc) {
    console.log("  · Homepage: nothing saved; skipping");
    return 0;
  }
  const raw = doc as unknown as { published?: Plain; draft?: Plain };
  const sectionsOf = (v?: Plain) => (Array.isArray(v?.sections) ? (v!.sections as unknown[]) : []);
  const base = sectionsOf(raw.draft).length > 0 ? sectionsOf(raw.draft) : sectionsOf(raw.published);
  const { next, changes } = migrate(base);
  if (JSON.stringify(next) !== JSON.stringify(sectionsOf(raw.published))) changes.unshift("Published the draft");
  report("Homepage (publish)", changes);
  if (APPLY && changes.length > 0) {
    await record("landing", SINGLETON, { sections: sectionsOf(raw.published) }, summary);
    await LandingContentModel.updateOne(
      { key: SINGLETON },
      { $set: { draft: { sections: next }, published: { sections: next }, publishedAt: new Date() } },
    );
  }
  return changes.length;
}

/**
 * Day 6: move the best-apps post to its short URL, 301 the old URL to it in one
 * hop, apply the plan's edits, and repoint links to the old URL in other posts.
 * Throws when the post can't be found, so the step isn't marked done and the
 * next build tries again.
 */
async function day6BestAppsPost(): Promise<number> {
  const post =
    (await Post.findOne({ slug: DAY6_OLD_SLUG }).lean()) ??
    (await Post.findOne({ slug: DAY6_NEW_SLUG }).lean());
  if (!post) throw new Error(`Day 6: no post at /blog/${DAY6_OLD_SLUG} or /blog/${DAY6_NEW_SLUG}`);
  const changes: string[] = [];

  // A draft left at the short URL (it 404s, so nobody can see it) moves aside
  // to its own slug instead of blocking the move. Nothing is deleted, and a
  // revision is recorded so it can be restored from /seoteam. A published post
  // there is a real conflict, so that still stops the step.
  const clash = await Post.findOne({ slug: DAY6_NEW_SLUG, _id: { $ne: post._id } }).lean();
  if (clash) {
    if (clash.status !== "draft") {
      throw new Error(`Day 6: a ${clash.status} post already uses /blog/${DAY6_NEW_SLUG}`);
    }
    const asideSlug = `${DAY6_NEW_SLUG}-draft-${String(clash._id).slice(-6)}`;
    changes.push(`Draft at ${DAY6_NEW_PATH} moved aside to /blog/${asideSlug}`);
    if (APPLY) {
      await record("post", String(clash._id), clash, `30-day plan Day 6: draft moved off ${DAY6_NEW_PATH}`);
      await Post.updateOne({ _id: clash._id }, { $set: { slug: asideSlug } });
    }
  }

  const { next, changes: postChanges } = migrateDay6Post(post);
  changes.push(...postChanges);
  if (post.slug !== DAY6_NEW_SLUG) changes.unshift(`URL: /blog/${post.slug} -> ${DAY6_NEW_PATH}`);
  report("Best apps post", changes);
  let total = changes.length;
  if (APPLY && changes.length > 0) {
    await record("post", String(post._id), post, "30-day plan Day 6: short URL, 2026 title, table, platform H2s");
    await Post.updateOne({ _id: post._id }, { $set: { ...next, slug: DAY6_NEW_SLUG } });
  }

  // The old URL 301s straight to the new one, and nothing chains through it.
  const redirectChanges: string[] = [];
  const existing = await RedirectModel.findOne({ from: DAY6_OLD_PATH }).lean();
  if (!existing || existing.to !== DAY6_NEW_PATH || existing.type !== 301 || !existing.enabled) {
    redirectChanges.push(`301 ${DAY6_OLD_PATH} -> ${DAY6_NEW_PATH}`);
  }
  const chained = await RedirectModel.find({ to: DAY6_OLD_PATH }).lean();
  for (const r of chained) redirectChanges.push(`Redirect ${r.from} now goes straight to ${DAY6_NEW_PATH}`);
  report("Redirects", redirectChanges);
  total += redirectChanges.length;
  if (APPLY) {
    await RedirectModel.updateOne(
      { from: DAY6_OLD_PATH },
      { $set: { to: DAY6_NEW_PATH, type: 301, enabled: true, note: "30-day plan Day 6: best apps post moved to its short URL" } },
      { upsert: true },
    );
    if (chained.length) await RedirectModel.updateMany({ to: DAY6_OLD_PATH }, { $set: { to: DAY6_NEW_PATH } });
  }

  // Links to the old URL inside other posts.
  const linking = await Post.find({
    _id: { $ne: post._id },
    $or: [{ body: { $regex: DAY6_OLD_SLUG } }, { "keywords.url": { $regex: DAY6_OLD_SLUG } }],
  }).lean();
  for (const other of linking) {
    report(`Post /blog/${other.slug}`, ["Link to the best apps post now uses the short URL"]);
    total += 1;
    if (APPLY) {
      await record("post", String(other._id), other, "30-day plan Day 6: link to the moved best apps post");
      await Post.updateOne(
        { _id: other._id },
        {
          $set: {
            body: relinkToNewPath(other.body ?? ""),
            keywords: (other.keywords ?? []).map((k) => ({ ...k, url: relinkToNewPath(k.url) })),
          },
        },
      );
    }
  }
  return total;
}

/**
 * Day 7: the new /birthday-countdown tool replaces the old countdown guide.
 * next.config.ts already 301s the guide's URL; this tidies what's in Mongo so
 * nothing still advertises or chains through it. The post is unpublished (set
 * back to draft, with a revision first), not deleted, so it leaves the sitemap
 * and blog index but can be restored from /seoteam.
 */
async function day7BirthdayCountdown(): Promise<number> {
  let total = 0;

  const post = await Post.findOne({ slug: COUNTDOWN_OLD_BLOG_SLUG }).lean();
  if (!post) {
    console.log(`  · ${COUNTDOWN_OLD_BLOG_PATH}: no post there; nothing to unpublish`);
  } else if (post.status === "published") {
    report("Old countdown guide", [`Unpublish ${COUNTDOWN_OLD_BLOG_PATH} (it 301s to ${COUNTDOWN_PATH})`]);
    total += 1;
    if (APPLY) {
      await record("post", String(post._id), post, "30-day plan Day 7: countdown guide unpublished, URL 301s to /birthday-countdown");
      await Post.updateOne({ _id: post._id }, { $set: { status: "draft" } });
    }
  } else {
    console.log(`  · ${COUNTDOWN_OLD_BLOG_PATH}: already a draft`);
  }

  // Fallback rule beside next.config.ts, and nothing chains through the old URL.
  const redirectChanges: string[] = [];
  const existing = await RedirectModel.findOne({ from: COUNTDOWN_OLD_BLOG_PATH }).lean();
  if (!existing || existing.to !== COUNTDOWN_PATH || existing.type !== 301 || !existing.enabled) {
    redirectChanges.push(`301 ${COUNTDOWN_OLD_BLOG_PATH} -> ${COUNTDOWN_PATH}`);
  }
  const chained = await RedirectModel.find({ to: COUNTDOWN_OLD_BLOG_PATH }).lean();
  for (const r of chained) redirectChanges.push(`Redirect ${r.from} now goes straight to ${COUNTDOWN_PATH}`);
  report("Redirects", redirectChanges);
  total += redirectChanges.length;
  if (APPLY && redirectChanges.length > 0) {
    await RedirectModel.updateOne(
      { from: COUNTDOWN_OLD_BLOG_PATH },
      { $set: { to: COUNTDOWN_PATH, type: 301, enabled: true, note: "30-day plan Day 7: countdown guide replaced by /birthday-countdown" } },
      { upsert: true },
    );
    if (chained.length) await RedirectModel.updateMany({ to: COUNTDOWN_OLD_BLOG_PATH }, { $set: { to: COUNTDOWN_PATH } });
  }

  // Links to the old guide inside other posts.
  const linking = await Post.find({
    slug: { $ne: COUNTDOWN_OLD_BLOG_SLUG },
    $or: [{ body: { $regex: COUNTDOWN_OLD_BLOG_SLUG } }, { "keywords.url": { $regex: COUNTDOWN_OLD_BLOG_SLUG } }],
  }).lean();
  for (const other of linking) {
    report(`Post /blog/${other.slug}`, [`Link to the old countdown guide now points to ${COUNTDOWN_PATH}`]);
    total += 1;
    if (APPLY) {
      await record("post", String(other._id), other, "30-day plan Day 7: link repointed to /birthday-countdown");
      await Post.updateOne(
        { _id: other._id },
        {
          $set: {
            body: relinkToCountdown(other.body ?? ""),
            keywords: (other.keywords ?? []).map((k) => ({ ...k, url: relinkToCountdown(k.url) })),
          },
        },
      );
    }
  }

  // A saved navigation replaces the code footer wholesale, so add the link to it.
  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
  } else {
    const before = contentFields(nav as unknown as Plain);
    const { next, changes } = addCountdownToFooter(before as never);
    report("Navigation", changes);
    total += changes.length;
    if (APPLY && changes.length > 0) {
      await record("navigation", SINGLETON, before, "30-day plan Day 7: footer link to /birthday-countdown");
      await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: next.footer } });
    }
  }
  return total;
}

/**
 * Day 8: the new /half-birthday-calculator tool. Nothing in Mongo to move; a
 * saved navigation replaces the code footer wholesale, so add the link to it.
 */
async function day8HalfBirthday(): Promise<number> {
  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return 0;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next, changes } = addHalfBirthdayToFooter(before as never);
  report("Navigation", changes);
  if (APPLY && changes.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 8: footer link to /half-birthday-calculator");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: next.footer } });
  }
  return changes.length;
}

/**
 * Day 10: the new /birthday-list-template page. Like Day 8, the only thing in
 * Mongo to touch is a saved navigation's footer.
 */
async function day10ListTemplate(): Promise<number> {
  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return 0;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next, changes } = addListTemplateToFooter(before as never);
  report("Navigation", changes);
  if (APPLY && changes.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 10: footer link to /birthday-list-template");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: next.footer } });
  }
  return changes.length;
}

/**
 * Day 11: the new /birthday-calendar-template page. Like Day 10, the only
 * thing in Mongo to touch is a saved navigation's footer.
 */
async function day11CalendarTemplate(): Promise<number> {
  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return 0;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next, changes } = addCalendarTemplateToFooter(before as never);
  report("Navigation", changes);
  if (APPLY && changes.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 11: footer link to /birthday-calendar-template");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: next.footer } });
  }
  return changes.length;
}

/**
 * Day 12: the new /birthday-email-reminders page. Like Days 10 and 11, the
 * only thing in Mongo to touch is a saved navigation's footer.
 */
async function day12EmailReminders(): Promise<number> {
  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return 0;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next, changes } = addEmailRemindersToFooter(before as never);
  report("Navigation", changes);
  if (APPLY && changes.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 12: footer link to /birthday-email-reminders");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: next.footer } });
  }
  return changes.length;
}

/**
 * Day 13: the new /android page. Like Days 10 to 12, the only thing in Mongo
 * to touch is a saved navigation's footer.
 */
async function day13Android(): Promise<number> {
  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return 0;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next, changes } = addAndroidToFooter(before as never);
  report("Navigation", changes);
  if (APPLY && changes.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 13: footer link to /android");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: next.footer } });
  }
  return changes.length;
}

/**
 * Day 14: the new /ios page. Same as Day 13: only a saved navigation's footer.
 */
async function day14Ios(): Promise<number> {
  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return 0;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next, changes } = addIosToFooter(before as never);
  report("Navigation", changes);
  if (APPLY && changes.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 14: footer link to /ios");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: next.footer } });
  }
  return changes.length;
}

/**
 * Day 9: the new "what is a half birthday" post, published at its plan URL.
 * If a post already uses the slug it's brought in line instead (revision
 * first), so nothing is duplicated. Throws on a database error, so the step
 * isn't marked done and the next build tries again.
 */
async function day9HalfBirthdayPost(): Promise<number> {
  const existing = await Post.findOne({ slug: DAY9_SLUG }).lean();
  const { next, changes } = buildDay9Post(existing, new Date());
  report(`Post ${DAY9_PATH}`, changes);
  if (!APPLY || changes.length === 0) return changes.length;
  const summary = "30-day plan Day 9: what is a half birthday post";
  if (existing) {
    await record("post", String(existing._id), existing, summary);
    await Post.updateOne({ _id: existing._id }, { $set: next });
  } else {
    const created = await Post.create(next);
    await record("post", String(created._id), created.toObject(), `${summary} (created)`);
  }
  return changes.length;
}

/**
 * Day 15: the new "how to add birthdays on iPhone calendar" post, published at
 * its plan URL, plus its footer link in a saved navigation. If a post already
 * uses the slug it's brought in line instead (revision first), so nothing is
 * duplicated. Throws on a database error, so the step isn't marked done and
 * the next build tries again.
 */
async function day15IphoneCalendarPost(): Promise<number> {
  const existing = await Post.findOne({ slug: DAY15_SLUG }).lean();
  const { next, changes } = buildDay15Post(existing, new Date());
  report(`Post ${DAY15_PATH}`, changes);
  let total = changes.length;
  if (APPLY && changes.length > 0) {
    const summary = "30-day plan Day 15: how to add birthdays on iPhone calendar post";
    if (existing) {
      await record("post", String(existing._id), existing, summary);
      await Post.updateOne({ _id: existing._id }, { $set: next });
    } else {
      const created = await Post.create(next);
      await record("post", String(created._id), created.toObject(), `${summary} (created)`);
    }
  }

  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return total;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next: navNext, changes: navChanges } = addIphoneCalendarPostToFooter(before as never);
  report("Navigation", navChanges);
  total += navChanges.length;
  if (APPLY && navChanges.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 15: footer link to the iPhone calendar post");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: navNext.footer } });
  }
  return total;
}

/** Day 16: the Google Calendar birthday reminder post, same handling as Day 15. */
async function day16GoogleCalendarPost(): Promise<number> {
  const existing = await Post.findOne({ slug: DAY16_SLUG }).lean();
  const { next, changes } = buildDay16Post(existing, new Date());
  report(`Post ${DAY16_PATH}`, changes);
  let total = changes.length;
  if (APPLY && changes.length > 0) {
    const summary = "30-day plan Day 16: birthday reminder in Google Calendar post";
    if (existing) {
      await record("post", String(existing._id), existing, summary);
      await Post.updateOne({ _id: existing._id }, { $set: next });
    } else {
      const created = await Post.create(next);
      await record("post", String(created._id), created.toObject(), `${summary} (created)`);
    }
  }

  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return total;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next: navNext, changes: navChanges } = addGoogleCalendarPostToFooter(before as never);
  report("Navigation", navChanges);
  total += navChanges.length;
  if (APPLY && navChanges.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 16: footer link to the Google Calendar post");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: navNext.footer } });
  }
  return total;
}

/** Day 17: the Facebook birthday reminder post, same handling as Day 16. */
async function day17FacebookPost(): Promise<number> {
  const existing = await Post.findOne({ slug: DAY17_SLUG }).lean();
  const { next, changes } = buildDay17Post(existing, new Date());
  report(`Post ${DAY17_PATH}`, changes);
  let total = changes.length;
  if (APPLY && changes.length > 0) {
    const summary = "30-day plan Day 17: birthday reminder in Facebook post";
    if (existing) {
      await record("post", String(existing._id), existing, summary);
      await Post.updateOne({ _id: existing._id }, { $set: next });
    } else {
      const created = await Post.create(next);
      await record("post", String(created._id), created.toObject(), `${summary} (created)`);
    }
  }

  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return total;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next: navNext, changes: navChanges } = addFacebookPostToFooter(before as never);
  report("Navigation", navChanges);
  total += navChanges.length;
  if (APPLY && navChanges.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 17: footer link to the Facebook post");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: navNext.footer } });
  }
  return total;
}

/**
 * Day 22: the merged post, then the three posts it replaces. next.config.ts
 * already 301s their URLs; this sets them to draft and repoints what Mongo
 * still has aimed at them, as Day 19 did.
 */
async function day22RememberPost(): Promise<number> {
  const existing = await Post.findOne({ slug: DAY22_SLUG }).lean();
  const { next, changes } = buildDay22Post(existing, new Date());
  report(`Post ${DAY22_PATH}`, changes);
  let total = changes.length;
  if (APPLY && changes.length > 0) {
    const summary = "30-day plan Day 22: four posts merged into the how to remember birthdays post";
    if (existing) {
      await record("post", String(existing._id), existing, summary);
      await Post.updateOne({ _id: existing._id }, { $set: next });
    } else {
      const created = await Post.create(next);
      await record("post", String(created._id), created.toObject(), `${summary} (created)`);
    }
  }

  for (const slug of DAY22_OLD_SLUGS) {
    const from = `/blog/${slug}`;
    const post = await Post.findOne({ slug }).lean();
    if (!post) {
      console.log(`  · ${from}: no post there; nothing to unpublish`);
    } else if (post.status === "published") {
      report("Merged post", [`Unpublish ${from} (it 301s to ${DAY22_PATH})`]);
      total += 1;
      if (APPLY) {
        await record("post", String(post._id), post, `30-day plan Day 22: unpublished, URL 301s to ${DAY22_PATH}`);
        await Post.updateOne({ _id: post._id }, { $set: { status: "draft" } });
      }
    } else {
      console.log(`  · ${from}: already a draft`);
    }

    const redirectChanges: string[] = [];
    const rule = await RedirectModel.findOne({ from }).lean();
    if (!rule || rule.to !== DAY22_PATH || rule.type !== 301 || !rule.enabled) {
      redirectChanges.push(`301 ${from} -> ${DAY22_PATH}`);
    }
    const chained = await RedirectModel.find({ to: from }).lean();
    for (const r of chained) redirectChanges.push(`Redirect ${r.from} now goes straight to ${DAY22_PATH}`);
    report("Redirects", redirectChanges);
    total += redirectChanges.length;
    if (APPLY && redirectChanges.length > 0) {
      await RedirectModel.updateOne(
        { from },
        { $set: { to: DAY22_PATH, type: 301, enabled: true, note: "30-day plan Day 22: merged into the how to remember birthdays post" } },
        { upsert: true },
      );
      if (chained.length) await RedirectModel.updateMany({ to: from }, { $set: { to: DAY22_PATH } });
    }
  }

  // Links to the old posts inside other posts.
  const oldSlug = DAY22_OLD_SLUGS.join("|");
  const linking = await Post.find({
    slug: { $nin: [...DAY22_OLD_SLUGS, DAY22_SLUG] },
    $or: [{ body: { $regex: oldSlug } }, { "keywords.url": { $regex: oldSlug } }],
  }).lean();
  for (const other of linking) {
    const body = relinkToRememberPost(other.body ?? "");
    const keywords = (other.keywords ?? []).map((k) => ({ ...k, url: relinkToRememberPost(k.url) }));
    if (body === (other.body ?? "") && keywords.every((k, i) => k.url === other.keywords?.[i].url)) continue;
    report(`Post /blog/${other.slug}`, [`Link to a merged post now points to ${DAY22_PATH}`]);
    total += 1;
    if (APPLY) {
      await record("post", String(other._id), other, "30-day plan Day 22: link repointed to the merged post");
      await Post.updateOne({ _id: other._id }, { $set: { body, keywords } });
    }
  }

  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return total;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next: navNext, changes: navChanges } = addRememberPostToFooter(before as never);
  report("Navigation", navChanges);
  total += navChanges.length;
  if (APPLY && navChanges.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 22: footer link to the how to remember birthdays post");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: navNext.footer } });
  }
  return total;
}

/**
 * Day 19: the countdown ideas post, then the two old countdown posts it
 * replaces. next.config.ts already 301s their URLs; this sets them to draft and
 * repoints what Mongo still has aimed at them, as Day 7 did.
 */
async function day19CountdownIdeasPost(): Promise<number> {
  const existing = await Post.findOne({ slug: DAY19_SLUG }).lean();
  const { next, changes } = buildDay19Post(existing, new Date());
  report(`Post ${DAY19_PATH}`, changes);
  let total = changes.length;
  if (APPLY && changes.length > 0) {
    const summary = "30-day plan Day 19: birthday countdown ideas post";
    if (existing) {
      await record("post", String(existing._id), existing, summary);
      await Post.updateOne({ _id: existing._id }, { $set: next });
    } else {
      const created = await Post.create(next);
      await record("post", String(created._id), created.toObject(), `${summary} (created)`);
    }
  }

  for (const slug of DAY19_OLD_SLUGS) {
    const from = `/blog/${slug}`;
    const post = await Post.findOne({ slug }).lean();
    if (!post) {
      console.log(`  · ${from}: no post there; nothing to unpublish`);
    } else if (post.status === "published") {
      report("Old countdown post", [`Unpublish ${from} (it 301s to ${DAY19_PATH})`]);
      total += 1;
      if (APPLY) {
        await record("post", String(post._id), post, `30-day plan Day 19: unpublished, URL 301s to ${DAY19_PATH}`);
        await Post.updateOne({ _id: post._id }, { $set: { status: "draft" } });
      }
    } else {
      console.log(`  · ${from}: already a draft`);
    }

    const redirectChanges: string[] = [];
    const rule = await RedirectModel.findOne({ from }).lean();
    if (!rule || rule.to !== DAY19_PATH || rule.type !== 301 || !rule.enabled) {
      redirectChanges.push(`301 ${from} -> ${DAY19_PATH}`);
    }
    const chained = await RedirectModel.find({ to: from }).lean();
    for (const r of chained) redirectChanges.push(`Redirect ${r.from} now goes straight to ${DAY19_PATH}`);
    report("Redirects", redirectChanges);
    total += redirectChanges.length;
    if (APPLY && redirectChanges.length > 0) {
      await RedirectModel.updateOne(
        { from },
        { $set: { to: DAY19_PATH, type: 301, enabled: true, note: "30-day plan Day 19: replaced by the countdown ideas post" } },
        { upsert: true },
      );
      if (chained.length) await RedirectModel.updateMany({ to: from }, { $set: { to: DAY19_PATH } });
    }
  }

  // Links to the old posts inside other posts.
  const oldSlug = DAY19_OLD_SLUGS.join("|");
  const linking = await Post.find({
    slug: { $nin: [...DAY19_OLD_SLUGS, DAY19_SLUG] },
    $or: [{ body: { $regex: oldSlug } }, { "keywords.url": { $regex: oldSlug } }],
  }).lean();
  for (const other of linking) {
    const body = relinkToCountdownIdeas(other.body ?? "");
    const keywords = (other.keywords ?? []).map((k) => ({ ...k, url: relinkToCountdownIdeas(k.url) }));
    if (body === (other.body ?? "") && keywords.every((k, i) => k.url === other.keywords?.[i].url)) continue;
    report(`Post /blog/${other.slug}`, [`Link to an old countdown post now points to ${DAY19_PATH}`]);
    total += 1;
    if (APPLY) {
      await record("post", String(other._id), other, "30-day plan Day 19: link repointed to the countdown ideas post");
      await Post.updateOne({ _id: other._id }, { $set: { body, keywords } });
    }
  }

  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return total;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next: navNext, changes: navChanges } = addCountdownIdeasToFooter(before as never);
  report("Navigation", navChanges);
  total += navChanges.length;
  if (APPLY && navChanges.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 19: footer link to the countdown ideas post");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: navNext.footer } });
  }
  return total;
}

/** Day 18: the Instagram and Snapchat countdown post, same handling as Day 17. */
async function day18CountdownPost(): Promise<number> {
  const existing = await Post.findOne({ slug: DAY18_SLUG }).lean();
  const { next, changes } = buildDay18Post(existing, new Date());
  report(`Post ${DAY18_PATH}`, changes);
  let total = changes.length;
  if (APPLY && changes.length > 0) {
    const summary = "30-day plan Day 18: Snapchat birthday countdown post";
    if (existing) {
      await record("post", String(existing._id), existing, summary);
      await Post.updateOne({ _id: existing._id }, { $set: next });
    } else {
      const created = await Post.create(next);
      await record("post", String(created._id), created.toObject(), `${summary} (created)`);
    }
  }

  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return total;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next: navNext, changes: navChanges } = addCountdownPostToFooter(before as never);
  report("Navigation", navChanges);
  total += navChanges.length;
  if (APPLY && navChanges.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 18: footer link to the countdown post");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: navNext.footer } });
  }
  return total;
}

/** Day 20: the birthday reminder message post, same handling as Day 18. */
async function day20ReminderMessagePost(): Promise<number> {
  const existing = await Post.findOne({ slug: DAY20_SLUG }).lean();
  const { next, changes } = buildDay20Post(existing, new Date());
  report(`Post ${DAY20_PATH}`, changes);
  let total = changes.length;
  if (APPLY && changes.length > 0) {
    const summary = "30-day plan Day 20: birthday reminder message post";
    if (existing) {
      await record("post", String(existing._id), existing, summary);
      await Post.updateOne({ _id: existing._id }, { $set: next });
    } else {
      const created = await Post.create(next);
      await record("post", String(created._id), created.toObject(), `${summary} (created)`);
    }
  }

  const nav = await NavigationConfigModel.findOne({ key: SINGLETON }).lean();
  if (!nav) {
    console.log("  · Navigation: none saved; the code footer already has the link");
    return total;
  }
  const before = contentFields(nav as unknown as Plain);
  const { next: navNext, changes: navChanges } = addReminderMessagePostToFooter(before as never);
  report("Navigation", navChanges);
  total += navChanges.length;
  if (APPLY && navChanges.length > 0) {
    await record("navigation", SINGLETON, before, "30-day plan Day 20: footer link to the reminder message post");
    await NavigationConfigModel.updateOne({ key: SINGLETON }, { $set: { footer: navNext.footer } });
  }
  return total;
}

/**
 * Day 15 follow-up: swap the post's body for the humanized copy, only when the
 * saved body is still the one Day 15 wrote (a revision is saved first).
 */
async function day15HumanizePost(): Promise<number> {
  const existing = await Post.findOne({ slug: DAY15_SLUG }).lean();
  if (!existing) throw new Error(`Day 15: no post at ${DAY15_PATH}`);
  const { body, changes } = humanizeDay15Post(existing);
  report(`Post ${DAY15_PATH}`, changes);
  if (APPLY && body !== null) {
    await record("post", String(existing._id), existing, "30-day plan Day 15: humanized post copy");
    await Post.updateOne({ _id: existing._id }, { $set: { body } });
  }
  return changes.length;
}

/** Day 23: the Raksha Bandhan post moves to the 2027 date. A missing or reworded post is left alone. */
async function day23RakshaBandhan(): Promise<number> {
  const existing = await Post.findOne({ slug: DAY23_SLUG }).lean();
  const { next, changes } = updateDay23Post(existing);
  report(`Post ${DAY23_PATH}`, changes);
  if (APPLY && existing && changes.length > 0) {
    await record("post", String(existing._id), existing, "30-day plan Day 23: Raksha Bandhan post moved to the 2027 date");
    await Post.updateOne({ _id: existing._id }, { $set: next });
  }
  return changes.length;
}

/** January plan: exact-text edits to saved posts. Text that isn't there any more is reported, not guessed. */
async function editSavedPosts(edits: Record<string, PostEdit[]>, summary: string): Promise<number> {
  let total = 0;
  for (const [slug, list] of Object.entries(edits)) {
    const post = await Post.findOne({ slug }).lean();
    if (!post) {
      console.log(`  ! /blog/${slug}: NOT FOUND, its edits were skipped`);
      continue;
    }
    const { next, changes, missed } = editPost(post, list);
    report(`Post /blog/${slug}`, changes);
    for (const text of missed) console.log(`  ! /blog/${slug}: TEXT NOT FOUND ONCE, skipped ${text}`);
    total += changes.length;
    if (APPLY && changes.length > 0) {
      await record("post", String(post._id), post, summary);
      await Post.updateOne({ _id: post._id }, { $set: next });
    }
  }
  return total;
}

/**
 * January plan: take posts offline without deleting them. Each goes back to
 * draft (revision first). With a target, its URL 301s there, and redirects and
 * links that went to the post go to the target. next.config.ts has the same
 * 301s, so this rule is the fallback.
 */
async function retirePosts(retired: Record<string, string | null>, summary: string): Promise<number> {
  let total = 0;
  for (const [slug, to] of Object.entries(retired)) {
    const from = `/blog/${slug}`;
    const post = await Post.findOne({ slug }).lean();
    const changes: string[] = [];
    if (!post) console.log(`  ! ${from}: NOT FOUND, nothing to unpublish`);
    else if (post.status === "published") changes.push("Unpublished (back to draft)");

    const linking = await Post.find({
      slug: { $ne: slug },
      status: "published",
      $or: [{ body: { $regex: `${from}(?![A-Za-z0-9-])` } }, { "keywords.url": { $regex: `${from}(?![A-Za-z0-9-])` } }],
    }).lean();
    const rule = to ? await RedirectModel.findOne({ from }).lean() : null;
    const ruleOk = !to || (rule?.to === to && rule.type === 301 && rule.enabled);
    const chained = to ? await RedirectModel.find({ to: from }).lean() : [];
    if (!ruleOk) changes.push(`301 to ${to}`);
    for (const r of chained) changes.push(`Redirect ${r.from} now goes straight to ${to}`);
    for (const other of linking) {
      if (to) changes.push(`Link in /blog/${other.slug} now goes to ${to}`);
      else console.log(`  ! /blog/${other.slug} still links to ${from}, which will give a 404`);
    }
    report(`Post ${from}`, changes);
    total += changes.length;
    if (!APPLY || changes.length === 0) continue;

    if (post?.status === "published") {
      await record("post", String(post._id), post, summary);
      await Post.updateOne({ _id: post._id }, { $set: { status: "draft" } });
    }
    if (!to) continue;
    if (!ruleOk) await RedirectModel.updateOne({ from }, { $set: { to, type: 301, enabled: true, note: summary } }, { upsert: true });
    if (chained.length) await RedirectModel.updateMany({ to: from }, { $set: { to } });
    for (const other of linking) {
      await record("post", String(other._id), other, summary);
      const keywords = (other.keywords ?? []).map((k) => ({ ...k, url: relinkPost(k.url, slug, to) }));
      await Post.updateOne({ _id: other._id }, { $set: { body: relinkPost(other.body ?? "", slug, to), keywords } });
    }
  }
  return total;
}

const STEPS: { id: string; label: string; run: () => Promise<number> }[] = [
  {
    id: "plan-day2-birthday-calendar",
    label: "Day 2: /birthday-calendar",
    run: async () =>
      (await pageMeta(DAY2_PATH, migrateDay2Meta, "30-day plan Day 2: title and description")) +
      (await seoPage(DAY2_SLUG, migrateDay2PageContent, "30-day plan Day 2: H1, first sentence, H2s, FAQ")),
  },
  {
    id: "plan-day1-tagline",
    label: 'Day 1 fix: "Remember, and act." under the homepage H1 (draft)',
    run: () => landingDraft(migrateDay1Tagline, '30-day plan Day 1: "Remember, and act." tagline (draft)'),
  },
  {
    id: "plan-day3-family-birthday-calendar",
    label: "Day 3: /family-birthday-calendar (draft)",
    run: () => seoPageDraft(DAY3_SLUG, migrateDay3PageContent, "30-day plan Day 3: month table and FAQ (draft)"),
  },
  {
    // Asked for by the team, who have no admin access: publish what the two
    // steps above left in draft, and set the homepage title on /seoteam/meta.
    id: "plan-publish-day1-day3",
    label: "Publish Day 1 and Day 3 drafts, homepage title",
    run: async () =>
      (await publishLanding(migrateDay1Tagline, '30-day plan Day 1: published "Remember, and act."')) +
      (await pageMeta("/", migrateHomeTitle, "30-day plan Day 1: homepage title")) +
      (await publishSeoPage(DAY3_SLUG, migrateFamilyForPublish, "30-day plan Day 3: published H1 and first sentence")),
  },
  {
    // No admin access, so this one goes straight to the live page.
    id: "plan-day4-birthday-countdown-app",
    label: "Day 4: /birthday-countdown-app",
    run: async () =>
      (await pageMeta(DAY4_PATH, migrateDay4Meta, "30-day plan Day 4: title and description")) +
      (await seoPage(DAY4_SLUG, migrateDay4PageContent, "30-day plan Day 4: H1, first sentence, FAQ, widget H2")),
  },
  {
    id: "plan-day5-alarm-tracker",
    label: "Day 5: /birthday-alarm and /birthday-tracker",
    run: async () => {
      let total = 0;
      for (const day of [DAY5_ALARM, DAY5_TRACKER]) {
        total += await pageMeta(day.path, day.migrateMeta, `30-day plan Day 5: ${day.path} title and description`);
        total += await seoPage(day.slug, day.migrateContent, `30-day plan Day 5: ${day.path} H1 and first sentence`);
      }
      return total;
    },
  },
  {
    id: "plan-day6-best-apps-post",
    label: "Day 6: best birthday reminder apps post",
    run: day6BestAppsPost,
  },
  {
    // The leftover draft the Day 6 step moved aside; the team confirmed it is
    // not needed. Only a draft at exactly this slug is removed, and a revision
    // is saved first so it can still be restored.
    id: "plan-day6-delete-leftover-draft",
    label: "Day 6: delete leftover best-apps draft",
    run: async () => {
      const slug = "best-birthday-reminder-apps-draft-34fd70";
      const draft = await Post.findOne({ slug, status: "draft" }).lean();
      if (!draft) {
        console.log(`  · /blog/${slug}: no draft there; nothing to delete`);
        return 0;
      }
      report("Leftover draft", [`Delete draft /blog/${slug}`]);
      if (APPLY) {
        await ContentRevisionModel.create({ entityType: "post", entityId: String(draft._id), snapshot: draft, savedBy: EDITOR });
        await AuditLogModel.create({ action: "delete", entityType: "post", entityId: String(draft._id), summary: "30-day plan Day 6: leftover draft deleted", editor: EDITOR });
        await Post.deleteOne({ _id: draft._id, status: "draft" });
      }
      return 1;
    },
  },
  {
    id: "plan-day7-birthday-countdown",
    label: "Day 7: /birthday-countdown replaces the countdown guide",
    run: day7BirthdayCountdown,
  },
  {
    id: "plan-day8-half-birthday",
    label: "Day 8: /half-birthday-calculator footer link",
    run: day8HalfBirthday,
  },
  {
    id: "plan-day9-half-birthday-post",
    label: "Day 9: /blog/what-is-a-half-birthday post",
    run: day9HalfBirthdayPost,
  },
  {
    id: "plan-day10-list-template",
    label: "Day 10: /birthday-list-template footer link",
    run: day10ListTemplate,
  },
  {
    id: "plan-day11-calendar-template",
    label: "Day 11: /birthday-calendar-template footer link",
    run: day11CalendarTemplate,
  },
  {
    id: "plan-day12-email-reminders",
    label: "Day 12: /birthday-email-reminders footer link",
    run: day12EmailReminders,
  },
  {
    id: "plan-day13-android",
    label: "Day 13: /android footer link",
    run: day13Android,
  },
  {
    id: "plan-day14-ios",
    label: "Day 14: /ios footer link",
    run: day14Ios,
  },
  {
    id: "plan-day15-iphone-calendar-post",
    label: "Day 15: /blog/how-to-add-birthdays-to-iphone-calendar post and footer link",
    run: day15IphoneCalendarPost,
  },
  {
    id: "plan-day15-humanize-post",
    label: "Day 15: humanize the iPhone calendar post copy",
    run: day15HumanizePost,
  },
  {
    id: "plan-day16-google-calendar-post",
    label: "Day 16: /blog/google-calendar-birthday-reminders post and footer link",
    run: day16GoogleCalendarPost,
  },
  {
    id: "plan-day17-facebook-post",
    label: "Day 17: /blog/facebook-birthday-reminders post and footer link",
    run: day17FacebookPost,
  },
  {
    id: "plan-day18-countdown-post",
    label: "Day 18: /blog/birthday-countdown-instagram-snapchat post and footer link",
    run: day18CountdownPost,
  },
  {
    id: "plan-day19-countdown-ideas",
    label: "Day 19: /blog/birthday-countdown-ideas post, 301 from two old countdown posts, footer link",
    run: day19CountdownIdeasPost,
  },
  {
    id: "plan-day20-reminder-messages",
    label: "Day 20: birthday reminder message post",
    run: day20ReminderMessagePost,
  },
  {
    id: "plan-day21-anniversary-reminder-app",
    label: "Day 21: /anniversary-reminder-app",
    run: async () =>
      (await pageMeta(DAY21_PATH, migrateDay21Meta, "30-day plan Day 21: title and description")) +
      (await seoPage(DAY21_SLUG, migrateDay21PageContent, "30-day plan Day 21: page copy, FAQ, three H2s")),
  },
  {
    id: "plan-day22-remember-post",
    label: "Day 22: four posts merged into /blog/how-to-never-forget-a-birthday-again",
    run: day22RememberPost,
  },
  {
    id: "printable-tracker-meta-2026-12",
    label: "/birthday-tracker-printable title and description",
    run: async () =>
      (await pageMeta(PRINTABLE_PATH, migratePrintableMeta, "Printable tracker: shorter title and description")) +
      (await seoPage(PRINTABLE_SLUG, migratePrintableMeta, "Printable tracker: shorter title and description")),
  },
  {
    id: "plan-day23-raksha-bandhan-2027",
    label: "Day 23: /blog/raksha-bandhan moves to 2027",
    run: day23RakshaBandhan,
  },
  {
    id: "jan-02-titles-2027",
    label: "Jan 2: 2026 to 2027 in titles and first lines",
    run: async () =>
      (await editSavedPosts(JAN2_POST_EDITS, "January plan, Jan 2: 2026 to 2027")) +
      (await pageMeta(CAL_PATH, migrateJan2CalendarMeta, "January plan, Jan 2: 2026 to 2027")),
  },
  {
    id: "jan-02-off-topic-posts",
    label: "Jan 2: off-topic posts that don't help the site go back to draft",
    run: () => retirePosts(JAN2_RETIRED, "January plan, Jan 2: off-topic post taken offline"),
  },
];

async function main(): Promise<void> {
  loadEnvLocal();
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    if (AUTO) {
      console.log("[plan content] MONGODB_URI not set; skipping.");
      return;
    }
    console.error("MONGODB_URI is not set. Export it or put it in website/.env.local.");
    process.exit(1);
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  const markers = mongoose.connection.db!.collection<{ _id: string }>("content_migrations");

  for (const step of STEPS) {
    if (AUTO && (await markers.findOne({ _id: step.id }))) {
      console.log(`[plan content] ${step.label}: already applied; skipping.`);
      continue;
    }
    console.log(`[plan content] ${step.label}${APPLY ? "" : " (dry run)"}`);
    const total = await step.run();
    console.log(`  ${total} change${total === 1 ? "" : "s"} ${APPLY ? "saved" : "to make"}.`);
    if (APPLY) {
      await markers.updateOne(
        { _id: step.id },
        { $set: { appliedAt: new Date(), changes: total, mode: AUTO ? "build" : "manual" } },
        { upsert: true },
      );
    }
  }
  await mongoose.disconnect();
}

main().catch(async (err) => {
  await mongoose.disconnect().catch(() => {});
  if (AUTO) {
    console.warn("[plan content] skipped, the build continues:", err instanceof Error ? err.message : err);
    process.exit(0);
  }
  console.error(err);
  process.exit(1);
});
