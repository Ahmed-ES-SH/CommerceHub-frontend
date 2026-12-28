import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { Locale } from "@/app/lib/global/locales";
import { forgetCouponsExcept } from "@/app/lib/global/keptCoupons";
import { announceSessionChange } from "@/app/lib/global/sessionStore";

/*
  Signing out (build notes 16). The /bff handler ends the session in the API
  and clears the cookie, also while the API is down. It fails only when the
  site itself can't be reached or refuses the request: the person is then
  still signed in.
*/
export async function signOut(locale: Locale): Promise<{ ok: boolean }> {
  const answer = await sendToBff({ path: "/bff/auth/logout", locale });
  if (answer.kind !== "ok") return { ok: false };
  forgetCouponsExcept(null);
  announceSessionChange();
  return { ok: true };
}
