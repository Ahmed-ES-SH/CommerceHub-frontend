import type { ActionResult } from "@/app/lib/global/actionResult";
import { writeSession } from "@/app/lib/global/mockSession";

/** The two kinds of account a visitor can open (data model, Account). */
export type AccountType = "shopper" | "vendor";

export type RegisterInput = {
  name: string;
  email: string;
  /** The new password. It is never logged and never stored. */
  password: string;
  accountType: AccountType;
  /** The development state switch (app/helpers/global/getMockScenario.ts). */
  scenario: string;
};

export type RegisterResult = ActionResult<
  { email: string },
  "EMAIL_TAKEN" | "COULD_NOT_CREATE" | "TOO_MANY_TRIES"
>;

// Long enough to show the form's pending state, short enough not to annoy.
const MOCK_LATENCY_MS = 600;

/*
  Creates an account and signs it in. The states are opened with
  "?mock=emailTaken", "?mock=failed" and "?mock=tooMany"
  (app/helpers/global/getMockScenario.ts).

  SWAP POINT for the BFF (research R3): replace the body with a POST to the
  Next.js register Route Handler, which sends the name, the email, the
  password and the account type to Laravel's POST /auth/register and answers
  with the new user (MeResource), or with a code such as EMAIL_ALREADY_USED,
  VALIDATION_FAILED or TOO_MANY_ATTEMPTS. The password is never logged and
  never stored here.
*/
export async function mockRegister(input: RegisterInput): Promise<RegisterResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  if (input.scenario === "emailTaken") return { ok: false, code: "EMAIL_TAKEN" };
  if (input.scenario === "failed") return { ok: false, code: "COULD_NOT_CREATE" };
  if (input.scenario === "tooMany") return { ok: false, code: "TOO_MANY_TRIES" };

  // The new account owns no store yet: a vendor opens one on the next page.
  writeSession({
    name: input.name,
    email: input.email,
    is_platform_admin: false,
    is_demo: false,
    store: null,
  });
  return { ok: true, data: { email: input.email } };
}
