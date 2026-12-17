"use server";

import { redirect } from "next/navigation";
import { getPasswordRecoverySession } from "../../lib/supabase/recovery";

export type ResetPasswordActionState = {
  status: "idle" | "error";
  message: string;
  fieldErrors: {
    password?: string;
    confirmPassword?: string;
  };
};

function getString(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function resetPasswordAction(
  _previousState: ResetPasswordActionState,
  formData: FormData,
): Promise<ResetPasswordActionState> {
  const password = getString(formData, "password");
  const confirmPassword = getString(formData, "confirmPassword");
  const fieldErrors: ResetPasswordActionState["fieldErrors"] = {};

  if (!password) {
    fieldErrors.password = "Enter a new password.";
  } else if (password.length < 8) {
    fieldErrors.password = "Your password must be at least 8 characters.";
  }

  if (!confirmPassword) {
    fieldErrors.confirmPassword = "Confirm your new password.";
  } else if (password !== confirmPassword) {
    fieldErrors.confirmPassword = "The passwords don’t match.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const recovery = await getPasswordRecoverySession();
  if (!recovery) {
    return {
      status: "error",
      message: "Your reset link is invalid, expired, or has already been used. Request a new one to continue.",
      fieldErrors: {},
    };
  }

  try {
    const { error } = await recovery.supabase.auth.updateUser({ password });

    if (error) {
      if (error.status === 401 || error.code === "session_not_found") {
        return {
          status: "error",
          message: "Your reset session has expired. Request a new password reset link.",
          fieldErrors: {},
        };
      }

      if (error.code === "weak_password") {
        return {
          status: "error",
          message: "Choose a stronger password and try again.",
          fieldErrors: {},
        };
      }

      return {
        status: "error",
        message: "We couldn’t update your password. Please try again or request a new reset link.",
        fieldErrors: {},
      };
    }
  } catch {
    return {
      status: "error",
      message: "We couldn’t update your password. Please try again or request a new reset link.",
      fieldErrors: {},
    };
  }

  try {
    await recovery.supabase.auth.signOut({ scope: "local" });
  } catch {
    // The password update succeeded; keep the user on the login path.
  }

  redirect("/login?passwordUpdated=1");
}
