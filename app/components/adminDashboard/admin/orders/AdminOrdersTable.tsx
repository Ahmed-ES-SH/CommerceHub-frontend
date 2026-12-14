import AdminOrderIdentity from "@/app/components/adminDashboard/admin/orders/AdminOrderIdentity";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/admin/orders/AdminOrderStoreLabel";
import Money from "@/app/components/global/Money";
import StatusBadge from "@/app/components/global/StatusBadge";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminOrderRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

export type AdminOrderRowsProps = {
  locale: Locale;
  orders: AdminOrderRow[];
  scenario: string;
};

const head = "px-1.5 py-2 text-start text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink";
const cell = "px-1.5 py-2.5";

/* The orders as a table, for wide panels. Narrow ones read the same rows as blocks. */
export default function AdminOrdersTable({ locale, orders, scenario }: AdminOrderRowsProps) {
  const t = getTranslations(locale, "adminOrders").table;

  return (
    <div className="hidden overflow-x-auto @[56rem]:block">
      <table className="w-full border-collapse text-start">
        <caption className="sr-only">{t.caption}</caption>
        <thead>
          <tr className="h-11 bg-pavement">
            <th scope="col" className={cn(head, "rounded-s-lg ps-2.5")}>{t.order}</th>
            <th scope="col" className={head}>{t.store}</th>
            <th scope="col" className={head}>{t.customer}</th>
            <th scope="col" className={cn(head, "text-end")}>{t.total}</th>
            <th scope="col" className={cn(head, "ps-3")}>{t.orderStatus}</th>
            <th scope="col" className={head}>{t.payment}</th>
            <th scope="col" className={cn(head, "rounded-e-lg pe-2.5")}>{t.delivery}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line text-night-ink">
          {orders.map((order) => (
            <tr key={order.id} className="relative h-20 transition-colors duration-150 hover:bg-pavement/50">
              <td className={cn(cell, "ps-2.5")}>
                <AdminOrderIdentity locale={locale} order={order} scenario={scenario} />
              </td>
              <td className={cell}>
                <AdminOrderStoreLabel store={order.store} />
              </td>
              <td className={cell}>
                <bdi className="block text-[0.92rem] leading-tight font-semibold">{order.customer_name}</bdi>
                <span className="tnum text-[0.84rem] whitespace-nowrap text-dusk-ink">
                  {formatPlural(t.items, order.item_count, locale)}
                </span>
              </td>
              <td className={cn(cell, "tnum text-end text-[0.92rem] font-bold whitespace-nowrap")}>
                <Money cents={order.total_cents} locale={locale} />
              </td>
              <td className={cn(cell, "ps-3")}>
                <StatusBadge kind="order" status={order.status} />
              </td>
              <td className={cell}>
                <StatusBadge kind="payment" status={order.payment_status} />
              </td>
              <td className={cn(cell, "pe-2.5")}>
                <StatusBadge kind="delivery" status={order.fulfillment_status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
