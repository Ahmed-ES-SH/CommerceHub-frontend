import { SAMPLE_ADMIN_NAME } from "@/app/lib/dashboard/adminConstants";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { AdminStoreDetails, AdminStoreHistory } from "@/app/lib/dashboard/adminTypes";

export type AdminStoreReasonAction = "reject" | "suspend";
type AdminStoreConfirmAction = "approve" | "reactivate";
export type AdminStoreAction = AdminStoreReasonAction | AdminStoreConfirmAction;

export type AdminStoreDecision =
  | { action: AdminStoreConfirmAction }
  | { action: AdminStoreReasonAction; reason: string };

export type AdminStoreReasonProblem = "REASON_REQUIRED" | "REASON_TOO_LONG";
type ChangeAdminStoreStatusCode =
  | AdminStoreReasonProblem
  | "STORE_CHANGED"
  | "STATUS_CHANGED"
  | "DEMO_READ_ONLY"
  | "FAILED";

type StatusChange = {
  from: AdminStoreDetails["status"];
  to: AdminStoreDetails["status"];
  entry: AdminStoreHistory["action"];
};

const REASON_MAX_LENGTH = 1000;
const STATUS_CHANGES: Record<AdminStoreAction, StatusChange> = {
  approve: { from: "pending", to: "active", entry: "approved" },
  reject: { from: "pending", to: "rejected", entry: "rejected" },
  suspend: { from: "active", to: "suspended", entry: "suspended" },
  reactivate: { from: "suspended", to: "active", entry: "reactivated" },
};

/** What is wrong with a reason, or null. The dialog asks before it sends; the API asks again. */
export function storeReasonProblem(reason: string): AdminStoreReasonProblem | null {
  const length = reason.trim().length;
  if (length === 0) return "REASON_REQUIRED";
  return length > REASON_MAX_LENGTH ? "REASON_TOO_LONG" : null;
}

function refusal(
  store: AdminStoreDetails,
  decision: AdminStoreDecision,
  scenario: string,
): ChangeAdminStoreStatusCode | null {
  if (scenario === "demo") return "DEMO_READ_ONLY";
  const reasonProblem = "reason" in decision ? storeReasonProblem(decision.reason) : null;
  if (reasonProblem) return reasonProblem;
  if (scenario === "save-failed") return "FAILED";
  const { from } = STATUS_CHANGES[decision.action];
  if (scenario === "status-changed" || store.status !== from) return "STATUS_CHANGED";
  // Only a store that waits for review can change under the admin's eyes.
  if (scenario === "store-changed" && from === "pending") return "STORE_CHANGED";
  return null;
}

function changedStore(store: AdminStoreDetails, decision: AdminStoreDecision): AdminStoreDetails {
  const { to, entry } = STATUS_CHANGES[decision.action];
  const at = new Date().toISOString();
  return {
    ...store,
    status: to,
    ever_approved: store.ever_approved || to === "active",
    updated_at: at,
    status_history: [
      {
        id: `${store.id}-${entry}-${at}`,
        action: entry,
        actor: SAMPLE_ADMIN_NAME,
        at,
        reason: "reason" in decision ? decision.reason.trim() : null,
      },
      ...store.status_history,
    ],
  };
}

/*
  SWAP POINT: POST /admin/stores/{id}/approve, /reject, /suspend and
  /reactivate. Reject and suspend send the reason. Approve and reject also
  send the store's `updated_at` as it was read, and the API answers
  STORE_CHANGED when the seller changed the store since.
*/
export async function changeAdminStoreStatus(
  store: AdminStoreDetails,
  decision: AdminStoreDecision,
  scenario: string,
): Promise<ActionResult<AdminStoreDetails, ChangeAdminStoreStatusCode>> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  const code = refusal(store, decision, scenario);
  if (code) return { ok: false, code };
  return { ok: true, data: changedStore(store, decision) };
}
