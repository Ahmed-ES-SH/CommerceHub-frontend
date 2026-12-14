import type { ActionResult } from "@/app/lib/global/actionResult";

export type ResetLinkCheckResult = ActionResult<
  { email: string },
  "LINK_EXPIRED" | "LINK_BROKEN"
>;

export type ResetLinkCheckInput = {
  /** The token from the reset link. It is never logged and never stored. */
  token: string;
  /** The address the link was sent to. */
  email: string;
  /** The development state switch (app/helpers/global/getMockScenario.ts). */
  scenario: string;
};

// Long enough to show the "Checking your link…" state, short enough not to annoy.
const MOCK_LATENCY_MS = 600;

/*
  Checks whether a reset link still works. The state is opened with
  "?mock=expired" (app/helpers/global/getMockScenario.ts).

  A link that arrives without an address or without a token names no account,
  so it is broken. The check never names an account of its own: only the
  address the link was sent to can say whose account it opens.

  SWAP POINT for the BFF (research R3): replace the body with a call to the
  Next.js reset-password Route Handler, which reads the token and answers with
  the account the token belongs to, or with a code such as RESET_TOKEN_EXPIRED
  or RESET_TOKEN_INVALID. The token is never logged and never stored here.
*/
export async function mockCheckResetLink({
  token,
  email,
  scenario,
}: ResetLinkCheckInput): Promise<ResetLinkCheckResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  if (!token || !email) return { ok: false, code: "LINK_BROKEN" };
  if (scenario === "expired") return { ok: false, code: "LINK_EXPIRED" };
  return { ok: true, data: { email } };
}
