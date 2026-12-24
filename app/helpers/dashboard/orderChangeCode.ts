import type { BffAnswer } from "@/app/helpers/global/sendToBff";

/*
  Why a change to an order or its alert did not go through, as the pages tell
  it apart.
*/

/** The codes of the API that a page has something of its own to say about. */
const API_CODES = [
  /** The order can't be cancelled any more. */
  "ORDER_NOT_CANCELLABLE",
  /** The delivery step isn't possible any more, or the alert is already resolved. */
  "ILLEGAL_TRANSITION",
  /** The payment arrived before the unpaid order could be cancelled. */
  "ORDER_ALREADY_PAID",
  /** The seller's store is suspended. */
  "STORE_NOT_WRITABLE",
  "DEMO_READ_ONLY",
] as const;

export type OrderChangeCode =
  | (typeof API_CODES)[number]
  /** There is no such order or alert for this person. */
  | "GONE"
  | "SIGNED_OUT"
  /** Asked too often. It was turned away before anything happened, so nothing was saved. */
  | "TOO_MANY"
  /** It was turned away, so nothing was saved. */
  | "FAILED"
  /** No usable answer, so the change may or may not have been saved. */
  | "NO_ANSWER";

export function orderChangeCode(answer: Exclude<BffAnswer, { kind: "ok" }>): OrderChangeCode {
  // Only "asked too often" is turned away before anything happens.
  if (answer.kind === "failed") return answer.failure.kind === "tooMany" ? "TOO_MANY" : "NO_ANSWER";
  if (answer.status === 401) return "SIGNED_OUT";
  if (answer.status === 404) return "GONE";
  return API_CODES.find((code) => code === answer.code) ?? "FAILED";
}
