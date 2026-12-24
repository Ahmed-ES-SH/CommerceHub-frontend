import type { ReactNode } from "react";
import AdminDeliveryBadge from "@/app/components/adminDashboard/shared/AdminDeliveryBadge";
import StatusBadge from "@/app/components/global/StatusBadge";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { OrderStanding } from "@/app/lib/global/orderTypes";

/* The three statuses of an order, each with its own small label and never merged into one. */
export default function AdminOrderBadges({
  locale,
  order,
  needsDelivery,
}: {
  locale: Locale;
  order: OrderStanding;
  /** The store is late starting on it. */
  needsDelivery: boolean;
}) {
  const labels = getTranslations(locale, "status");

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <LabelledBadge label={labels.orderLabel}>
        <StatusBadge kind="order" status={order.status} />
      </LabelledBadge>
      <LabelledBadge label={labels.paymentLabel}>
        <StatusBadge kind="payment" status={order.payment_status} />
      </LabelledBadge>
      <LabelledBadge label={labels.deliveryLabel}>
        <AdminDeliveryBadge locale={locale} status={order.fulfillment_status} late={needsDelivery} />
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
