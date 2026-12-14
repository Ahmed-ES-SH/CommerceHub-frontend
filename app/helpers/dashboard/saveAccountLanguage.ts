import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { Locale } from "@/app/lib/global/locales";

export type SaveAccountLanguageResult = ActionResult<{ locale: Locale }, "FAILED">;

/*
  Keeps the language in the account, which the emails use. The page changes
  language either way: the cookie already holds the choice, so a failure
  here only means the account is behind (build notes 17).

  SWAP POINT: replace the body with a PATCH to the Next.js route handler
  that calls Laravel's PATCH /api/me with { locale }. The API plan has no
  field for it yet (users.locale is not in schema v6). Review state:
  "?mock=language-failed".
*/
export async function saveAccountLanguage(
  locale: Locale,
  scenario: string,
): Promise<SaveAccountLanguageResult> {
  try {
    await mockLatency();
    if (scenario === "language-failed") return { ok: false, code: "FAILED" };
    return { ok: true, data: { locale } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}
