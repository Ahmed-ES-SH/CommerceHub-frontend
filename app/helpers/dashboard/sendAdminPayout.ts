import { sendToBff, type BffAnswer } from "@/app/helpers/global/sendToBff";
import {
  insufficientBalanceDetailsSchema,
  payoutsChangedDetailsSchema,
  sentPayoutAnswerSchema,
  type NewestPayout,
  type PayoutStoreMoney,
} from "@/app/lib/dashboard/sentPayoutSchemas";
import type { Locale } from "@/app/lib/global/locales";

export type AdminPayoutRequest = {
  storeId: string;
  amount_cents: number;
  /** The store's paid-out total the admin saw: if it moved, nothing is saved. */
  paid_out_cents_seen: number;
  reference: string | null;
  note: string | null;
};

export type SendAdminPayoutProblem =
  | "DEMO_READ_ONLY"
  | "SIGNED_OUT"
  | "STORE_GONE"
  /** Asked too often. It was turned away before anything happened, so nothing was saved. */
  | "TOO_MANY"
  /** No usable answer, so the payout may or may not have been saved. */
  | "NO_ANSWER"
  /** It was turned away, so nothing was saved. */
  | "FAILED";

export type SendAdminPayoutResult =
  | { ok: true; data: { id: string } }
  /** Nothing was saved: the amount is above what is available now. */
  | { ok: false; code: "INSUFFICIENT_BALANCE"; money: PayoutStoreMoney }
  /** Nothing was saved: a payout was recorded since the admin saw the total. */
  | { ok: false; code: "PAYOUTS_CHANGED"; money: PayoutStoreMoney; newest_payout: NewestPayout }
  | { ok: false; code: SendAdminPayoutProblem };

/* Longer than /bff gives Laravel, so /bff's own answer arrives first. */
const TIMEOUT_MS = 15_000;

type Refusal = Extract<BffAnswer, { kind: "refused" }>;

/* A refusal whose numbers can't be read reads as NO_ANSWER: "check what was paid" can't lead to paying twice. */
function insufficientBalance(details: unknown): SendAdminPayoutResult {
  const parsed = insufficientBalanceDetailsSchema.safeParse(details);
  if (!parsed.success) return { ok: false, code: "NO_ANSWER" };
  return { ok: false, code: "INSUFFICIENT_BALANCE", money: parsed.data };
}

function payoutsChanged(details: unknown): SendAdminPayoutResult {
  const parsed = payoutsChangedDetailsSchema.safeParse(details);
  if (!parsed.success) return { ok: false, code: "NO_ANSWER" };
  const { newest_payout, ...money } = parsed.data;
  return { ok: false, code: "PAYOUTS_CHANGED", money, newest_payout };
}

function refused({ status, code, details }: Refusal): SendAdminPayoutResult {
  if (status >= 500) return { ok: false, code: "NO_ANSWER" };
  if (status === 401) return { ok: false, code: "SIGNED_OUT" };
  if (status === 404) return { ok: false, code: "STORE_GONE" };
  switch (code) {
    case "INSUFFICIENT_BALANCE":
      return insufficientBalance(details);
    case "PAYOUTS_CHANGED":
      return payoutsChanged(details);
    case "DEMO_READ_ONLY":
      return { ok: false, code };
    default:
      return { ok: false, code: "FAILED" };
  }
}

/** Records money paid to a store. It does not throw. */
export async function sendAdminPayout(
  { storeId, amount_cents, paid_out_cents_seen, reference, note }: AdminPayoutRequest,
  locale: Locale,
): Promise<SendAdminPayoutResult> {
  const answer = await sendToBff({
    path: `/bff/admin/stores/${encodeURIComponent(storeId)}/payouts`,
    body: { amount_cents, paid_out_cents_seen, reference: reference ?? undefined, note: note ?? undefined },
    locale,
    timeoutMs: TIMEOUT_MS,
  });
  if (answer.kind === "refused") return refused(answer);
  if (answer.kind === "failed") {
    // Only "asked too often" is turned away before anything happens.
    return { ok: false, code: answer.failure.kind === "tooMany" ? "TOO_MANY" : "NO_ANSWER" };
  }
  const saved = sentPayoutAnswerSchema.safeParse(answer.body);
  // The API said yes, so it is likely saved: without a readable id the admin is told to check.
  return saved.success ? { ok: true, data: saved.data.data } : { ok: false, code: "NO_ANSWER" };
}
