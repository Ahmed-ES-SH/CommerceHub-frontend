import type { ShopperOrder } from "@/app/lib/global/orderTypes";

export type MyOrderViewText =
  | "waitingPayment" | "notStarted" | "processing" | "shipped" | "delivered"
  | "endedUnpaid" | "lateRefunding" | "lateRefunded" | "cancelledRefunding"
  | "cancelledRefunded" | "refundFailed" | "statusUnavailable";

export type OrderView = {
  text: MyOrderViewText;
  track: "fourSteps" | "none";
  buttons: readonly ("continuePayment" | "cancelUnpaid" | "goToCart")[];
  panel: "hidden" | "cancel" | "processing" | "shipped";
};

type Row = {
  order: ShopperOrder["status"] | "anyClosed";
  payment: ShopperOrder["payment_status"] | "unpaidOrFailed";
  delivery?: ShopperOrder["fulfillment_status"];
  view: OrderView;
};

const ROWS: readonly Row[] = [
  { order: "pending_payment", payment: "unpaid", view: { text: "waitingPayment", track: "none", buttons: ["continuePayment", "cancelUnpaid"], panel: "hidden" } },
  { order: "confirmed", payment: "paid", delivery: "unfulfilled", view: { text: "notStarted", track: "fourSteps", buttons: [], panel: "cancel" } },
  { order: "confirmed", payment: "paid", delivery: "processing", view: { text: "processing", track: "fourSteps", buttons: [], panel: "processing" } },
  { order: "confirmed", payment: "paid", delivery: "shipped", view: { text: "shipped", track: "fourSteps", buttons: [], panel: "shipped" } },
  { order: "confirmed", payment: "paid", delivery: "delivered", view: { text: "delivered", track: "fourSteps", buttons: [], panel: "hidden" } },
  { order: "expired", payment: "unpaidOrFailed", view: { text: "endedUnpaid", track: "none", buttons: ["goToCart"], panel: "hidden" } },
  { order: "expired", payment: "refund_pending", view: { text: "lateRefunding", track: "none", buttons: [], panel: "hidden" } },
  { order: "expired", payment: "refunded", view: { text: "lateRefunded", track: "none", buttons: [], panel: "hidden" } },
  { order: "anyClosed", payment: "refund_failed", view: { text: "refundFailed", track: "none", buttons: [], panel: "hidden" } },
  { order: "cancelled", payment: "refund_pending", view: { text: "cancelledRefunding", track: "none", buttons: [], panel: "hidden" } },
  { order: "cancelled", payment: "refunded", view: { text: "cancelledRefunded", track: "none", buttons: [], panel: "hidden" } },
];

const SAFEST_VIEW: OrderView = {
  text: "statusUnavailable",
  track: "none",
  buttons: [],
  panel: "hidden",
};

export function getMyOrderView(order: ShopperOrder): OrderView {
  const row = ROWS.find((candidate) =>
    (candidate.order === "anyClosed" ? order.status === "expired" || order.status === "cancelled" : candidate.order === order.status) &&
    (candidate.payment === "unpaidOrFailed" ? order.payment_status === "unpaid" || order.payment_status === "failed" : candidate.payment === order.payment_status) &&
    (!candidate.delivery || candidate.delivery === order.fulfillment_status),
  );
  return row?.view ?? SAFEST_VIEW;
}
