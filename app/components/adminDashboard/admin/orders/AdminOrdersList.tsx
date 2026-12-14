import AdminOrderIdentity from "@/app/components/adminDashboard/admin/orders/AdminOrderIdentity";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/admin/orders/AdminOrderStoreLabel";
import type { AdminOrderRowsProps } from "@/app/components/adminDashboard/admin/orders/AdminOrdersTable";
import AdminOrderBadges from "@/app/components/adminDashboard/shared/AdminOrderBadges";
import Money from "@/app/components/global/Money";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";

/*
  The orders as blocks, for phones and tablets (build notes 12): the photo,
  the number, the date and the total, then the store, the customer, and the
  three badges with a small label each.
*/
export default function AdminOrdersList({ locale, orders, scenario }: AdminOrderRowsProps) {
  const t = getTranslations(locale, "adminOrders").table;

  return (
    <ul
      aria-label={t.caption}
      className="divide-y divide-kerb-line border-t border-kerb-line text-night-ink @[56rem]:hidden"
    >
      {orders.map((order) => (
        <li key={order.id} className="relative flex flex-col gap-3 py-4">
          <div className="flex items-center justify-between gap-3">
            <AdminOrderIdentity locale={locale} order={order} scenario={scenario} />
            <Money
              cents={order.total_cents}
              locale={locale}
              className="tnum flex-none text-[0.95rem] font-bold"
            />
          </div>
          <AdminOrderStoreLabel store={order.store} />
          <p className="flex flex-wrap items-baseline gap-x-2 text-[0.95rem]">
            <span className="sr-only">{t.customer} </span>
            <bdi>{order.customer_name}</bdi>
            <span className="tnum text-[0.84rem] text-dusk-ink">
              {formatPlural(t.items, order.item_count, locale)}
            </span>
          </p>
          <AdminOrderBadges order={order} />
        </li>
      ))}
    </ul>
  );
}
