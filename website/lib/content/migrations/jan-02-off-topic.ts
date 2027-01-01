/**
 * January 2027 plan, Jan 2: off-topic blog posts that don't help the site.
 *
 * A post stays if it gets clicks from Google, or ranks on page 1 or 2 for a
 * real search (its own full title doesn't count), or has a link from another
 * site. A close call stays (the pink flowers post: page 1 on average, no clicks
 * yet). Numbers per post are in the plan's jan-02-off-topic.md. Nothing is
 * deleted: a retired post goes back to draft with a revision, so it can be
 * published again from /seoteam.
 */
export const JAN2_KEEP_SLUG = "50th-anniversary-color-ideas-create-a-beautiful-golden-celebration";

/** slug -> where its URL goes, or null when no page here answers the same need (the URL then gives a 404). */
export const JAN2_RETIRED: Record<string, string | null> = {
  "50th-anniversary-decorations": `/blog/${JAN2_KEEP_SLUG}`,
  "oscar-ballot-2026-printable-add-hollywood-fun-to-your-awards-night-party": null,
  "sympathy-messages-150-heartfelt-messages-for-every-relationship-and-situation": null,
  "tulips-meaning-colors-and-the-complete-care-guide": null,
  "thanksgiving-invitation-ideas-to-bring-family-and-friends-together": null,
  "types-of-flowers-35-popular-flowers-and-their-meanings-for-every-birthday-occasi": null,
  "the-most-beautiful-flowers-and-their-meanings-a-guide-to-choosing-the-perfect-bi": null,
  "thanksgiving-day": null,
  "christmas-eve": null,
};
