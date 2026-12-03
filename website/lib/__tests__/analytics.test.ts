import { afterEach, describe, expect, it, vi } from "vitest";

import { isTrackedPath, pageTypeFor, sanitizeParams, track } from "@/lib/analytics";

describe("pageTypeFor", () => {
  it.each([
    ["/", "home"],
    ["/blog", "blog"],
    ["/blog/best-birthday-reminder-apps", "blog"],
    ["/signup", "signup"],
    ["/login", "login"],
    ["/auth/google", "login"],
    ["/welcome/birthday", "onboarding"],
    ["/contact", "contact"],
    ["/privacy", "legal"],
    ["/birthday-countdown", "tool"],
    ["/birthday-alarm", "landing"],
    ["/people/abc123", "app"],
    ["/pricing", "pricing"],
    ["/some-admin-page", "other"],
    ["/blogroll", "other"],
  ])("%s → %s", (path, type) => {
    expect(pageTypeFor(path)).toBe(type);
  });
});

describe("isTrackedPath", () => {
  it("skips the admin areas", () => {
    expect(isTrackedPath("/seoteam/pages")).toBe(false);
    expect(isTrackedPath("/analyticshub")).toBe(false);
    expect(isTrackedPath("/seoteamwork")).toBe(true);
  });
});

describe("sanitizeParams", () => {
  it("drops personal-looking values and non-primitives", () => {
    expect(
      sanitizeParams({
        form_name: "signup",
        percent_scrolled: 50,
        email: "a@b.co",
        phone: "+1 (415) 555-0100",
        birthday: "1990-06-12",
        nested: { x: 1 },
        empty: "  ",
      }),
    ).toEqual({ form_name: "signup", percent_scrolled: 50 });
  });
});

describe("track", () => {
  afterEach(() => {
    delete window.gtag;
  });

  it("is a no-op without gtag", () => {
    expect(() => track("cta_click", { cta_name: "signup" })).not.toThrow();
  });

  it("adds page_type and visitor_local_hour", () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    track("cta_click", { cta_name: "signup" });
    expect(gtag).toHaveBeenCalledWith(
      "event",
      "cta_click",
      expect.objectContaining({
        cta_name: "signup",
        page_type: "home",
        visitor_local_hour: new Date().getHours(),
      }),
    );
  });

  it("swallows gtag errors", () => {
    window.gtag = () => {
      throw new Error("boom");
    };
    expect(() => track("page_read")).not.toThrow();
  });
});
