import { orderChangeCode, type OrderChangeCode } from "@/app/helpers/dashboard/orderChangeCode";
import type { DeliveryStep } from "@/app/helpers/dashboard/vendorOrderView";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { Locale } from "@/app/lib/global/locales";
import { orderStateAnswerSchema } from "@/app/lib/website/checkoutAnswerSchema";
import type { OrderState } from "@/app/lib/website/checkoutTypes";

/*
  The changes to an order, from the browser. None of them throws. They answer
  with the order's number and statuses only, so the page reads the order again
  afterwards, also after NO_ANSWER.
*/

type OrderChangeResult = Promise<ActionResult<OrderState, OrderChangeCode>>;

type OrderChange = {
  path: `/bff/${string}`;
  locale: Locale;
  body?: { to: DeliveryStep };
  timeoutMs?: number;
};

/* Longer than /bff gives Laravel, so /bff's own answer arrives first. */
const TIMEOUT_MS = 15_000;
/* Abandoning waits while Laravel closes the payment page at Stripe. */
const ABANDON_TIMEOUT_MS = 30_000;

async function sendOrderChange({ path, locale, body, timeoutMs = TIMEOUT_MS }: OrderChange): OrderChangeResult {
  const answer = await sendToBff({ path, body, locale, timeoutMs });
  if (answer.kind !== "ok") return { ok: false, code: orderChangeCode(answer) };
  const saved = orderStateAnswerSchema.safeParse(answer.body);
  // The API said yes, so an answer that can't be read here is still a saved change.
  return saved.success ? { ok: true, data: saved.data.data } : { ok: false, code: "NO_ANSWER" };
}

/** The shopper cancels a paid order that isn't started. */
export function sendMyOrderCancel(orderNumber: string, locale: Locale): OrderChangeResult {
  const path = `/bff/orders/${encodeURIComponent(orderNumber)}/cancel` as const;
  return sendOrderChange({ path, locale });
}

/** The shopper gives up an order that isn't paid. */
export function sendMyOrderAbandon(orderNumber: string, locale: Locale): OrderChangeResult {
  const path = `/bff/orders/${encodeURIComponent(orderNumber)}/abandon` as const;
  return sendOrderChange({ path, locale, timeoutMs: ABANDON_TIMEOUT_MS });
}

export function sendVendorDelivery(orderNumber: string, to: DeliveryStep, locale: Locale): OrderChangeResult {
  const path = `/bff/vendor/orders/${encodeURIComponent(orderNumber)}/fulfillment` as const;
  return sendOrderChange({ path, locale, body: { to } });
}

export function sendVendorOrderCancel(orderNumber: string, locale: Locale): OrderChangeResult {
  const path = `/bff/vendor/orders/${encodeURIComponent(orderNumber)}/cancel` as const;
  return sendOrderChange({ path, locale });
}

export function sendAdminOrderCancel(orderNumber: string, locale: Locale): OrderChangeResult {
  const path = `/bff/admin/orders/${encodeURIComponent(orderNumber)}/cancel` as const;
  return sendOrderChange({ path, locale });
}
