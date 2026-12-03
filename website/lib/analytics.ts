/**
 * GA4 custom events.
 *
 * `track()` is the only way the site sends a custom event. It is deliberately
 * boring: it calls `window.gtag` only when the tag is actually on the page
 * (it's skipped entirely when Site settings has no GA4 ID, or a blocker ate
 * it), it never throws, and it refuses to forward anything that looks like
 * personal data. GA4's terms forbid PII, and none of the reports we care about
 * need it — what was clicked and where, never who.
 *
 * The parameter names below match the event-scoped custom dimensions already
 * registered in GA4 admin. Renaming one silently orphans its dimension.
 */

export type AnalyticsParams = {
  form_name?: string;
  cta_name?: string;
  cta_location?: string;
  percent_scrolled?: number;
  listing_name?: string;
  contact_method?: "phone" | "email" | "whatsapp";
  page_type?: string;
  visitor_local_hour?: number;
  /** GA4's recommended `sign_up` parameter (e.g. "email", "google"). */
  method?: string;
  /** Coarse failure bucket for `form_error` — never the server's message. */
  error_type?: string;
};

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    /** Page type of the current route, read by the inline GA config script. */
    __bdrPageType?: string;
  }
}

/* ------------------------------- page types ------------------------------- */

/** Signed-in screens. They all share one bucket: none is a landing page. */
const APP_PREFIXES = [
  "/dashboard",
  "/calendar",
  "/people",
  "/reminders",
  "/lists",
  "/settings",
  "/import",
  "/invite",
];

/** The free, interactive calculators. */
const TOOL_PATHS = ["/birthday-countdown", "/half-birthday-calculator"];

/** Keyword landing pages (SeoLandingPage). */
const LANDING_PATHS = [
  "/anniversary-reminder-app",
  "/birthday-alarm",
  "/birthday-calendar",
  "/birthday-countdown-app",
  "/birthday-tracker",
  "/birthday-tracker-printable",
  "/family-birthday-calendar",
  "/free",
];

/** Admin areas: no custom events are sent from these. */
const UNTRACKED_PREFIXES = ["/seoteam", "/analyticshub"];

function matches(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function pageTypeFor(pathname: string | null | undefined): string {
  const path = (pathname || "/").replace(/\/+$/, "") || "/";
  if (path === "/") return "home";
  if (matches(path, "/blog")) return "blog";
  if (matches(path, "/features")) return "features";
  if (matches(path, "/pricing")) return "pricing";
  if (matches(path, "/download")) return "download";
  if (matches(path, "/signup")) return "signup";
  if (matches(path, "/login") || matches(path, "/auth")) return "login";
  if (matches(path, "/welcome")) return "onboarding";
  if (matches(path, "/contact")) return "contact";
  if (path === "/privacy" || path === "/terms") return "legal";
  if (TOOL_PATHS.includes(path)) return "tool";
  if (LANDING_PATHS.includes(path)) return "landing";
  if (APP_PREFIXES.some((p) => matches(path, p))) return "app";
  if (UNTRACKED_PREFIXES.some((p) => matches(path, p))) return "admin";
  return "other";
}

export function isTrackedPath(pathname: string | null | undefined): boolean {
  const path = pathname || "/";
  return !UNTRACKED_PREFIXES.some((p) => matches(path, p));
}

/* ------------------------------ PII scrubbing ------------------------------ */

const EMAIL_RE = /[^\s@]+@[^\s@]+\.[^\s@]+/;
/** Seven or more digits, allowing the usual separators: a phone number. */
const PHONE_RE = /(?:\+?\d[\s().-]*){7,}/;
/** A full date (birthdays): 1990-06-12, 06/12/1990, 12.06.90 … */
const DATE_RE = /\b\d{1,4}[-/.]\d{1,2}[-/.]\d{1,4}\b/;
const MAX_LEN = 100;

function cleanValue(value: unknown): string | number | boolean | undefined {
  if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
  if (typeof value === "boolean") return value;
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  if (EMAIL_RE.test(trimmed) || PHONE_RE.test(trimmed) || DATE_RE.test(trimmed)) {
    return undefined;
  }
  return trimmed.slice(0, MAX_LEN);
}

/** Keep only primitive, non-personal values. Exported for tests. */
export function sanitizeParams(params: Record<string, unknown>): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    const clean = cleanValue(value);
    if (clean !== undefined) out[key] = clean;
  }
  return out;
}

/* ---------------------------------- track ---------------------------------- */

/**
 * Send a GA4 event. Every event carries `page_type` and `visitor_local_hour`
 * unless the caller already set them. Safe to call from anywhere, any time.
 */
export function track(eventName: string, params: AnalyticsParams = {}): void {
  try {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;
    if (!isTrackedPath(window.location.pathname)) return;
    window.gtag(
      "event",
      eventName,
      sanitizeParams({
        page_type: pageTypeFor(window.location.pathname),
        visitor_local_hour: new Date().getHours(),
        ...params,
      }),
    );
  } catch {
    // Analytics must never break the page.
  }
}

/** `gtag('set', …)` with the same guards as `track`. */
export function setAnalyticsDefaults(params: AnalyticsParams): void {
  try {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;
    window.gtag("set", sanitizeParams(params));
  } catch {
    // ignore
  }
}
