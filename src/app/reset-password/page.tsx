import Link from "next/link";
import { getPasswordRecoverySession } from "../../lib/supabase/recovery";
import ResetPasswordForm from "./reset-password-form";

export const instant = false;

export default async function ResetPasswordPage() {
  const recovery = await getPasswordRecoverySession();

  return (
    <main className="auth-page">
      <section className="auth-container" aria-labelledby="reset-heading">
        <Link href="/" className="auth-brand">
          VEYRA <span>BY CHBW</span>
        </Link>

        {recovery ? (
          <>
            <div className="auth-heading">
              <h1 id="reset-heading">Create a new password.</h1>
              <span>Choose a strong password to secure your creative space.</span>
            </div>
            <ResetPasswordForm />
            <p className="auth-switch">
              <Link href="/login">Back to login</Link>
            </p>
          </>
        ) : (
          <div className="recovery-invalid" role="alert" aria-live="assertive">
            <div className="auth-heading">
              <h1 id="reset-heading">This reset link is invalid or expired.</h1>
              <span>
                Request a new password reset link to continue. For your security,
                an ordinary signed-in session cannot be used to reset a password here.
              </span>
            </div>
            <Link href="/forgot-password" className="recovery-login-link">
              Request a new reset link
            </Link>
            <p className="auth-switch">
              <Link href="/login">Back to login</Link>
            </p>
          </div>
        )}

        <Link href="/" className="auth-back">
          ← Back to Veyra
        </Link>
      </section>
    </main>
  );
}
