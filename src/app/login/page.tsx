"use client";

import { Suspense, useActionState, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { createClient as createSupabaseBrowserClient } from "../../lib/supabase/client";
import { loginAction, type LoginActionState } from "./actions";

const initialState: LoginActionState = {
  status: "idle",
  message: "",
  fieldErrors: {},
};

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginPageFallback />}>
      <LoginForm />
    </Suspense>
  );
}

function LoginPageFallback() {
  return (
    <main className="auth-page">
      <section className="auth-container" aria-busy="true">
        <Link href="/" className="auth-brand">
          VEYRA <span>BY CHBW</span>
        </Link>
        <div className="auth-heading">
          <h1>Welcome back.</h1>
          <span>Your creative space is waiting for you.</span>
        </div>
      </section>
    </main>
  );
}

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [googleFeedback, setGoogleFeedback] = useState("");
  const [googlePending, setGooglePending] = useState(false);
  const searchParams = useSearchParams();
  const callbackFeedback =
    searchParams.get("authError") === "callback"
      ? "That confirmation link could not be verified. It may have expired; request a new one and try again."
      : "";
  const recoveryFeedback =
    searchParams.get("authError") === "recovery"
      ? "That password reset link is invalid or expired. Request a new reset link to continue."
      : "";
  const passwordUpdatedFeedback =
    searchParams.get("passwordUpdated") === "1"
      ? "Your password was updated. Log in with your new password."
      : "";
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  async function handleGoogleSignIn() {
    if (pending || googlePending) return;

    setGoogleFeedback("");
    setGooglePending(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          skipBrowserRedirect: true,
        },
      });

      if (error || !data.url) {
        throw new Error("Google OAuth could not be initialized");
      }

      window.location.assign(data.url);
    } catch {
      setGooglePending(false);
      setGoogleFeedback("We couldn’t start Google sign-in. Please try again.");
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-container" aria-labelledby="login-heading">
        <Link href="/" className="auth-brand">
          VEYRA <span>BY CHBW</span>
        </Link>

        <div className="auth-heading">
          <h1 id="login-heading">Welcome back.</h1>
          <span>Your creative space is waiting for you.</span>
        </div>

        <form className="signup-form" action={formAction}>
          <label htmlFor="login-email">
            Email address
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
              aria-invalid={Boolean(state.fieldErrors.email)}
              aria-describedby={state.fieldErrors.email ? "login-email-error" : undefined}
            />
            {state.fieldErrors.email && (
              <span className="auth-field-error" id="login-email-error" role="alert">
                {state.fieldErrors.email}
              </span>
            )}
          </label>

          <div className="password-field">
            <label htmlFor="login-password">Password</label>
            <div className="password-wrapper">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                aria-invalid={Boolean(state.fieldErrors.password)}
                aria-describedby={
                  state.fieldErrors.password ? "login-password-error" : undefined
                }
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                disabled={pending || googlePending}
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8" />
                    <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.5 4.2 9.5 7-.4 1.1-1.3 2.4-2.5 3.6M6.2 6.2C3.9 7.6 2.7 9.8 2.5 12c.7 2.1 3.9 7 9.5 7 1.1 0 2.1-.2 3-.5" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
            {state.fieldErrors.password && (
              <span className="auth-field-error" id="login-password-error" role="alert">
                {state.fieldErrors.password}
              </span>
            )}
          </div>

          <div className="login-options">
            <Link href="/forgot-password" className="login-forgot">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={pending || googlePending}
            aria-busy={pending}
          >
            {pending ? "Logging in…" : "Log in"}
          </button>

          {state.message && (
            <p
              className="auth-form-feedback auth-form-feedback-error"
              role="alert"
              aria-live="assertive"
            >
              {state.message}
            </p>
          )}
          {callbackFeedback && (
            <p className="auth-form-feedback auth-form-feedback-error" role="alert">
              {callbackFeedback}
            </p>
          )}
          {recoveryFeedback && (
            <p className="auth-form-feedback auth-form-feedback-error" role="alert">
              {recoveryFeedback} <Link href="/forgot-password">Forgot password?</Link>
            </p>
          )}
          {passwordUpdatedFeedback && (
            <p
              className="auth-form-feedback auth-form-feedback-success"
              role="status"
              aria-live="polite"
            >
              {passwordUpdatedFeedback}
            </p>
          )}
          {googleFeedback && (
            <p
              className="auth-form-feedback auth-form-feedback-error"
              role="alert"
              aria-live="assertive"
            >
              {googleFeedback}
            </p>
          )}

          <div className="auth-divider" aria-label="or">
            <span>OR</span>
          </div>

          <button
            type="button"
            className="google-button"
            onClick={handleGoogleSignIn}
            disabled={pending || googlePending}
            aria-busy={googlePending}
          >
            <svg width="19" height="19" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.77 46.98 31.7 46.98 24.55z" />
              <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 019.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 000 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z" />
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
            </svg>
            {googlePending ? "Connecting to Google…" : "Continue with Google"}
          </button>
        </form>

        <p className="auth-switch">
          Don&apos;t have an account? <Link href="/signup">Sign up.</Link>
        </p>

        <Link href="/" className="auth-back">
          ← Back to Veyra
        </Link>
      </section>
    </main>
  );
}
