"use client";

import StatusBadge from "@/app/components/global/StatusBadge";
import { needsDeliveryAction } from "@/app/helpers/dashboard/needsDeliveryAction";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { FulfillmentStatus, OrderStatus, PaymentStatus } from "@/app/lib/global/orderTypes";

/*
  The three statuses of an order side by side (build notes 4 and 7), each with
  its own small label and never merged into one. Needs "status" in an
  ancestor <TranslationsProvider>.
*/
export default function VendorOrderBadges({
  order,
  layout = "inline",
}: {
  order: { status: OrderStatus; payment_status: PaymentStatus; fulfillment_status: FulfillmentStatus };
  /** "inline" puts the small label beside its badge; "stacked" puts it above. */
  layout?: "inline" | "stacked";
}) {
  const labels = useTranslation("status");
  const row =
    layout === "stacked"
      ? "flex flex-wrap items-start gap-x-3 gap-y-2"
      : "flex flex-wrap items-center gap-x-4 gap-y-2";
  const item =
    layout === "stacked"
      ? "flex flex-col gap-1"
      : "flex items-center gap-2 whitespace-nowrap";

  return (
    <div className={row}>
      <span className={item}>
        <span className="text-[0.85rem] text-dusk-ink">{labels.orderLabel}</span>
        <StatusBadge kind="order" status={order.status} />
      </span>
      <span className={item}>
        <span className="text-[0.85rem] text-dusk-ink">{labels.paymentLabel}</span>
        <StatusBadge kind="payment" status={order.payment_status} />
      </span>
      <span className={item}>
        <span className="text-[0.85rem] text-dusk-ink">{labels.deliveryLabel}</span>
        <StatusBadge
          kind="delivery"
          status={order.fulfillment_status}
          needsAction={needsDeliveryAction(order)}
        />
      </span>
    </div>
  );
}
