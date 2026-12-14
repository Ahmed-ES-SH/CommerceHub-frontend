import { adminAlertNoteTooLong } from "@/app/helpers/dashboard/adminAlertNote";
import { SAMPLE_ADMIN_NAME } from "@/app/lib/dashboard/adminConstants";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";

export type ResolveAdminAlertCode = "ALREADY_RESOLVED" | "NOTE_TOO_LONG" | "DEMO_READ_ONLY" | "FAILED";

/* SWAP POINT: POST /admin/alerts/{id}/resolve; the API records the acting admin. */
export async function resolveAdminAlert(
  alert: AdminAlert,
  note: string,
  scenario: string,
): Promise<ActionResult<AdminAlert, ResolveAdminAlertCode>> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (scenario === "demo") return { ok: false, code: "DEMO_READ_ONLY" };
  if (alert.state === "resolved") return { ok: false, code: "ALREADY_RESOLVED" };
  if (adminAlertNoteTooLong(note)) return { ok: false, code: "NOTE_TOO_LONG" };
  if (scenario === "resolve-failed") return { ok: false, code: "FAILED" };
  return {
    ok: true,
    data: {
      ...alert,
      state: "resolved",
      resolution_note: note.trim() || null,
      resolved_by: SAMPLE_ADMIN_NAME,
      resolved_at: new Date().toISOString(),
    },
  };
}
