import "server-only";
import { cookies, headers } from "next/headers";
import { clientIp } from "@/app/helpers/global/clientIp";
import { toPaymentResult } from "@/app/helpers/website/paymentResultMapper";
import { callLaravel } from "@/app/lib/global/laravelApi";
import type { Locale } from "@/app/lib/global/locales";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";
import { ORDER_NUMBER_PATTERN } from "@/app/lib/website/orderNumber";
import { apiPaymentOrderAnswerSchema } from "@/app/lib/website/paymentOrderSchema";
import type { PaymentResult } from "@/app/lib/website/paymentResultTypes";

export type PaymentResultAnswer =
  | { kind: "ok"; result: PaymentResult }
  /** Also for someone else's order, and for an order of another store. */
  | { kind: "notFound" }
  | { kind: "signedOut" }
  /** Laravel gave no usable answer. It says nothing about the order. */
  | { kind: "failed" };

/** GET /orders/{number}: one of the shopper's own orders, as the payment result page shows it. */
export async function getPaymentResult(request: {
  orderNumber: string;
  storeSlug: string;
  locale: Locale;
  /** Stripe sent the shopper back without paying. */
  canceled: boolean;
}): Promise<PaymentResultAnswer> {
  const { orderNumber, storeSlug, locale, canceled } = request;
  if (!ORDER_NUMBER_PATTERN.test(orderNumber)) return { kind: "notFound" };
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return { kind: "signedOut" };

  const answer = await callLaravel(
    {
      method: "GET",
      path: `/api/orders/${orderNumber}`,
      token,
      locale,
      clientIp: clientIp(await headers()),
    },
    apiPaymentOrderAnswerSchema,
  );
  if (answer.kind === "ok") {
    const order = answer.data.data;
    if (order.store.slug !== storeSlug) return { kind: "notFound" };
    return { kind: "ok", result: toPaymentResult(order, { locale, canceled }) };
  }
  if (answer.kind === "refused" && answer.status === 404) return { kind: "notFound" };
  if (answer.kind === "refused" && answer.status === 401) return { kind: "signedOut" };
  return { kind: "failed" };
}
