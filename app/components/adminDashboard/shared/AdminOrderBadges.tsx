"use client";

import type { ReactNode } from "react";
import StatusBadge from "@/app/components/global/StatusBadge";
import { adminDeliveryNeedsAction } from "@/app/helpers/dashboard/adminOrderAttention";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderRow } from "@/app/lib/dashboard/adminTypes";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";

/* The three statuses of an order, each with its own small label and never merged into one. */
export default function AdminOrderBadges({
  order,
}: {
  order: Pick<
    AdminOrderRow | AdminOrderProgress,
    "status" | "payment_status" | "fulfillment_status" | "placed_at" | "paid_at"
  >;
}) {
  const labels = useTranslation("status");

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <LabelledBadge label={labels.orderLabel}>
        <StatusBadge kind="order" status={order.status} />
      </LabelledBadge>
      <LabelledBadge label={labels.paymentLabel}>
        <StatusBadge kind="payment" status={order.payment_status} />
      </LabelledBadge>
      <LabelledBadge label={labels.deliveryLabel}>
        <StatusBadge
          kind="delivery"
          status={order.fulfillment_status}
          needsAction={adminDeliveryNeedsAction(order)}
        />
      </LabelledBadge>
    </div>
  );
}

function LabelledBadge({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="flex items-center gap-2 whitespace-nowrap">
      <span className="text-[0.85rem] text-dusk-ink">{label}</span>
      {children}
    </span>
  );
}
