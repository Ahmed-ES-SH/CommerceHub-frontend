import { sendAlertResolution, type SendAlertResolutionCode } from "@/app/helpers/dashboard/sendAlertResolution";
import type { AdminOrderOutcome } from "@/app/hooks/dashboard/useAdminOrderQuestion";
import type { ChangeEnd } from "@/app/hooks/dashboard/useChangeThenRefresh";
import type { Locale } from "@/app/lib/global/locales";

/** The keys of the alert texts that say how resolving ended. */
export type ResolveClosedText = "resolvedToast" | "resolvedByOther" | "resolveNoAnswer" | "resolveGone";
export type ResolveProblem = "tooLong" | "failed" | "tooMany";

type ResolveEnd = ChangeEnd<AdminOrderOutcome<ResolveClosedText, ResolveProblem>>;

function failureEnd(code: SendAlertResolutionCode): ResolveEnd {
  const closed = (text: ResolveClosedText): ResolveEnd => ({ outcome: { kind: "closed", text }, refresh: true });
  const error = (text: ResolveProblem): ResolveEnd => ({ outcome: { kind: "error", text }, refresh: false });

  switch (code) {
    // An alert is resolved once, so somebody else was first.
    case "ILLEGAL_TRANSITION":
      return closed("resolvedByOther");
    case "NO_ANSWER":
      return closed("resolveNoAnswer");
    case "GONE":
      return closed("resolveGone");
    case "DEMO_READ_ONLY":
      return { outcome: { kind: "demo" }, refresh: false };
    case "NOTE_TOO_LONG":
      return error("tooLong");
    case "TOO_MANY":
      return error("tooMany");
    // Nothing was saved. The last three are refusals about orders only.
    case "FAILED":
    case "SIGNED_OUT":
    case "ORDER_NOT_CANCELLABLE":
    case "ORDER_ALREADY_PAID":
    case "STORE_NOT_WRITABLE":
      return error("failed");
  }
}

/** Marks an alert as resolved, from the order page or the Alerts page. It does not throw. */
export async function resolveOrderAlert(alertId: string, note: string, locale: Locale): Promise<ResolveEnd> {
  const answer = await sendAlertResolution(alertId, note, locale);
  if (answer.ok) return { outcome: { kind: "closed", text: "resolvedToast" }, refresh: true };
  return failureEnd(answer.code);
}
