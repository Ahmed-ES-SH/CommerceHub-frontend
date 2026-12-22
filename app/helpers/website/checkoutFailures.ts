import * as z from "zod/mini";
import type { CheckoutAnswer } from "@/app/lib/website/checkoutRequests";
import { ORDER_NUMBER_PATTERN } from "@/app/lib/website/orderNumber";
import {
  SHIPPING_ADDRESS_FIELDS,
  type ShippingAddressField,
} from "@/app/lib/website/shippingAddressSchema";

/* Why checkout got no total or no payment page, as the page tells it apart. */

type FailedAnswer = Exclude<CheckoutAnswer<unknown>, { kind: "ok" }>;

/** There is no bag to pay for: it is empty, or its store is closed. */
type BagRefusal = { kind: "empty" } | { kind: "closed" };

type TooMany = { kind: "tooMany"; seconds: number };

export type QuoteFailure = BagRefusal | TooMany | { kind: "failed" };

export type PaymentFailure =
  | BagRefusal
  | TooMany
  /** Someone else took the stock. Empty when Laravel didn't name the items. */
  | { kind: "stock"; variantIds: string[] }
  /** An earlier order of this store was paid. Null when its number can't be real. */
  | { kind: "alreadyPaid"; orderNumber: string | null }
  | { kind: "address"; fields: ShippingAddressField[]; hasUnknownField: boolean }
  /** The payment page couldn't be opened, whatever the reason. */
  | { kind: "payment" };

const ADDRESS_PREFIX = "shipping_address.";

const stockDetailsSchema = z.object({ variant_ids: z.array(z.number()) });
const paidDetailsSchema = z.object({ order_number: z.string().check(z.regex(ORDER_NUMBER_PATTERN)) });

function bagRefusal(code: string): BagRefusal | null {
  if (code === "CART_EMPTY") return { kind: "empty" };
  if (code === "STORE_UNAVAILABLE" || code === "NOT_FOUND") return { kind: "closed" };
  return null;
}

function stockFailure(details: unknown): PaymentFailure {
  const parsed = stockDetailsSchema.safeParse(details);
  return { kind: "stock", variantIds: parsed.success ? parsed.data.variant_ids.map(String) : [] };
}

function alreadyPaidFailure(details: unknown): PaymentFailure {
  const parsed = paidDetailsSchema.safeParse(details);
  return { kind: "alreadyPaid", orderNumber: parsed.success ? parsed.data.order_number : null };
}

function addressFailure(refused: string[]): PaymentFailure {
  const fields = SHIPPING_ADDRESS_FIELDS.filter((field) => refused.includes(`${ADDRESS_PREFIX}${field}`));
  return {
    kind: "address",
    fields,
    hasUnknownField: fields.length === 0 || fields.length < refused.length,
  };
}

export function quoteFailureOf(answer: FailedAnswer): QuoteFailure {
  if (answer.kind === "refused") return bagRefusal(answer.code) ?? { kind: "failed" };
  return answer.failure.kind === "tooMany" ? answer.failure : { kind: "failed" };
}

export function paymentFailureOf(answer: FailedAnswer): PaymentFailure {
  if (answer.kind === "failed") {
    return answer.failure.kind === "tooMany" ? answer.failure : { kind: "payment" };
  }
  switch (answer.code) {
    case "INSUFFICIENT_STOCK":
      return stockFailure(answer.details);
    case "ORDER_ALREADY_PAID":
      return alreadyPaidFailure(answer.details);
    case "VALIDATION_FAILED":
      return addressFailure(answer.fields);
    default:
      return bagRefusal(answer.code) ?? { kind: "payment" };
  }
}
