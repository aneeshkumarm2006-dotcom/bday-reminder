/**
 * 30-day plan, Day 7: the new /birthday-countdown tool page.
 *
 * The page itself is code. What lives in Mongo is handled by the build
 * (scripts/apply-plan-content.ts): the old countdown blog post is unpublished
 * (its URL 301s to the new page from next.config.ts, so it should leave the
 * sitemap and the blog index), links to it in other posts are repointed, and
 * the footer link is added to a saved navigation, which otherwise replaces the
 * code default wholesale. Pure and idempotent.
 */
import {
  COUNTDOWN_LABEL,
  COUNTDOWN_OLD_BLOG_PATH,
  COUNTDOWN_PATH,
} from "../birthday-countdown-page";
import type { NavigationConfig, NavLink } from "../types";

export const DAY7_FOOTER_LINK: NavLink = {
  id: "f-birthday-countdown",
  label: COUNTDOWN_LABEL,
  href: COUNTDOWN_PATH,
  order: 0,
  visible: true,
  external: false,
};

/** Point any link at the old blog post to the new page. */
export function relinkToCountdown(html: string): string {
  return html.split(COUNTDOWN_OLD_BLOG_PATH).join(COUNTDOWN_PATH);
}

/**
 * Add the page to a saved footer's "Explore" group, right after the countdown
 * app. A saved navigation with no Explore group, or one already linking the
 * page, is left alone.
 */
export function addCountdownToFooter(nav: Partial<NavigationConfig>): {
  next: Partial<NavigationConfig>;
  changes: string[];
} {
  const groups = nav.footer?.groups;
  if (!Array.isArray(groups)) return { next: nav, changes: [] };
  const index = groups.findIndex(
    (g) => g.id === "footer-explore" || g.title?.trim().toLowerCase() === "explore",
  );
  if (index < 0) return { next: nav, changes: [] };
  const group = groups[index];
  if (group.links.some((l) => l.href === COUNTDOWN_PATH)) return { next: nav, changes: [] };

  const sorted = [...group.links].sort((a, b) => a.order - b.order);
  const after = sorted.findIndex((l) => l.href === "/birthday-countdown-app");
  sorted.splice(after >= 0 ? after + 1 : sorted.length, 0, DAY7_FOOTER_LINK);
  const links = sorted.map((link, order) => ({ ...link, order }));

  const nextGroups = groups.map((g, i) => (i === index ? { ...g, links } : g));
  return {
    next: { ...nav, footer: { ...nav.footer!, groups: nextGroups } },
    changes: [`Footer "Explore": added "${COUNTDOWN_LABEL}" -> ${COUNTDOWN_PATH}`],
  };
}
