import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { AccountFailureCode } from "@/app/lib/dashboard/accountTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type ChangeAccountPasswordCode = AccountFailureCode | "SAME_PASSWORD";

export type ChangeAccountPasswordResult = ActionResult<null, ChangeAccountPasswordCode>;

export type ChangeAccountPasswordInput = {
  currentPassword: string;
  newPassword: string;
  scenario: string;
};

/*
  Changes the password. This device stays signed in; the API signs the
  others out (build notes 17).

  SWAP POINT: replace the body with a PATCH to the Next.js route handler
  that calls Laravel's PATCH /api/me/password with the current and the new
  password. Neither is logged or stored here. Demo accounts get
  DEMO_RESTRICTED from the API. Review states: "?mock=wrong-password",
  "too-many", "save-failed", "demo".
*/
export async function changeAccountPassword(
  input: ChangeAccountPasswordInput,
): Promise<ChangeAccountPasswordResult> {
  try {
    await mockLatency();
    const refused = refusalOf(input);
    if (refused) return { ok: false, code: refused };
    return { ok: true, data: null };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}

function refusalOf(input: ChangeAccountPasswordInput): ChangeAccountPasswordCode | null {
  if (input.scenario === "demo") return "DEMO_RESTRICTED";
  if (input.scenario === "too-many") return "TOO_MANY";
  if (input.scenario === "wrong-password") return "WRONG_PASSWORD";
  if (input.scenario === "save-failed") return "FAILED";
  if (input.newPassword === input.currentPassword) return "SAME_PASSWORD";
  return null;
}
