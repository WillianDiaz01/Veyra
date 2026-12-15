"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function SignupPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [confirmPasswordError, setConfirmPasswordError] = useState("");
    const [formFeedback, setFormFeedback] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setConfirmPasswordError("Your passwords do not match.");
      setFormFeedback("");
      return;
    }

    setConfirmPasswordError("");
    setFormFeedback("Account creation is not connected yet. No account has been created.");
  }

  return (
    <main className="auth-page">
      <section className="auth-container" aria-labelledby="signup-heading">

        <Link href="/" className="auth-brand">
          VEYRA <span>BY CHBW</span>
        </Link>

        <div className="auth-heading">
          <p>YOUR CREATIVE SPACE STARTS HERE</p>
          <h1 id="signup-heading">Create your account.</h1>
          <span>
            Join Veyra and give your creativity room to grow.
          </span>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>

          <label>
            Full name
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              autoComplete="name"
              required
            />
          </label>

          <label>
            Email address
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </label>

         <div className="password-field">
        <label htmlFor="signup-password">Password</label>
        <div className="password-wrapper">
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={8}
              onChange={() => {
                setConfirmPasswordError("");
                setFormFeedback("");
              }}
              required
            />

            <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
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
        </div>

        <div className="password-field">
        <label htmlFor="signup-confirm-password">Confirm password</label>
        <div className="password-wrapper">
            <input
              id="signup-confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm your password"
              autoComplete="new-password"
              aria-invalid={Boolean(confirmPasswordError)}
              aria-describedby={confirmPasswordError ? "signup-confirm-error" : undefined}
              onChange={() => {
                setConfirmPasswordError("");
                setFormFeedback("");
              }}
              required
            />

            <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
            aria-pressed={showConfirmPassword}
            >
              {showConfirmPassword ? (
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
        {confirmPasswordError && (
          <span className="auth-field-error" id="signup-confirm-error" role="alert">
            {confirmPasswordError}
          </span>
        )}
        </div>

         <button type="submit">
            Create account
         </button>

         {formFeedback && (
           <p className="auth-form-feedback" role="status" aria-live="polite">
             {formFeedback}
           </p>
         )}

         <div className="auth-divider">
         <span>OR</span>
         </div>

        <button
          type="button"
          className="google-button"
          onClick={() => setFormFeedback("Google sign-up is not connected yet.")}
        >
          <svg
           width="19"
           height="19"
           viewBox="0 0 48 48"
           aria-hidden="true"
          >
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.77 46.98 31.7 46.98 24.55z"/>
            <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>

             Continue with Google
        </button>

        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link href="/login">Log in</Link>
        </p>

        <Link href="/" className="auth-back">
          ← Back to Veyra
        </Link>

      </section>
    </main>
  );
}
