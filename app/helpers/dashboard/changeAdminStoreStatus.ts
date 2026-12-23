import { sendToBff, type BffAnswer } from "@/app/helpers/global/sendToBff";
import { adminStoreAnswerSchema } from "@/app/lib/dashboard/adminStoreAnswerSchema";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { Locale } from "@/app/lib/global/locales";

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
  | "STORE_GONE"
  | "DEMO_READ_ONLY"
  /** No usable answer, so the decision may or may not have been saved. */
  | "NO_ANSWER"
  /** It was turned away, so nothing was saved. */
  | "FAILED";

const REASON_MAX_LENGTH = 1000;
/* Longer than /bff gives Laravel, so /bff's own answer arrives first. */
const TIMEOUT_MS = 15_000;

/** What is wrong with a reason, or null. The dialog asks before it sends; the API asks again. */
export function storeReasonProblem(reason: string): AdminStoreReasonProblem | null {
  // Counted by characters, as the API counts them.
  const length = Array.from(reason.trim()).length;
  if (length === 0) return "REASON_REQUIRED";
  return length > REASON_MAX_LENGTH ? "REASON_TOO_LONG" : null;
}

/** Approve and reject say which version of the store was read, so nobody decides on a text they didn't see. */
function decisionBody(store: AdminStoreDetails, decision: AdminStoreDecision) {
  switch (decision.action) {
    case "approve":
      return { updated_at: store.updated_at };
    case "reject":
      return { reason: decision.reason, updated_at: store.updated_at };
    case "suspend":
      return { reason: decision.reason };
    case "reactivate":
      return undefined;
  }
}

function refusalCode(answer: Exclude<BffAnswer, { kind: "ok" }>): ChangeAdminStoreStatusCode {
  // Only "asked too often" is turned away before anything happens. The site out of reach, or
  // no usable answer behind it (503), can also follow a save.
  if (answer.kind === "failed") return answer.failure.kind === "tooMany" ? "FAILED" : "NO_ANSWER";
  // The seller deleted the store since the page was drawn.
  if (answer.status === 404) return "STORE_GONE";
  // The length is checked before sending, so a reason the API refuses is one it read as empty.
  if (answer.fields.includes("reason")) return "REASON_REQUIRED";
  switch (answer.code) {
    case "ILLEGAL_TRANSITION":
      return "STATUS_CHANGED";
    case "STORE_CHANGED":
    case "DEMO_READ_ONLY":
      return answer.code;
    default:
      return "FAILED";
  }
}

/** Sends one decision about a store and answers with the store as it now is. It does not throw. */
export async function changeAdminStoreStatus(
  store: AdminStoreDetails,
  decision: AdminStoreDecision,
  locale: Locale,
): Promise<ActionResult<AdminStoreDetails, ChangeAdminStoreStatusCode>> {
  const answer = await sendToBff({
    path: `/bff/admin/stores/${store.id}/${decision.action}`,
    body: decisionBody(store, decision),
    locale,
    timeoutMs: TIMEOUT_MS,
  });
  if (answer.kind !== "ok") return { ok: false, code: refusalCode(answer) };
  const saved = adminStoreAnswerSchema.safeParse(answer.body);
  // The API said yes, so a store that can't be read here is still a saved decision.
  return saved.success ? { ok: true, data: saved.data.data } : { ok: false, code: "NO_ANSWER" };
}
