import StatusBadge from "@/app/components/global/StatusBadge";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { MyOrder } from "@/app/helpers/dashboard/getMyOrders";
import type { Locale } from "@/app/lib/global/locales";

type MyOrderStatusRowsProps = { order: MyOrder; locale: Locale };

/* Build notes 18: the order, payment and delivery badges, each with a label. */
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
    <div className="flex flex-col gap-2 border-t border-kerb-line pt-3">
      {rows.map((row) => (
        <div key={row.label} className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[0.88rem] text-dusk-ink">{row.label}</span>
          {row.badge}
        </div>
      ))}
    </div>
  );
}
