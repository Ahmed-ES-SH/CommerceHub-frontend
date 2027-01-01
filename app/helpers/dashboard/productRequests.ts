import {
  VENDOR_WRITE_TIMEOUT_MS,
  vendorWriteProblem,
} from "@/app/helpers/dashboard/vendorWriteProblem";
import { sendToBff, type BffAnswer, type BffRequest } from "@/app/helpers/global/sendToBff";
import type { Locale } from "@/app/lib/global/locales";

/* The product form's requests to /bff, and why one of them did not go through. */

export type SaveProblem =
  /** No usable answer, so the change may or may not have been saved. */
  | { kind: "lost" }
  | { kind: "tooMany" }
  /** The API names the fields it can't take. */
  | { kind: "invalid"; fields: string[] }
  /** The store this page shows is no longer the seller's. */
  | { kind: "stale" }
  | { kind: "notWritable" }
  /** The product, or a part of it, was deleted meanwhile. */
  | { kind: "gone" }
  /** Its options are being changed elsewhere; the same request can go through later. */
  | { kind: "busy" }
  /** The demo seller can't do this. */
  | { kind: "demo" }
  | { kind: "refused" };

type ProductAnswer = { ok: true; body: unknown } | { ok: false; problem: SaveProblem };

/** The body of one change: the API's own field names. */
export type ProductBody = NonNullable<BffRequest["body"]>;

function productProblem(answer: Exclude<BffAnswer, { kind: "ok" }>): SaveProblem {
  if (answer.kind === "failed" && answer.failure.kind === "tooMany") return { kind: "tooMany" };
  if (answer.kind === "refused" && answer.status === 422) {
    return { kind: "invalid", fields: answer.fields };
  }
  if (answer.kind === "refused" && answer.code === "PRODUCT_BUSY") return { kind: "busy" };
  if (answer.kind === "refused" && answer.code === "DEMO_RESTRICTED") return { kind: "demo" };
  switch (vendorWriteProblem(answer)) {
    case "STALE":
      return { kind: "stale" };
    case "GONE":
      return { kind: "gone" };
    case "NOT_WRITABLE":
      return { kind: "notWritable" };
    case "NO_ANSWER":
      return { kind: "lost" };
    case "FAILED":
      return { kind: "refused" };
  }
}

export function productAnswer(answer: BffAnswer): ProductAnswer {
  return answer.kind === "ok"
    ? { ok: true, body: answer.body }
    : { ok: false, problem: productProblem(answer) };
}

type ProductChange = {
  method: "POST" | "PATCH" | "DELETE";
  path: `/bff/vendor/products${string}`;
  body: ProductBody;
  locale: Locale;
};

export async function sendProductChange(change: ProductChange): Promise<ProductAnswer> {
  return productAnswer(await sendToBff({ ...change, timeoutMs: VENDOR_WRITE_TIMEOUT_MS }));
}
