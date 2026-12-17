"use client";

import { useActionState, useState } from "react";
import {
  resetPasswordAction,
  type ResetPasswordActionState,
} from "./actions";

const initialState: ResetPasswordActionState = {
  status: "idle",
  message: "",
  fieldErrors: {},
};

export default function ResetPasswordForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [state, formAction, pending] = useActionState(
    resetPasswordAction,
    initialState,
  );

  return (
    <form className="signup-form" action={formAction}>
      <div className="password-field">
        <label htmlFor="new-password">New password</label>
        <div className="password-wrapper">
          <input
            id="new-password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a new password"
            autoComplete="new-password"
            required
            minLength={8}
            aria-invalid={Boolean(state.fieldErrors.password)}
            aria-describedby={
              state.fieldErrors.password ? "password-error" : undefined
            }
            disabled={pending}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? "Hide new password" : "Show new password"}
            aria-pressed={showPassword}
            disabled={pending}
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
          <span className="auth-field-error" id="password-error" role="alert">
            {state.fieldErrors.password}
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
            placeholder="Confirm your new password"
            autoComplete="new-password"
            required
            aria-invalid={Boolean(state.fieldErrors.confirmPassword)}
            aria-describedby={
              state.fieldErrors.confirmPassword
                ? "confirm-password-error"
                : undefined
            }
            disabled={pending}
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
            disabled={pending}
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
        {state.fieldErrors.confirmPassword && (
          <span
            className="auth-field-error"
            id="confirm-password-error"
            role="alert"
          >
            {state.fieldErrors.confirmPassword}
          </span>
        )}
      </div>

      <button type="submit" disabled={pending} aria-busy={pending}>
        {pending ? "Updating password…" : "Reset password"}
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
    </form>
  );
}
