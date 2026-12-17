import "server-only";

import { createClient } from "./server";

type RecoveryClaims = {
  amr?: unknown;
};

type ServerSupabaseClient = Awaited<ReturnType<typeof createClient>>;

export function hasRecoveryAuthenticationMethod(
  claims: RecoveryClaims | null | undefined,
) {
  if (!Array.isArray(claims?.amr)) return false;

  return claims.amr.some((method) => {
    return (
      typeof method === "object" &&
      method !== null &&
      "method" in method &&
      method.method === "recovery"
    );
  });
}

export async function getPasswordRecoverySession(
  supabase?: ServerSupabaseClient,
) {
  try {
    const client = supabase ?? (await createClient());
    const {
      data: { user },
      error: userError,
    } = await client.auth.getUser();

    if (userError || !user) return null;

    const { data: claimsData, error: claimsError } =
      await client.auth.getClaims();
    const claims = claimsData?.claims;

    if (claimsError || !hasRecoveryAuthenticationMethod(claims)) return null;

    return { supabase: client, user };
  } catch {
    return null;
  }
}
