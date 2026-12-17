"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient as createSupabaseBrowserClient } from "../../lib/supabase/client";

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) return;

    const formData = new FormData(event.currentTarget);
    const emailValue = formData.get("email");
    const email = typeof emailValue === "string" ? emailValue.trim() : "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const redirectTo = new URL("/auth/callback", window.location.origin);
      redirectTo.searchParams.set("next", "/reset-password");

      const { error: requestError } = await supabase.auth.resetPasswordForEmail(
        email,
        { redirectTo: redirectTo.toString() },
      );

      if (requestError) {
        setError("We couldn’t process your request right now. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("We couldn’t process your request right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-container" aria-labelledby="recovery-heading">
        <Link href="/" className="auth-brand">
          VEYRA <span>BY CHBW</span>
        </Link>

        {submitted ? (
          <div className="recovery-success" role="status" aria-live="polite">
            <div className="recovery-success-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 12.5l4.5 4.5L19 7" />
              </svg>
            </div>
            <div className="auth-heading">
              <h1 id="recovery-heading">Check your inbox.</h1>
              <span>
                If an account exists for that email address, you&apos;ll receive
                instructions to reset your password.
              </span>
            </div>
            <Link href="/login" className="recovery-login-link">
              Back to login
            </Link>
          </div>
        ) : (
          <>
            <div className="auth-heading">
              <h1 id="recovery-heading">Forgot your password?</h1>
              <span>
                It happens. Enter your email address and we&apos;ll help you get
                back into your creative space.
              </span>
            </div>

            <form className="signup-form" onSubmit={handleSubmit}>
              <label htmlFor="recovery-email">
                Email address
                <input
                  id="recovery-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "recovery-email-error" : undefined}
                />
                {error && (
                  <span className="auth-field-error" id="recovery-email-error" role="alert">
                    {error}
                  </span>
                )}
              </label>
              <button type="submit" disabled={submitting} aria-busy={submitting}>
                {submitting ? "Sending instructions…" : "Send reset instructions"}
              </button>
            </form>

            <p className="auth-switch">
              Remember your password? <Link href="/login">Back to login</Link>
            </p>
          </>
        )}

        <Link href="/" className="auth-back">
          ← Back to Veyra
        </Link>
      </section>
    </main>
  );
}
