import { ToolLinkStrip } from "./tool-link-strip";

/**
 * 30-day plan, Day 7: the link into /birthday-countdown from related pages,
 * with the keyword as the link text. See `tool-link-strip.tsx`.
 */
export function CountdownToolLink() {
  return <ToolLinkStrip tools={["countdown"]} />;
}
