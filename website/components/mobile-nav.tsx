"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import type { NavLink, NavigationConfig } from "@/lib/content/types";

/**
 * Mobile disclosure menu (Stage 12 a11y). The desktop <nav> is hidden below md;
 * without this the in-page section links are unreachable on phones. A labelled
 * button (aria-expanded / aria-controls) toggles the same admin-managed links;
 * selecting one closes the panel. Hidden at md and up, where the desktop nav
 * takes over.
 */
export function MobileNav({
  links,
  ctas,
  showThemeToggle = false,
}: {
  links: NavLink[];
  ctas: NavigationConfig["header"]["ctas"];
  /** On phones the header has no room for the toggle, so it lives in the menu. */
  showThemeToggle?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-border-strong text-ink-secondary transition-colors hover:bg-surface-sunken hover:text-ink"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          className="absolute left-0 right-0 top-16 border-b border-border-subtle bg-paper px-5 py-2 shadow-sm"
        >
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              onClick={() => setOpen(false)}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="block rounded-md px-3 py-3 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-sunken hover:text-ink"
            >
              {link.label}
            </Link>
          ))}

          {ctas.show && (
            <>
              <div className="my-2 border-t border-border-subtle" />

              {ctas.loginLabel && (
                <Link
                  href="/login"
                  data-cta="login"
                  data-cta-location="mobile_nav"
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-3 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-sunken hover:text-ink"
                >
                  {ctas.loginLabel}
                </Link>
              )}
              {ctas.signupLabel &&
                (ctas.signupHref ? (
                  <Link
                    href={ctas.signupHref}
                    data-cta="signup"
                    data-cta-location="mobile_nav"
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-3 text-sm font-medium text-biro transition-colors hover:bg-surface-sunken"
                  >
                    {ctas.signupLabel}
                  </Link>
                ) : (
                  <span
                    className="block px-3 py-3 text-sm font-medium text-ink-muted"
                    aria-label={`${ctas.signupLabel} — not available yet`}
                  >
                    {ctas.signupLabel}
                  </span>
                ))}
            </>
          )}

          {showThemeToggle && (
            <div className="mt-2 flex items-center justify-between border-t border-border-subtle px-3 pt-2 sm:hidden">
              <span className="text-sm font-medium text-ink-secondary">Theme</span>
              <ThemeToggle />
            </div>
          )}
        </nav>
      ) : null}
    </div>
  );
}
