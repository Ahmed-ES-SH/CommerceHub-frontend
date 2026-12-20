import { sendToBff, type BffFailure } from "@/app/helpers/global/sendToBff";
import type { Locale } from "@/app/lib/global/locales";

export type PasswordResetRequestAnswer =
  | { ok: true }
  /** The API doesn't take this as an email address. */
  | { ok: false; emailRefused: true }
  | { ok: false; emailRefused: false; failure: BffFailure };

/* Asks for a reset link. A yes says the request arrived, never that the address has an account. */
export async function requestPasswordReset(
  email: string,
  locale: Locale,
): Promise<PasswordResetRequestAnswer> {
  const answer = await sendToBff({ path: "/bff/auth/forgot-password", body: { email }, locale });
  if (answer.kind === "ok") return { ok: true };
  if (answer.kind === "failed") return { ok: false, emailRefused: false, failure: answer.failure };
  if (answer.fields.includes("email")) return { ok: false, emailRefused: true };
  return { ok: false, emailRefused: false, failure: { kind: "unexpected" } };
}
