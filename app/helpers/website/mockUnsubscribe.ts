import type { UnsubscribeLinkValues } from "@/app/helpers/website/verifyUnsubscribeLink";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type UnsubscribeError = "FAILED" | "TOO_MANY_TRIES";

export type UnsubscribeResult = ActionResult<{ unsubscribed: true }, UnsubscribeError>;

export type UnsubscribeRequest = UnsubscribeLinkValues & { scenario: string };

/* Long enough to show the button's pending state, short enough not to annoy. */
const MOCK_LATENCY_MS = 600;

/*
  Leaves the store's list. The link's three values arrive here for the real
  request and go nowhere else: nothing logs them and nothing stores them.

  SWAP POINT: replace the body with POST /api/newsletter/unsubscribe (the
  store, the address and the signature), and map its answers to FAILED and
  TOO_MANY_TRIES. An unknown address answers success just the same.
*/
export async function mockUnsubscribe(request: UnsubscribeRequest): Promise<UnsubscribeResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));

  if (request.scenario === "failed") return { ok: false, code: "FAILED" };
  if (request.scenario === "too-many") return { ok: false, code: "TOO_MANY_TRIES" };
  return { ok: true, data: { unsubscribed: true } };
}
