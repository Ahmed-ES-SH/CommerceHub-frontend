import AdminOrderIdentity from "@/app/components/adminDashboard/admin/orders/AdminOrderIdentity";
import AdminDeliveryBadge from "@/app/components/adminDashboard/shared/AdminDeliveryBadge";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/shared/AdminOrderStoreLabel";
import Money from "@/app/components/global/Money";
import SortableColumnHeader, {
  type SortDirection,
} from "@/app/components/global/SortableColumnHeader";
import StatusBadge from "@/app/components/global/StatusBadge";
import { adminDeliveryNeedsAction } from "@/app/helpers/dashboard/adminOrderAttention";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminOrderRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type SortLink = {
  href: string;
  direction: SortDirection;
  next: "asc" | "desc";
};

export type AdminOrderTableSort = {
  order: SortLink;
  total: SortLink;
};

export type AdminOrderRowsProps = {
  locale: Locale;
  orders: AdminOrderRow[];
  /** The time of this visit, to tell which orders the store is late on. */
  now: number;
};

const head = "px-2 py-2 text-start text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink";
const cell = "px-2 py-2.5";

/* The orders as a table when the list has room, with sortable date and total columns. */
export default function AdminOrdersTable({
  locale,
  orders,
  now,
  sort,
}: AdminOrderRowsProps & { sort: AdminOrderTableSort }) {
  const t = getTranslations(locale, "adminOrders").table;

  return (
    <div className="hidden @[56rem]:block">
      <table className="w-full border-collapse text-start">
        <caption className="sr-only">{t.caption}</caption>
        <thead>
          <tr className="h-11 border-b border-kerb-line">
            <SortableColumnHeader
              label={t.order}
              href={sort.order.href}
              direction={sort.order.direction}
              next={sort.order.next}
              className="ps-0 pe-2"
            />
            <th scope="col" className={head}>{t.store}</th>
            <th scope="col" className={head}>{t.customer}</th>
            <SortableColumnHeader
              label={t.total}
              href={sort.total.href}
              direction={sort.total.direction}
              next={sort.total.next}
              align="end"
              className="px-2"
            />
            <th scope="col" className={head}>{t.orderStatus}</th>
            <th scope="col" className={head}>{t.payment}</th>
            <th scope="col" className={cn(head, "pe-0")}>{t.delivery}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line text-night-ink">
          {orders.map((order) => (
            <tr key={order.id} className="relative transition-colors duration-150 hover:bg-pavement/60">
              <td className={cn(cell, "ps-0")}>
                <AdminOrderIdentity locale={locale} order={order} />
              </td>
              <td className={cell}>
                <AdminOrderStoreLabel store={order.store} size={24} />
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
              <td className={cell}>
                <StatusBadge kind="order" status={order.status} />
              </td>
              <td className={cell}>
                <StatusBadge kind="payment" status={order.payment_status} />
              </td>
              <td className={cn(cell, "pe-0")}>
                <AdminDeliveryBadge
                  locale={locale}
                  status={order.fulfillment_status}
                  late={adminDeliveryNeedsAction(order, now)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
