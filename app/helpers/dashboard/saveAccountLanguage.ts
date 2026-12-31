import { patchAccount } from "@/app/helpers/dashboard/patchAccount";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { Locale } from "@/app/lib/global/locales";

export type SaveAccountLanguageResult = ActionResult<{ locale: Locale }, "FAILED">;

/*
  Keeps the language in the account, which the emails use. The page changes
  language either way: the cookie already holds the choice, so a failure
  here only means the account is behind (build notes 17).
*/
export async function saveAccountLanguage(locale: Locale): Promise<SaveAccountLanguageResult> {
  const answer = await patchAccount({ locale }, locale);
  return answer.ok ? { ok: true, data: { locale } } : { ok: false, code: "FAILED" };
}
