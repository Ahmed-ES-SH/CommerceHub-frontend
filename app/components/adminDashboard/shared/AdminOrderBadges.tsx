"use client";

import type { ReactNode } from "react";
import StatusBadge from "@/app/components/global/StatusBadge";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrder } from "@/app/lib/global/orderTypes";

/* The three statuses of an order, each with its own small label and never merged into one. */
export default function AdminOrderBadges({
  order,
}: {
  order: Pick<AdminOrder, "status" | "payment_status" | "fulfillment_status">;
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
        <StatusBadge kind="delivery" status={order.fulfillment_status} />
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
