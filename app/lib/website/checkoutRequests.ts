import type * as z from "zod/mini";
import { sendToBff, type BffAnswer, type BffRequest } from "@/app/helpers/global/sendToBff";
import type { Locale } from "@/app/lib/global/locales";
import {
  orderStateAnswerSchema,
  quoteAnswerSchema,
  startedCheckoutAnswerSchema,
} from "@/app/lib/website/checkoutAnswerSchema";
import type { CheckoutQuote, OrderState, StartedCheckout } from "@/app/lib/website/checkoutTypes";
import type { ShippingAddress } from "@/app/lib/website/shippingAddressSchema";

/* Checkout's requests to /bff. None of them throws. */

/* Each is longer than /bff gives Laravel, so /bff's own answer arrives first. */
const TIMEOUT_MS = 15_000;
/* These two wait while Laravel talks to Stripe. */
const PAY_TIMEOUT_MS = 40_000;
const ABANDON_TIMEOUT_MS = 30_000;

export type CheckoutAnswer<T> = { kind: "ok"; data: T } | Exclude<BffAnswer, { kind: "ok" }>;

async function askCheckout<T>(
  request: BffRequest,
  schema: z.ZodMiniType<{ data: T }>,
): Promise<CheckoutAnswer<T>> {
  const answer = await sendToBff({ timeoutMs: TIMEOUT_MS, ...request });
  if (answer.kind !== "ok") return answer;
  const parsed = schema.safeParse(answer.body);
  return parsed.success
    ? { kind: "ok", data: parsed.data.data }
    : { kind: "failed", failure: { kind: "unexpected" } };
}

/** `couponCode` is priced with the bag; the answer says whether it applies. */
export function fetchCheckoutQuote(
  storeSlug: string,
  locale: Locale,
  couponCode: string | null,
): Promise<CheckoutAnswer<CheckoutQuote>> {
  const query = couponCode === null ? "" : `?${new URLSearchParams({ coupon: couponCode })}`;
  const path = `/bff/checkout/${encodeURIComponent(storeSlug)}/quote${query}` as const;
  return askCheckout({ method: "GET", path, locale }, quoteAnswerSchema);
}

/**
 * Makes the order and names its payment page. Sending it again soon, with the
 * same bag, code and total, gives the same unpaid order instead of a second one.
 */
export function startCheckout(
  storeSlug: string,
  shippingAddress: ShippingAddress,
  locale: Locale,
  couponCode: string | null,
): Promise<CheckoutAnswer<StartedCheckout>> {
  const path = `/bff/checkout/${encodeURIComponent(storeSlug)}` as const;
  const body = { shipping_address: shippingAddress, coupon_code: couponCode ?? undefined };
  return askCheckout({ path, body, locale, timeoutMs: PAY_TIMEOUT_MS }, startedCheckoutAnswerSchema);
}

export function fetchOrderState(
  orderNumber: string,
  locale: Locale,
): Promise<CheckoutAnswer<OrderState>> {
  const path = `/bff/orders/${encodeURIComponent(orderNumber)}/status` as const;
  return askCheckout({ method: "GET", path, locale }, orderStateAnswerSchema);
}

export function abandonOrder(
  orderNumber: string,
  locale: Locale,
): Promise<CheckoutAnswer<OrderState>> {
  const path = `/bff/orders/${encodeURIComponent(orderNumber)}/abandon` as const;
  return askCheckout({ path, locale, timeoutMs: ABANDON_TIMEOUT_MS }, orderStateAnswerSchema);
}
