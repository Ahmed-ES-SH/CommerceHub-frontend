import Link from "next/link";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import SortableColumnHeader, {
  type SortDirection,
} from "@/app/components/global/SortableColumnHeader";
import StatusBadge from "@/app/components/global/StatusBadge";
import VendorOrderThumb from "@/app/components/vendorDashboard/shared/VendorOrderThumb";
import { needsDeliveryAction } from "@/app/helpers/dashboard/needsDeliveryAction";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

type SortLink = {
  href: string;
  direction: SortDirection;
  next: "asc" | "desc";
};

export type VendorOrderTableSort = {
  order: SortLink;
  total: SortLink;
};

/*
  Orders as a table, for the wide screens (build notes 4 and 7). The phones
  read the same orders as cards. The whole first cell is the link; its name
  is the order number and date, because the photo is decorative. Items drops
  first below xl so the Delivery column stays in view.
*/
export default function VendorOrderTable({
  locale,
  orders,
  sort,
  hrefFor = (orderNumber) => routes.vendor.order(locale, orderNumber),
}: {
  locale: Locale;
  orders: VendorOrderSummary[];
  /** When present, the Order and Total headers sort the list. */
  sort?: VendorOrderTableSort;
  /** Where a row leads, when it isn't the order's own page. */
  hrefFor?: (orderNumber: string) => string;
}) {
  const t = getTranslations(locale, "vendorOrders");
  const columns = t.columns;
  const head = "py-2 text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink";

  return (
    <div className="hidden md:block">
      <table className="w-full border-collapse text-start">
        <thead>
          <tr className="h-12 border-b border-kerb-line">
            {sort ? (
              <SortableColumnHeader
                label={columns.order}
                href={sort.order.href}
                direction={sort.order.direction}
                next={sort.order.next}
                className="ps-0 pe-3"
              />
            ) : (
              <th scope="col" className={cn(head, "ps-0 pe-3 text-start")}>
                {columns.order}
              </th>
            )}
            <th scope="col" className={cn(head, "px-3 text-start")}>
              {columns.customer}
            </th>
            <th scope="col" className={cn(head, "px-3 text-start max-xl:hidden")}>
              {columns.items}
            </th>
            {sort ? (
              <SortableColumnHeader
                label={columns.total}
                href={sort.total.href}
                direction={sort.total.direction}
                next={sort.total.next}
                align="end"
                className="px-3"
              />
            ) : (
              <th scope="col" className={cn(head, "px-3 text-end")}>
                {columns.total}
              </th>
            )}
            <th scope="col" className={cn(head, "px-3 text-start")}>
              {columns.orderStatus}
            </th>
            <th scope="col" className={cn(head, "px-3 text-start")}>
              {columns.payment}
            </th>
            <th scope="col" className={cn(head, "ps-3 pe-0 text-start")}>
              {columns.delivery}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {orders.map((order) => (
            <tr
              key={order.id}
              className="transition-colors duration-150 hover:bg-canvas-white"
            >
              <td className="py-2.5 ps-0 pe-3">
                <Link
                  href={hrefFor(order.number)}
                  className="group flex min-h-11 items-center gap-3.5"
                >
                  <VendorOrderThumb
                    image={order.first_item.image}
                    icon={order.first_item.icon}
                    size="md"
                  />
                  <span className="flex min-w-0 flex-col">
                    <bdi
                      dir="ltr"
                      className="tnum text-start text-[0.95rem] font-semibold whitespace-nowrap text-awning-cobalt group-hover:underline"
                    >
                      {order.number}
                    </bdi>
                    <span className="text-[0.84rem] whitespace-nowrap text-dusk-ink">
                      <LocalTime iso={order.placed_at} locale={locale} kind="day" />
                    </span>
                  </span>
                </Link>
              </td>
              <td className="px-3 py-2.5 text-[0.95rem] whitespace-nowrap text-night-ink">
                <bdi>{order.customer.name}</bdi>
              </td>
              <td className="tnum px-3 py-2.5 text-[0.92rem] whitespace-nowrap text-dusk-ink max-xl:hidden">
                {formatPlural(t.next.items, order.item_count, locale)}
              </td>
              <td className="tnum px-3 py-2.5 text-end text-[0.95rem] font-bold whitespace-nowrap text-night-ink">
                <Money cents={order.total_cents} locale={locale} />
              </td>
              <td className="px-3 py-2.5 whitespace-nowrap">
                <StatusBadge kind="order" status={order.status} />
              </td>
              <td className="px-3 py-2.5 whitespace-nowrap">
                <StatusBadge kind="payment" status={order.payment_status} />
              </td>
              <td className="ps-3 pe-0 py-2.5 whitespace-nowrap">
                <StatusBadge
                  kind="delivery"
                  status={order.fulfillment_status}
                  needsAction={needsDeliveryAction(order)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
