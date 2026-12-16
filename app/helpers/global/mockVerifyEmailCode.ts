import type { ActionResult } from "@/app/lib/global/actionResult";

export type VerifyEmailCodeResult = ActionResult<{ verified: true }, "WRONG_CODE" | "CODE_EXPIRED">;

export type VerifyEmailCodeInput = {
  /** The six digits from the email. It is never logged and never stored. */
  code: string;
  /** The development state switch (app/helpers/global/getMockScenario.ts). */
  scenario: string;
};

// Long enough to show the "Checking…" state, short enough not to annoy.
const MOCK_LATENCY_MS = 600;

/*
  Checks the six-digit code from the email. The states are opened with
  "?mock=wrong-code" and "?mock=expired-code"
  (app/helpers/global/getMockScenario.ts). The sample accepts any other six
  digits, so it reads only the switch and never the code.

  SWAP POINT for the BFF (research R3): replace the body with a POST to the
  Next.js verify-email Route Handler, which sends the code to Laravel's
  POST /auth/verify-email and answers with the confirmed account, or with a
  code such as CODE_INVALID, CODE_EXPIRED or TOO_MANY_ATTEMPTS. The code is
  never logged and never stored here.
*/
export async function mockVerifyEmailCode({ scenario }: VerifyEmailCodeInput): Promise<VerifyEmailCodeResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  if (scenario === "expired-code") return { ok: false, code: "CODE_EXPIRED" };
  if (scenario === "wrong-code") return { ok: false, code: "WRONG_CODE" };
  return { ok: true, data: { verified: true } };
}
