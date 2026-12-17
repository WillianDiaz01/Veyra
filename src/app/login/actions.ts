"use server";

import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";

export type LoginActionState = {
  status: "idle" | "error";
  message: string;
  fieldErrors: {
    email?: string;
    password?: string;
  };
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getString(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function loginAction(
  _previousState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const email = getString(formData, "email").trim();
  const password = getString(formData, "password");
  const fieldErrors: LoginActionState["fieldErrors"] = {};

  if (!email) {
    fieldErrors.email = "Enter your email address.";
  } else if (!emailPattern.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }
  if (!password) fieldErrors.password = "Enter your password.";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      if (error.status === 429) {
        return {
          status: "error",
          message: "Too many login attempts. Please wait a little and try again.",
          fieldErrors: {},
        };
      }

      return {
        status: "error",
        message:
          "Email or password is incorrect. If you recently registered, check your inbox for a verification link.",
        fieldErrors: {},
      };
    }
  } catch {
    return {
      status: "error",
      message: "We could not log you in right now. Please try again.",
      fieldErrors: {},
    };
  }

  redirect("/");
}
