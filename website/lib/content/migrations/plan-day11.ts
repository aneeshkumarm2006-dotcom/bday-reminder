/**
 * 30-day plan, Day 11: the new /birthday-calendar-template page.
 *
 * The page itself is code. The only thing in Mongo to touch is a saved
 * navigation, which replaces the code footer wholesale, so the build adds the
 * footer link to it (scripts/apply-plan-content.ts). Pure and idempotent.
 */
import { COUNTDOWN_PATH } from "../birthday-countdown-page";
import { CAL_LABEL, CAL_PATH } from "../birthday-calendar-template-page";
import { LIST_PATH } from "../birthday-list-template-page";
import { HALF_PATH } from "../half-birthday-page";
import type { NavigationConfig, NavLink } from "../types";

export const DAY11_FOOTER_LINK: NavLink = {
  id: "f-birthday-calendar-template",
  label: CAL_LABEL,
  href: CAL_PATH,
  order: 0,
  visible: true,
  external: false,
};

/**
 * Add the page to a saved footer's "Explore" group, right after the Day 10
 * birthday list template (or the half birthday calculator, the countdown, the
 * countdown app, or at the end). A saved navigation with no Explore group, or
 * one already linking the page, is left alone.
 */
export function addCalendarTemplateToFooter(nav: Partial<NavigationConfig>): {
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
  if (group.links.some((l) => l.href === CAL_PATH)) return { next: nav, changes: [] };

  const sorted = [...group.links].sort((a, b) => a.order - b.order);
  let after = -1;
  for (const href of [LIST_PATH, HALF_PATH, COUNTDOWN_PATH, "/birthday-countdown-app"]) {
    after = sorted.findIndex((l) => l.href === href);
    if (after >= 0) break;
  }
  sorted.splice(after >= 0 ? after + 1 : sorted.length, 0, DAY11_FOOTER_LINK);
  const links = sorted.map((link, order) => ({ ...link, order }));

  const nextGroups = groups.map((g, i) => (i === index ? { ...g, links } : g));
  return {
    next: { ...nav, footer: { ...nav.footer!, groups: nextGroups } },
    changes: [`Footer "Explore": added "${CAL_LABEL}" -> ${CAL_PATH}`],
  };
}
