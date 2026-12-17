"use server";

import { headers } from "next/headers";
import { createClient } from "../../lib/supabase/server";

export type SignupActionState = {
  status: "idle" | "error" | "neutral";
  message: string;
  fieldErrors: {
    fullName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  };
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getString(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function getRegistrationPendingState(): SignupActionState {
  return {
    status: "neutral",
    message:
      "If this email can be used to register, follow any instructions sent. If you already have access, log in or reset your password.",
    fieldErrors: {},
  };
}

export async function signupAction(
  _previousState: SignupActionState,
  formData: FormData,
): Promise<SignupActionState> {
  const fullName = getString(formData, "fullName").trim();
  const email = getString(formData, "email").trim();
  const password = getString(formData, "password");
  const confirmPassword = getString(formData, "confirmPassword");
  const fieldErrors: SignupActionState["fieldErrors"] = {};

  if (!fullName) fieldErrors.fullName = "Enter your full name.";
  if (!email) {
    fieldErrors.email = "Enter your email address.";
  } else if (!emailPattern.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }
  if (!password) {
    fieldErrors.password = "Create a password.";
  } else if (password.length < 8) {
    fieldErrors.password = "Your password must be at least 8 characters.";
  }
  if (!confirmPassword) {
    fieldErrors.confirmPassword = "Confirm your password.";
  } else if (password !== confirmPassword) {
    fieldErrors.confirmPassword = "Your passwords do not match.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const originHeader = (await headers()).get("origin");
  let emailRedirectTo: string;

  try {
    if (!originHeader) throw new Error("Missing request origin");
    const origin = new URL(originHeader);
    if (origin.protocol !== "http:" && origin.protocol !== "https:") {
      throw new Error("Unsupported request origin");
    }
    emailRedirectTo = new URL("/auth/callback", origin.origin).toString();
  } catch {
    return {
      status: "error",
      message: "We could not start account registration. Please try again.",
      fieldErrors: {},
    };
  }

  let result;
  try {
    const supabase = await createClient();
    result = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo,
      },
    });
  } catch {
    return {
      status: "error",
      message: "We could not create your account right now. Please try again.",
      fieldErrors: {},
    };
  }

  if (result.error) {
    const errorText = result.error.message.toLowerCase();
    if (
      errorText.includes("already registered") ||
      errorText.includes("already exists")
    ) {
      return getRegistrationPendingState();
    }

    if (result.error.status === 429) {
      return {
        status: "error",
        message: "Too many attempts. Please wait a little and try again.",
        fieldErrors: {},
      };
    }

    return {
      status: "error",
      message: "We could not create your account right now. Please try again.",
      fieldErrors: {},
    };
  }

  // Return the same response for a new address and an existing address so the
  // signup response does not disclose whether the email is registered.
  return getRegistrationPendingState();
}
