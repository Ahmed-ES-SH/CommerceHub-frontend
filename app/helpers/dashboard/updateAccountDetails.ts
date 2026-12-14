import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type UpdateAccountDetailsResult = ActionResult<{ name: string }, "FAILED">;

/*
  Changes the name on the account. Orders already placed keep the name they
  were placed with (build notes 17). Works for demo accounts too.

  SWAP POINT: replace the body with a PATCH to the Next.js route handler
  that calls Laravel's PATCH /api/me with { name } (planned, not built yet).
  An exception of the request is a failure, never a busy button.
  Review state: "?mock=save-failed".
*/
export async function updateAccountDetails(
  name: string,
  scenario: string,
): Promise<UpdateAccountDetailsResult> {
  try {
    await mockLatency();
    if (scenario === "save-failed") return { ok: false, code: "FAILED" };
    return { ok: true, data: { name } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}
