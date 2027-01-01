/**
 * January 2027 plan: small text edits to posts saved in /seoteam. Each edit
 * names the exact saved text it replaces. It only runs when that text is there
 * once, so a post somebody reworded is left alone and reported in the build
 * log. Pure and idempotent.
 */
export type PostField = "title" | "metaTitle" | "excerpt" | "body";
export type PostEdit = { field: PostField; from: string; to: string };
export type EditablePost = Partial<Record<PostField, string>>;

export function editPost(post: EditablePost, edits: PostEdit[]) {
  const next: EditablePost = {};
  const changes: string[] = [];
  const missed: string[] = [];
  for (const { field, from, to } of edits) {
    const text = next[field] ?? post[field] ?? "";
    if (text.split(from).length === 2) {
      next[field] = text.replace(from, () => to);
      changes.push(`${field}: "${to}"`);
    } else if (!text.includes(to)) {
      missed.push(`${field}: "${from}"`);
    }
  }
  return { next, changes, missed };
}

/** Point links at one blog post somewhere else, without touching longer slugs that start the same. */
export const relinkPost = (text: string, slug: string, to: string) =>
  text.replace(new RegExp(`/blog/${slug}(?![A-Za-z0-9-])`, "g"), to);
