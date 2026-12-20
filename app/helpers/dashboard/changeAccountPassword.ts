import { patchAccount } from "@/app/helpers/dashboard/patchAccount";
import type { AccountFailureCode, AccountTooManyTries } from "@/app/lib/dashboard/accountTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { Locale } from "@/app/lib/global/locales";
import type { Me } from "@/app/lib/global/me";

export type ChangeAccountPasswordResult =
  | ActionResult<Me, AccountFailureCode | "SAME_PASSWORD">
  | AccountTooManyTries;

/* Changes the password. This device stays signed in; the API signs the others out (build notes 17). */
export async function changeAccountPassword(
  passwords: { password: string; current_password: string },
  locale: Locale,
): Promise<ChangeAccountPasswordResult> {
  const answer = await patchAccount(passwords, locale);
  // The form has checked the length, so what is left is that it is the current one.
  if (!answer.ok && answer.code === "FAILED" && answer.fields.includes("password")) {
    return { ok: false, code: "SAME_PASSWORD" };
  }
  return answer;
}
