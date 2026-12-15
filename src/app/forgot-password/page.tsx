"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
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
              <h1 id="recovery-heading">Password recovery isn&apos;t available yet.</h1>
              <span>
                No reset email has been sent. Password recovery will be available
                when account services are connected.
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
                />
              </label>
              <button type="submit">Send reset instructions</button>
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
