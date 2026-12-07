/**
 * 30-day plan, Day 12: the new /birthday-email-reminders page.
 *
 * The page itself is code. The only thing in Mongo to touch is a saved
 * navigation, which replaces the code footer wholesale, so the build adds the
 * footer link to it (scripts/apply-plan-content.ts). Pure and idempotent.
 */
import { COUNTDOWN_PATH } from "../birthday-countdown-page";
import { CAL_PATH } from "../birthday-calendar-template-page";
import { EMAIL_LABEL, EMAIL_PATH } from "../birthday-email-reminders-page";
import { LIST_PATH } from "../birthday-list-template-page";
import { HALF_PATH } from "../half-birthday-page";
import type { NavigationConfig, NavLink } from "../types";

export const DAY12_FOOTER_LINK: NavLink = {
  id: "f-birthday-email-reminders",
  label: EMAIL_LABEL,
  href: EMAIL_PATH,
  order: 0,
  visible: true,
  external: false,
};

/**
 * Add the page to a saved footer's "Explore" group, right after the Day 11
 * birthday calendar template (or the list template, the half birthday
 * calculator, the countdown, the countdown app, or at the end). A saved
 * navigation with no Explore group, or one already linking the page, is left
 * alone.
 */
export function addEmailRemindersToFooter(nav: Partial<NavigationConfig>): {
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
  if (group.links.some((l) => l.href === EMAIL_PATH)) return { next: nav, changes: [] };

  const sorted = [...group.links].sort((a, b) => a.order - b.order);
  let after = -1;
  for (const href of [CAL_PATH, LIST_PATH, HALF_PATH, COUNTDOWN_PATH, "/birthday-countdown-app"]) {
    after = sorted.findIndex((l) => l.href === href);
    if (after >= 0) break;
  }
  sorted.splice(after >= 0 ? after + 1 : sorted.length, 0, DAY12_FOOTER_LINK);
  const links = sorted.map((link, order) => ({ ...link, order }));

  const nextGroups = groups.map((g, i) => (i === index ? { ...g, links } : g));
  return {
    next: { ...nav, footer: { ...nav.footer!, groups: nextGroups } },
    changes: [`Footer "Explore": added "${EMAIL_LABEL}" -> ${EMAIL_PATH}`],
  };
}
