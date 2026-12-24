import AdminOrderIdentity from "@/app/components/adminDashboard/admin/orders/AdminOrderIdentity";
import type { AdminOrderRowsProps } from "@/app/components/adminDashboard/admin/orders/AdminOrdersTable";
import AdminOrderBadges from "@/app/components/adminDashboard/shared/AdminOrderBadges";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/shared/AdminOrderStoreLabel";
import Money from "@/app/components/global/Money";
import { adminDeliveryNeedsAction } from "@/app/helpers/dashboard/adminOrderAttention";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";

/* The orders as compact blocks on phones, with the three labelled status pills. */
export default function AdminOrdersList({ locale, orders, now }: AdminOrderRowsProps) {
  const t = getTranslations(locale, "adminOrders").table;

  return (
    <ul
      aria-label={t.caption}
      className="divide-y divide-kerb-line text-night-ink @[56rem]:hidden"
    >
      {orders.map((order) => (
        <li key={order.id} className="relative flex flex-col gap-2.5 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <AdminOrderIdentity locale={locale} order={order} />
            <Money
              cents={order.total_cents}
              locale={locale}
              className="tnum flex-none text-[0.95rem] font-bold"
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <AdminOrderStoreLabel store={order.store} size={24} />
            <p className="flex flex-wrap items-baseline gap-x-2 text-[0.95rem]">
              <span className="sr-only">{t.customer} </span>
              <bdi>{order.customer_name}</bdi>
              <span className="tnum text-[0.84rem] text-dusk-ink">
                {formatPlural(t.items, order.item_count, locale)}
              </span>
            </p>
          </div>
          <AdminOrderBadges locale={locale} order={order} needsDelivery={adminDeliveryNeedsAction(order, now)} />
        </li>
      ))}
    </ul>
  );
}
