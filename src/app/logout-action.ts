"use server";

import { redirect } from "next/navigation";
import { createClient } from "../lib/supabase/server";

export async function logoutAction() {
  let logoutFailed = false;

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut();
    logoutFailed = Boolean(error);
  } catch {
    logoutFailed = true;
  }

  redirect(logoutFailed ? "/?logoutError=1" : "/");
}
