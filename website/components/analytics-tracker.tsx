"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { isTrackedPath, pageTypeFor, setAnalyticsDefaults, track } from "@/lib/analytics";

/**
 * Site-wide GA4 behaviour events, mounted once in the root layout. Renders
 * nothing. Every listener is reset per page view (i.e. per pathname), so
 * "once per page view" really means once per route the visitor lands on.
 *
 * - scroll_depth: 25 / 50 / 75 / 90 %, each once.
 * - page_read: after 30 s of the tab actually being visible.
 * - form_start: first focus inside a `<form data-form-name="…">`.
 * - cta_click: any click inside `[data-cta]` (location from the nearest
 *   `[data-cta-location]`), plus store / download links that weren't tagged.
 * - contact_click: tel:, mailto: and WhatsApp links — the method only, never
 *   the address.
 */

// Client modules evaluate before hydration, and the GA inline script is
// injected after it (`afterInteractive`), so the first page_view can already
// carry the page type. See components/analytics-scripts.tsx.
if (typeof window !== "undefined") {
  window.__bdrPageType = pageTypeFor(window.location.pathname);
}

const SCROLL_MARKS = [25, 50, 75, 90] as const;
const READ_AFTER_MS = 30_000;

function contactMethod(href: string): "phone" | "email" | "whatsapp" | null {
  const h = href.trim().toLowerCase();
  if (h.startsWith("tel:")) return "phone";
  if (h.startsWith("mailto:")) return "email";
  if (
    h.startsWith("whatsapp:") ||
    /^https?:\/\/(www\.)?(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|whatsapp\.com\/send)/.test(h)
  ) {
    return "whatsapp";
  }
  return null;
}

/** Store / download links nobody remembered to tag with data-cta. */
function implicitCta(anchor: HTMLAnchorElement): string | null {
  const href = anchor.href.toLowerCase();
  if (/^https?:\/\/(apps|itunes)\.apple\.com\//.test(href)) return "app_store";
  if (/^https?:\/\/play\.google\.com\//.test(href)) return "play_store";
  if (anchor.hasAttribute("download")) return "download";
  return null;
}

function ctaLocation(el: Element): string {
  const tagged = el.closest<HTMLElement>("[data-cta-location]")?.dataset.ctaLocation;
  if (tagged) return tagged;
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  if (el.closest("nav")) return "nav";
  return "body";
}

export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const tracked = isTrackedPath(pathname);
    const pageType = pageTypeFor(pathname);
    window.__bdrPageType = pageType;
    setAnalyticsDefaults({ page_type: pageType });
    if (!tracked) return;

    /* ------------------------------ scroll depth ------------------------------ */
    const fired = new Set<number>();
    let frame = 0;
    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const percent = ((window.scrollY + window.innerHeight) / doc.scrollHeight) * 100;
      for (const mark of SCROLL_MARKS) {
        if (percent >= mark && !fired.has(mark)) {
          fired.add(mark);
          track("scroll_depth", { percent_scrolled: mark });
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    /* -------------------------------- page read -------------------------------- */
    let remaining = READ_AFTER_MS;
    let visibleSince = 0;
    let readTimer: number | undefined;
    let read = false;
    const startReadClock = () => {
      if (read || readTimer !== undefined) return;
      visibleSince = Date.now();
      readTimer = window.setTimeout(() => {
        read = true;
        readTimer = undefined;
        track("page_read");
      }, remaining);
    };
    const pauseReadClock = () => {
      if (readTimer === undefined) return;
      window.clearTimeout(readTimer);
      readTimer = undefined;
      remaining = Math.max(0, remaining - (Date.now() - visibleSince));
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") startReadClock();
      else pauseReadClock();
    };
    if (document.visibilityState === "visible") startReadClock();
    document.addEventListener("visibilitychange", onVisibility);

    /* -------------------------------- form start ------------------------------- */
    const startedForms = new Set<string>();
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const name = target.closest<HTMLFormElement>("form[data-form-name]")?.dataset.formName;
      if (!name || startedForms.has(name)) return;
      startedForms.add(name);
      track("form_start", { form_name: name });
    };
    document.addEventListener("focusin", onFocusIn);

    /* --------------------------------- clicks --------------------------------- */
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (anchor) {
        const method = contactMethod(anchor.getAttribute("href") ?? "");
        if (method) {
          track("contact_click", { contact_method: method });
          return;
        }
      }

      const ctaEl = target.closest<HTMLElement>("[data-cta]");
      const ctaName = ctaEl?.dataset.cta || (anchor ? implicitCta(anchor) : null);
      if (ctaName) {
        track("cta_click", {
          cta_name: ctaName,
          cta_location: ctaLocation(ctaEl ?? anchor ?? target),
        });
      }
    };
    // Capture phase: a link that navigates away (or a handler that stops
    // propagation) still gets counted.
    document.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      pauseReadClock();
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("click", onClick, true);
    };
  }, [pathname]);

  return null;
}
