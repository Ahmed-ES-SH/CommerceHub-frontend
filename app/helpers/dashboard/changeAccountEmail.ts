import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { AccountFailureCode } from "@/app/lib/dashboard/accountTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type ChangeAccountEmailCode = AccountFailureCode | "EMAIL_TAKEN";

export type ChangeAccountEmailResult = ActionResult<{ email: string }, ChangeAccountEmailCode>;

/*
  Changes the sign-in address. The current password goes with it. The new
  address works at once and counts as not confirmed; the API sends the same
  code email as after registering (build notes 17).

  SWAP POINT: replace the body with a PATCH to the Next.js route handler
  that calls Laravel's PATCH /api/me with { email, current_password }. The
  password is never logged or stored here. Demo accounts get
  DEMO_RESTRICTED from the API. Review states: "?mock=email-taken",
  "wrong-password", "too-many", "save-failed", "demo".
*/
export async function changeAccountEmail(
  email: string,
  password: string,
  scenario: string,
): Promise<ChangeAccountEmailResult> {
  try {
    await mockLatency();
    const refused = refusalOf(scenario, password);
    if (refused) return { ok: false, code: refused };
    return { ok: true, data: { email } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}

function refusalOf(scenario: string, password: string): ChangeAccountEmailCode | null {
  if (scenario === "demo") return "DEMO_RESTRICTED";
  if (scenario === "too-many") return "TOO_MANY";
  if (scenario === "wrong-password" || !password) return "WRONG_PASSWORD";
  if (scenario === "email-taken") return "EMAIL_TAKEN";
  if (scenario === "save-failed") return "FAILED";
  return null;
}
