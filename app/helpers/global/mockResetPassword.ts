import type { ActionResult } from "@/app/lib/global/actionResult";

export type ResetPasswordResult = ActionResult<
  { email: string },
  "COULD_NOT_SAVE" | "TOO_MANY_TRIES" | "LINK_EXPIRED"
>;

export type ResetPasswordInput = {
  email: string;
  /** The token from the reset link. It is never logged and never stored. */
  token: string;
  /** The new password. */
  password: string;
  /** The API takes the password twice; the page sends the same value both times. */
  password_confirmation: string;
  /** The development state switch (app/helpers/global/getMockScenario.ts). */
  scenario: string;
};

// Long enough to show the "Saving…" state, short enough not to annoy.
const MOCK_LATENCY_MS = 600;

/*
  Saves a new password for the account the link belongs to. The states are
  opened with "?mock=failed" and "?mock=tooMany"
  (app/helpers/global/getMockScenario.ts).

  SWAP POINT for the BFF (research R3): replace the body with a POST to the
  Next.js reset-password Route Handler, which sends the token, the password
  and its confirmation to Laravel's POST /auth/reset-password and answers with
  the account, or with a code such as RESET_TOKEN_EXPIRED or
  VALIDATION_FAILED. The sample reads neither copy of the password, and
  nothing here logs or stores the token or the password.
*/
export async function mockResetPassword(
  input: ResetPasswordInput,
): Promise<ResetPasswordResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  if (!input.token) return { ok: false, code: "LINK_EXPIRED" };
  if (input.scenario === "expired") return { ok: false, code: "LINK_EXPIRED" };
  if (input.scenario === "failed") return { ok: false, code: "COULD_NOT_SAVE" };
  if (input.scenario === "tooMany") return { ok: false, code: "TOO_MANY_TRIES" };
  return { ok: true, data: { email: input.email } };
}
