"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

import { AuthShell } from "@/components/app/auth-shell";
import { GoogleAuthButton } from "@/components/app/google-auth-button";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/input";
import { track } from "@/lib/analytics";
import { ApiError } from "@/lib/api";
import { DEFAULT_AFTER_AUTH, safeNextPath, withNext } from "@/lib/next-path";
import { useAuth } from "@/providers/auth-provider";

/**
 * Email + password login (FR-1). Redirects to the app once a session exists —
 * to `?next=` when the guard sent them here from somewhere specific (an invite
 * link, say), otherwise the calendar.
 */
function LoginForm() {
  const { status, signIn } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNextPath(searchParams.get("next")) ?? DEFAULT_AFTER_AUTH;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Surface a failed / unavailable Google sign-in bounced back here by the API.
  const googleParam = searchParams.get("google");
  const googleError =
    googleParam === "unavailable"
      ? "Google sign-in isn't available right now. Use your email and password."
      : googleParam === "error"
        ? "Couldn't sign you in with Google. Please try again."
        : null;

  // Already signed in (e.g. opened /login with a live session) → into the app.
  useEffect(() => {
    if (status === "authenticated") router.replace(next);
  }, [status, router, next]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await signIn(email.trim(), password);
      router.replace(next);
    } catch (err) {
      const rejected = err instanceof ApiError && err.status === 401;
      track("form_error", { form_name: "login", error_type: rejected ? "invalid_credentials" : "server" });
      setError(
        rejected
          ? "That email and password don't match. Try again."
          : "Couldn't sign you in. Check your connection and try again.",
      );
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your reminders."
      footer={
        <>
          New here?{" "}
          <Link
            href={withNext("/signup", searchParams.get("next"))}
            className="font-medium text-biro hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={submit} data-form-name="login" className="flex flex-col gap-4">
        {googleError && (
          <p role="alert" className="text-sm text-danger-fg">
            {googleError}
          </p>
        )}
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          showPasswordToggle
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={error}
        />
        <Button type="submit" size="lg" className="mt-1 w-full" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </form>
      <GoogleAuthButton label="Sign in with Google" next={searchParams.get("next")} />
    </AuthShell>
  );
}

// useSearchParams (for the ?google=… flag) must sit under a Suspense boundary.
export default function LoginPage() {
  return (
    <Suspense fallback={<AuthShell title="Welcome back" subtitle="Sign in to your reminders."><span /></AuthShell>}>
      <LoginForm />
    </Suspense>
  );
}
