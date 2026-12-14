"use client";

import StatusBadge from "@/app/components/global/StatusBadge";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { FulfillmentStatus, OrderStatus, PaymentStatus } from "@/app/lib/global/orderTypes";

/*
  The three statuses of an order side by side (build notes 4 and 7), each with
  its own small label and never merged into one. Needs "status" in an
  ancestor <TranslationsProvider>.
*/
export default function VendorOrderBadges({
  order,
}: {
  order: { status: OrderStatus; payment_status: PaymentStatus; fulfillment_status: FulfillmentStatus };
}) {
  const labels = useTranslation("status");

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="flex items-center gap-2 whitespace-nowrap">
        <span className="text-[0.85rem] text-dusk-ink">{labels.orderLabel}</span>
        <StatusBadge kind="order" status={order.status} />
      </span>
      <span className="flex items-center gap-2 whitespace-nowrap">
        <span className="text-[0.85rem] text-dusk-ink">{labels.paymentLabel}</span>
        <StatusBadge kind="payment" status={order.payment_status} />
      </span>
      <span className="flex items-center gap-2 whitespace-nowrap">
        <span className="text-[0.85rem] text-dusk-ink">{labels.deliveryLabel}</span>
        <StatusBadge kind="delivery" status={order.fulfillment_status} />
      </span>
    </div>
  );
}
