import { patchAccount } from "@/app/helpers/dashboard/patchAccount";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { Locale } from "@/app/lib/global/locales";

export type SaveAccountLanguageResult = ActionResult<{ locale: Locale }, "DEMO_READ_ONLY" | "FAILED">;

/*
  Keeps the language in the account, which the emails use. The page changes
  language either way: the cookie already holds the choice, so a failure
  here only means the account is behind (build notes 17).
*/
export async function saveAccountLanguage(locale: Locale): Promise<SaveAccountLanguageResult> {
  const answer = await patchAccount({ locale }, locale);
  if (answer.ok) return { ok: true, data: { locale } };
  return { ok: false, code: answer.code === "DEMO_READ_ONLY" ? "DEMO_READ_ONLY" : "FAILED" };
}
