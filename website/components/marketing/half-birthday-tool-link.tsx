import { ToolLinkStrip } from "./tool-link-strip";

/**
 * 30-day plan, Day 8: the link into /half-birthday-calculator from related
 * pages, with the keyword as the link text. See `tool-link-strip.tsx`.
 */
export function HalfBirthdayToolLink() {
  return <ToolLinkStrip tools={["half-birthday"]} />;
}
