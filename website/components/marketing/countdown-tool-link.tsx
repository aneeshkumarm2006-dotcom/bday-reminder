import { Timer } from "lucide-react";
import Link from "next/link";

import { COUNTDOWN_LINK_TEXT, COUNTDOWN_PATH } from "@/lib/content/birthday-countdown-page";

/**
 * 30-day plan, Day 7: the link into /birthday-countdown from related pages,
 * with the keyword as the link text. Lives in code (passed to `SeoLandingPage`
 * as `afterHero` by the route files) so it shows whatever copy is saved for the
 * page in /seoteam.
 */
export function CountdownToolLink() {
  return (
    <section className="border-y border-border-subtle bg-surface-sunken/60">
      <div className="mx-auto w-full max-w-5xl px-5 py-6">
        <p className="text-center text-sm leading-relaxed text-ink-secondary">
          <Timer size={15} aria-hidden="true" className="mr-1.5 inline-block align-[-2px] text-biro" />
          Asking &ldquo;
          <Link href={COUNTDOWN_PATH} className="font-medium text-biro underline underline-offset-4">
            {COUNTDOWN_LINK_TEXT}
          </Link>
          ?&rdquo; Our free countdown answers it in a second, no sign-up needed.
        </p>
      </div>
    </section>
  );
}
