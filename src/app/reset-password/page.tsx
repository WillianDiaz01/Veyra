"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

type FormErrors = {
  password?: string;
  confirmPassword?: string;
};

function validatePasswords(password: string, confirmPassword: string): FormErrors {
  const errors: FormErrors = {};

  if (!password) {
    errors.password = "Enter a new password.";
  } else if (password.length < 8) {
    errors.password = "Your password must be at least 8 characters.";
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Confirm your new password.";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "The passwords don’t match.";
  }

  return errors;
}

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasSubmitted(true);

    const nextErrors = validatePasswords(password, confirmPassword);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setIsComplete(true);
    }
  }

  function handlePasswordChange(value: string) {
    setPassword(value);
    if (hasSubmitted) {
      setErrors(validatePasswords(value, confirmPassword));
    }
  }

  function handleConfirmPasswordChange(value: string) {
    setConfirmPassword(value);
    if (hasSubmitted) {
      setErrors(validatePasswords(password, value));
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-container" aria-labelledby="reset-heading">
        <Link href="/" className="auth-brand">
          VEYRA <span>BY CHBW</span>
        </Link>

        {isComplete ? (
          <div className="recovery-success" role="status" aria-live="polite">
            <div className="recovery-success-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 12.5l4.5 4.5L19 7" />
              </svg>
            </div>
            <div className="auth-heading">
              <h1 id="reset-heading">Password check complete.</h1>
              <span>
                Your passwords match. Password changes aren&apos;t connected yet,
                so no password has been changed.
              </span>
            </div>
            <Link href="/login" className="recovery-login-link">
              Go to login
            </Link>
          </div>
        ) : (
          <>
            <div className="auth-heading">
              <h1 id="reset-heading">Create a new password.</h1>
              <span>
                Choose a strong password to secure your creative space.
              </span>
            </div>

            <form className="signup-form" onSubmit={handleSubmit} noValidate>
              <div className="password-field">
                <label htmlFor="new-password">New password</label>
                <div className="password-wrapper">
                  <input
                    id="new-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => handlePasswordChange(event.target.value)}
                    placeholder="Create a new password"
                    autoComplete="new-password"
                    required
                    aria-required="true"
                    minLength={8}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "password-error" : undefined}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide new password" : "Show new password"}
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
                {errors.password && (
                  <span className="auth-field-error" id="password-error" role="alert">
                    {errors.password}
                  </span>
                )}
              </div>

              <div className="password-field">
                <label htmlFor="confirm-new-password">Confirm new password</label>
                <div className="password-wrapper">
                  <input
                    id="confirm-new-password"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(event) => handleConfirmPasswordChange(event.target.value)}
                    placeholder="Confirm your new password"
                    autoComplete="new-password"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={
                      errors.confirmPassword ? "confirm-password-error" : undefined
                    }
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword((visible) => !visible)}
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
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
                {errors.confirmPassword && (
                  <span
                    className="auth-field-error"
                    id="confirm-password-error"
                    role="alert"
                  >
                    {errors.confirmPassword}
                  </span>
                )}
              </div>

              <button type="submit">Reset password</button>
            </form>

            <p className="auth-switch">
              <Link href="/login">Back to login</Link>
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
