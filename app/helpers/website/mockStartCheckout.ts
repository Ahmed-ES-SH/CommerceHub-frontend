import type { ActionResult } from "@/app/lib/global/actionResult";
import type { ShippingAddress } from "@/app/lib/website/shippingAddressSchema";
import { forgetOrder } from "@/app/helpers/website/handledOrders";
import { samplePaidOrderNumber } from "@/app/helpers/website/samplePaidOrder";

export type StartCheckoutResponse = {
  orderNumber: string;
  storeSlug: string;
  shippingAddress: ShippingAddress;
  /** The coupon the shopper applied, when there is one. */
  couponCode: string | null;
};

export type StartCheckoutError =
  | "NOT_ENOUGH_STOCK"
  | "PAYMENT_PAGE_FAILED"
  | "STORE_UNAVAILABLE"
  | "EMPTY_BAG";

export type StartCheckoutResult = ActionResult<StartCheckoutResponse, StartCheckoutError>;

/* Long enough to show the payment page's pending state, short enough not to annoy. */
const MOCK_LATENCY_MS = 600;

// SWAP POINT: replace this sample order with POST /checkout/{storeSlug}.
export async function mockStartCheckout(
  request: {
    storeSlug: string;
    address: ShippingAddress;
    scenario: string;
    /** The coupon the shopper applied, when there is one. */
    couponCode: string | null;
  },
): Promise<StartCheckoutResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));

  if (request.scenario === "not-enough-stock") return { ok: false, code: "NOT_ENOUGH_STOCK" };
  if (request.scenario === "payment-failed") return { ok: false, code: "PAYMENT_PAGE_FAILED" };
  if (request.scenario === "unavailable") return { ok: false, code: "STORE_UNAVAILABLE" };
  if (request.scenario === "empty") return { ok: false, code: "EMPTY_BAG" };

  // The order belongs to the shop that was paid for, or the payment result
  // page would not find it.
  const orderNumber = samplePaidOrderNumber(request.storeSlug);
  if (!orderNumber) return { ok: false, code: "PAYMENT_PAGE_FAILED" };

  // A new checkout is a new order, even though the sample answers with the
  // same number every time: the browser has to empty the bag of this purchase
  // and not only the first one.
  forgetOrder(orderNumber);

  return {
    ok: true,
    data: {
      orderNumber,
      storeSlug: request.storeSlug,
      shippingAddress: request.address,
      couponCode: request.couponCode,
    },
  };
}
