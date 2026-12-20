import { sendToBff, type BffFailure } from "@/app/helpers/global/sendToBff";
import type { Locale } from "@/app/lib/global/locales";

export type SendEmailCodeAnswer = { ok: true } | { ok: false; failure: BffFailure };

/* Asks for a new six-digit code. It replaces the last one. */
export async function sendEmailCode(locale: Locale): Promise<SendEmailCodeAnswer> {
  const answer = await sendToBff({ path: "/bff/auth/email/code", locale });
  if (answer.kind === "ok") return { ok: true };
  return { ok: false, failure: answer.kind === "failed" ? answer.failure : { kind: "unexpected" } };
}
