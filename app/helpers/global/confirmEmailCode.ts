import { sendToBff, type BffFailure } from "@/app/helpers/global/sendToBff";
import { showPersonFrom } from "@/app/helpers/global/showPersonFrom";
import type { Locale } from "@/app/lib/global/locales";

export type ConfirmEmailAnswer =
  | { ok: true }
  | { ok: false; code: "WRONG_CODE" | "CODE_EXPIRED" }
  | { ok: false; code: "FAILED"; failure: BffFailure };

/** The API's code, and what the card calls it. A code that is not six digits is a wrong one too. */
const REFUSALS: Record<string, "WRONG_CODE" | "CODE_EXPIRED" | undefined> = {
  CODE_INVALID: "WRONG_CODE",
  VALIDATION_FAILED: "WRONG_CODE",
  CODE_EXPIRED: "CODE_EXPIRED",
};

const UNEXPECTED: ConfirmEmailAnswer = { ok: false, code: "FAILED", failure: { kind: "unexpected" } };

/* Checks the six digits. After a yes the page shows the person with a confirmed address. */
export async function confirmEmailCode(code: string, locale: Locale): Promise<ConfirmEmailAnswer> {
  const answer = await sendToBff({ path: "/bff/auth/email/confirm", body: { code }, locale });
  if (answer.kind === "failed") return { ok: false, code: "FAILED", failure: answer.failure };
  if (answer.kind === "ok") return showPersonFrom(answer.body) ? { ok: true } : UNEXPECTED;
  const refusal = REFUSALS[answer.code];
  return refusal ? { ok: false, code: refusal } : UNEXPECTED;
}
