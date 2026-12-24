import { orderChangeCode, type OrderChangeCode } from "@/app/helpers/dashboard/orderChangeCode";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import { alertResolutionAnswerSchema } from "@/app/lib/dashboard/alertResolutionSchema";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { Locale } from "@/app/lib/global/locales";
import type { AlertResolution } from "@/app/lib/global/orderTypes";

export type SendAlertResolutionCode = OrderChangeCode | "NOTE_TOO_LONG";

/* Longer than /bff gives Laravel, so /bff's own answer arrives first. */
const TIMEOUT_MS = 15_000;

/** Marks an alert as resolved, with an optional note. It does not throw. */
export async function sendAlertResolution(
  alertId: string,
  note: string,
  locale: Locale,
): Promise<ActionResult<AlertResolution, SendAlertResolutionCode>> {
  const answer = await sendToBff({
    path: `/bff/admin/alerts/${encodeURIComponent(alertId)}/resolve`,
    body: { note },
    locale,
    timeoutMs: TIMEOUT_MS,
  });
  if (answer.kind !== "ok") {
    const tooLong = answer.kind === "refused" && answer.fields.includes("note");
    return { ok: false, code: tooLong ? "NOTE_TOO_LONG" : orderChangeCode(answer) };
  }
  const saved = alertResolutionAnswerSchema.safeParse(answer.body);
  // The API said yes, so an answer that can't be read here is still a saved resolution.
  return saved.success ? { ok: true, data: saved.data.data } : { ok: false, code: "NO_ANSWER" };
}
