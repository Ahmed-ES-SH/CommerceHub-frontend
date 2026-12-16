import StatusBadge from "@/app/components/global/StatusBadge";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { MyOrder } from "@/app/helpers/dashboard/getMyOrders";
import type { Locale } from "@/app/lib/global/locales";

type MyOrderStatusRowsProps = { order: MyOrder; locale: Locale };

/* The order, payment and delivery badges in one flex row; each label is visible from sm up. */
export default function MyOrderStatusRows({ order, locale }: MyOrderStatusRowsProps) {
  const status = getTranslations(locale, "status");

  const rows = [
    { label: status.orderLabel, badge: <StatusBadge kind="order" status={order.status} /> },
    {
      label: status.paymentLabel,
      badge: <StatusBadge kind="payment" status={order.payment_status} />,
    },
    {
      label: status.deliveryLabel,
      badge: <StatusBadge kind="delivery" status={order.fulfillment_status} />,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-kerb-line pt-2.5">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center gap-1.5">
          <span className="text-[0.8rem] text-dusk-ink max-sm:sr-only">{row.label}</span>
          {row.badge}
        </div>
      ))}
    </div>
  );
}
