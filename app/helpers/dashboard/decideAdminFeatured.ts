import { sendToBff, type BffAnswer } from "@/app/helpers/global/sendToBff";
import { adminFeaturedDecisionAnswerSchema } from "@/app/lib/dashboard/adminFeaturedAnswerSchema";
import type {
  AdminFeaturedDecision,
  AdminFeaturedProblem,
  AdminFeaturedResult,
} from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Longer than /bff gives Laravel, so /bff's own answer arrives first. */
const TIMEOUT_MS = 15_000;

function problemOf(answer: Exclude<BffAnswer, { kind: "ok" }>): AdminFeaturedProblem {
  // Only "asked too often" is known to be turned away before anything happens.
  if (answer.kind === "failed") return answer.failure.kind === "tooMany" ? "FAILED" : "NO_ANSWER";
  if (answer.status === 404) return "GONE";
  if (answer.code === "ILLEGAL_TRANSITION") return "ILLEGAL_TRANSITION";
  return answer.code === "DEMO_READ_ONLY" ? "DEMO_READ_ONLY" : "FAILED";
}

/** The admin's decision about one product, from the browser. It does not throw. */
export async function decideAdminFeatured(
  productId: string,
  decision: AdminFeaturedDecision,
  locale: Locale,
): Promise<AdminFeaturedResult> {
  const path = `/bff/admin/products/${encodeURIComponent(productId)}/featured` as const;
  const answer = await sendToBff({ path, body: { decision }, locale, timeoutMs: TIMEOUT_MS });
  if (answer.kind !== "ok") return { ok: false, code: problemOf(answer) };
  const saved = adminFeaturedDecisionAnswerSchema.safeParse(answer.body);
  // The API said yes, but nothing here says what it saved.
  return saved.success ? { ok: true, data: saved.data.data } : { ok: false, code: "NO_ANSWER" };
}
