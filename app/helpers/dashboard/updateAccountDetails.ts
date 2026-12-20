import { patchAccount, type AccountChanges } from "@/app/helpers/dashboard/patchAccount";
import type { AccountFailureCode, AccountTooManyTries } from "@/app/lib/dashboard/accountTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { Locale } from "@/app/lib/global/locales";
import type { Me } from "@/app/lib/global/me";

export type UpdateAccountDetailsResult =
  | ActionResult<Me, AccountFailureCode | "EMAIL_TAKEN">
  | AccountTooManyTries;

/*
  Saves the name, the email, or both in one request. Orders already placed
  keep the name they were placed with. A new address works for signing in at
  once and counts as not confirmed; the API sends a code to it (build notes 17).
*/
export async function updateAccountDetails(
  changes: Pick<AccountChanges, "name" | "email" | "current_password">,
  locale: Locale,
): Promise<UpdateAccountDetailsResult> {
  const answer = await patchAccount(changes, locale);
  // The API doesn't say why. Mostly someone uses the address; a mistyped one that
  // passed the form's check ends here too, so the text covers both.
  if (!answer.ok && answer.code === "FAILED" && answer.fields.includes("email")) {
    return { ok: false, code: "EMAIL_TAKEN" };
  }
  return answer;
}
