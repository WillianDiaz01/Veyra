import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "../../../lib/supabase/server";
import {
  getPasswordRecoverySession,
} from "../../../lib/supabase/recovery";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const next = request.nextUrl.searchParams.get("next");
  const destination = next === "/reset-password" ? next : "/";
  const loginUrl = new URL(
    destination === "/reset-password"
      ? "/login?authError=recovery"
      : "/login?authError=callback",
    request.url,
  );

  if (!code) {
    return NextResponse.redirect(loginUrl);
  }

  let recoverySubscription: { unsubscribe: () => void } | undefined;

  try {
    const supabase = await createClient();
    let passwordRecoveryEventReceived = false;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        passwordRecoveryEventReceived = true;
      }
    });
    recoverySubscription = subscription;

    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      return NextResponse.redirect(loginUrl);
    }

    const redirectType = (
      data as typeof data & { redirectType?: string | null }
    ).redirectType;
    const recovery =
      redirectType === "recovery" &&
      passwordRecoveryEventReceived &&
      (await getPasswordRecoverySession(supabase));

    if (destination === "/reset-password" && recovery) {
      return NextResponse.redirect(new URL("/reset-password", request.url));
    }

    return NextResponse.redirect(new URL("/", request.url));
  } catch {
    // Keep provider errors, codes, and tokens out of the browser response.
  } finally {
    recoverySubscription?.unsubscribe();
  }

  return NextResponse.redirect(loginUrl);
}
