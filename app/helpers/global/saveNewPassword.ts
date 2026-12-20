import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { Locale } from "@/app/lib/global/locales";
import { announceSessionChange, refreshSession } from "@/app/lib/global/sessionStore";

export type SaveNewPasswordAnswer =
  | { ok: true }
  | { ok: false; code: "LINK_EXPIRED" | "TOO_SHORT" | "TOO_MANY_TRIES" | "COULD_NOT_SAVE" };

/*
  Saves the password that the person behind a reset link chose. The API then
  ends every session of that account, so the tabs ask again who is signed in.
*/
export async function saveNewPassword(
  reset: { email: string; token: string; password: string },
  locale: Locale,
): Promise<SaveNewPasswordAnswer> {
  const answer = await sendToBff({ path: "/bff/auth/reset-password", body: reset, locale });
  if (answer.kind === "ok") {
    refreshSession();
    announceSessionChange();
    return { ok: true };
  }
  if (answer.kind === "failed") {
    return { ok: false, code: answer.failure.kind === "tooMany" ? "TOO_MANY_TRIES" : "COULD_NOT_SAVE" };
  }
  // The same for a used, an old and an unknown link: it must not say which.
  if (answer.fields.includes("token") || answer.fields.includes("email")) return { ok: false, code: "LINK_EXPIRED" };
  return { ok: false, code: answer.fields.includes("password") ? "TOO_SHORT" : "COULD_NOT_SAVE" };
}
