import { CalendarHeart, Timer } from "lucide-react";
import Link from "next/link";

import { COUNTDOWN_LINK_TEXT, COUNTDOWN_PATH } from "@/lib/content/birthday-countdown-page";
import { HALF_LINK_TEXT, HALF_PATH } from "@/lib/content/half-birthday-page";

/**
 * 30-day plan, Days 7 and 8: the thin band that links related pages to the
 * free tools, with each tool's keyword as the link text. Rendered from route
 * files (as `afterHero` on the keyword pages), so a saved layout in /seoteam
 * can't drop it. Several tools on one page share a single band.
 */

export type ToolLinkId = "countdown" | "half-birthday";

const TOOL_LINKS = {
  countdown: {
    Icon: Timer,
    href: COUNTDOWN_PATH,
    text: COUNTDOWN_LINK_TEXT,
    before: "Asking “",
    after: "?” Our free countdown answers it in a second, no sign-up needed.",
  },
  "half-birthday": {
    Icon: CalendarHeart,
    href: HALF_PATH,
    text: HALF_LINK_TEXT,
    before: "When is your half birthday? Our free ",
    after: " finds it in a second, no sign-up needed.",
  },
} as const;

export function ToolLinkStrip({ tools }: { tools: ToolLinkId[] }) {
  return (
    <section className="border-y border-border-subtle bg-surface-sunken/60">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-5 py-6">
        {tools.map((id) => {
          const { Icon, href, text, before, after } = TOOL_LINKS[id];
          return (
            <p key={id} className="text-center text-sm leading-relaxed text-ink-secondary">
              <Icon size={15} aria-hidden="true" className="mr-1.5 inline-block align-[-2px] text-biro" />
              {before}
              <Link href={href} className="font-medium text-biro underline underline-offset-4">
                {text}
              </Link>
              {after}
            </p>
          );
        })}
      </div>
    </section>
  );
}
