import type {
  FulfillmentStatus,
  OrderStatus,
  PaymentStatus,
  StoreStatus,
  VendorOrder,
} from "@/app/lib/global/orderTypes";

/*
  What the seller's order page shows for each of the ten rows of build notes 7
  ("Order details by status"): one table from the three statuses to the
  delivery panel, the "You earn" panel and the cancel row, so each row can be
  checked by reading it here and nowhere else.
*/

/**
  The one switch of "Cancel and refund" (priority P1, build notes 7). With
  false the row, its dialog and the sentences that mention cancelling are gone
  from the page.
*/
export const VENDOR_CAN_CANCEL = true;

/** The step a delivery button moves the order to. */
export type DeliveryStep = Exclude<FulfillmentStatus, "unfulfilled">;

/** The sentence of the delivery panel. */
export type DeliveryNote =
  | "waitForPayment"
  | "forwardOnly"
  | "forwardOnlyCancel"
  | "processingStarted"
  | "delivered"
  | "endedUnpaid"
  | "lateRefund"
  | "cancelled"
  | "unavailable";

/** What the "You earn" panel says. */
export type EarnState = "nothingYet" | "share" | "nothingAdded" | "takenBack";

/** The cancel row: offered, hidden for good, or hidden because the store is suspended. */
export type CancelState = "offered" | "suspended" | "hidden";

export type VendorOrderView = {
  /** The four delivery steps are drawn only while the order is a confirmed, paid one. */
  steps: boolean;
  /** The one button of the delivery panel; null when there is none. */
  next: DeliveryStep | null;
  note: DeliveryNote;
  earn: EarnState;
  /** The customer's refund failed: the team works on it, the seller does nothing. */
  refundFailed: boolean;
  cancel: CancelState;
};

type Row = {
  order: OrderStatus;
  /** Payments that fit this row. */
  payment: readonly PaymentStatus[];
  delivery?: FulfillmentStatus;
  view: Omit<VendorOrderView, "cancel"> & { cancel: "offered" | "hidden" };
};

const NO_STEPS = { steps: false, next: null, refundFailed: false, cancel: "hidden" } as const;

const ROWS: readonly Row[] = [
  {
    order: "pending_payment",
    payment: ["unpaid"],
    view: { ...NO_STEPS, note: "waitForPayment", earn: "nothingYet" },
  },
  {
    order: "confirmed",
    payment: ["paid"],
    delivery: "unfulfilled",
    view: { steps: true, next: "processing", note: "forwardOnlyCancel", earn: "share", refundFailed: false, cancel: "offered" },
  },
  {
    order: "confirmed",
    payment: ["paid"],
    delivery: "processing",
    view: { steps: true, next: "shipped", note: "processingStarted", earn: "share", refundFailed: false, cancel: "hidden" },
  },
  {
    order: "confirmed",
    payment: ["paid"],
    delivery: "shipped",
    view: { steps: true, next: "delivered", note: "forwardOnly", earn: "share", refundFailed: false, cancel: "hidden" },
  },
  {
    order: "confirmed",
    payment: ["paid"],
    delivery: "delivered",
    view: { steps: true, next: null, note: "delivered", earn: "share", refundFailed: false, cancel: "hidden" },
  },
  {
    order: "expired",
    payment: ["unpaid", "failed"],
    view: { ...NO_STEPS, note: "endedUnpaid", earn: "nothingAdded" },
  },
  {
    order: "expired",
    payment: ["refund_pending", "refunded"],
    view: { ...NO_STEPS, note: "lateRefund", earn: "nothingAdded" },
  },
  {
    order: "expired",
    payment: ["refund_failed"],
    view: { ...NO_STEPS, note: "lateRefund", earn: "nothingAdded", refundFailed: true },
  },
  {
    order: "cancelled",
    payment: ["refund_pending", "refunded"],
    view: { ...NO_STEPS, note: "cancelled", earn: "takenBack" },
  },
  {
    order: "cancelled",
    payment: ["refund_failed"],
    view: { ...NO_STEPS, note: "cancelled", earn: "takenBack", refundFailed: true },
  },
];

/** A state the table does not know shows no button and no cancel row: the safest page. */
const SAFEST_VIEW: VendorOrderView = {
  ...NO_STEPS,
  note: "unavailable",
  earn: "nothingYet",
};

/** The notes' sentences about cancelling go with the cancel row. */
function withoutCancel(view: VendorOrderView): VendorOrderView {
  if (view.note === "forwardOnlyCancel" || view.note === "processingStarted") {
    return { ...view, note: "forwardOnly", cancel: "hidden" };
  }
  return { ...view, cancel: "hidden" };
}

/**
  The panels of an order. A suspended store keeps its delivery steps but
  cannot cancel (DECISIONS.md: the customer or the team still can).
*/
export function getVendorOrderView(order: VendorOrder, storeStatus: StoreStatus): VendorOrderView {
  const row = ROWS.find(
    (candidate) =>
      candidate.order === order.status &&
      candidate.payment.includes(order.payment_status) &&
      (!candidate.delivery || candidate.delivery === order.fulfillment_status),
  );
  const view: VendorOrderView = row?.view ?? SAFEST_VIEW;
  if (!VENDOR_CAN_CANCEL) return withoutCancel(view);
  if (view.cancel === "offered" && storeStatus === "suspended") return { ...view, cancel: "suspended" };
  return view;
}

/** "On hold until a day" or "available since a day": null when the share is not earned. */
export function shareAvailability(order: VendorOrder, now: string): "onHold" | "available" | null {
  if (!order.available_at) return null;
  return order.available_at > now ? "onHold" : "available";
}
