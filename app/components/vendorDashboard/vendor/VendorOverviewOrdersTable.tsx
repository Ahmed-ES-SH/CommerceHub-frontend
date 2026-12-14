import Image from "next/image";
import Link from "next/link";
import ProductIcon from "@/app/components/global/ProductIcon";
import StatusBadge from "@/app/components/global/StatusBadge";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";

/*
  The recent orders as a table, for the wide screens (build notes 04). The
  phones read the same orders as a list.
*/
export default function VendorOverviewOrdersTable({
  locale,
  orders,
}: {
  locale: Locale;
  orders: VendorOrderSummary[];
}) {
  const t = getTranslations(locale, "vendorOverview").orders;
  const head = "py-2 text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink";

  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full border-collapse border-t-2 border-night-ink text-start">
        <thead>
          <tr className="h-12 border-b border-kerb-line">
            <th scope="col" className={cn(head, "pe-3 text-start")}>
              {t.columns.order}
            </th>
            <th scope="col" className={cn(head, "px-3 text-start")}>
              {t.columns.date}
            </th>
            <th scope="col" className={cn(head, "px-3 text-start")}>
              {t.columns.customer}
            </th>
            <th scope="col" className={cn(head, "ps-3 pe-5 text-end")}>
              {t.columns.total}
            </th>
            <th scope="col" className={cn(head, "ps-5 pe-3 text-start")}>
              {t.columns.orderStatus}
            </th>
            <th scope="col" className={cn(head, "px-3 text-start")}>
              {t.columns.payment}
            </th>
            <th scope="col" className={cn(head, "ps-3 pe-3 text-start")}>
              {t.columns.delivery}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {orders.map((order) => (
            <tr key={order.id} className="h-16">
              <td className="py-2 pe-3 whitespace-nowrap">
                <div className="flex items-center gap-3">
                  {order.first_item.image ? (
                    <Image
                      src={order.first_item.image.url}
                      alt={order.first_item.image.alt_text}
                      width={44}
                      height={44}
                      sizes="44px"
                      className="size-11 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-pavement-deep text-night-ink">
                      <ProductIcon name={order.first_item.icon} className="size-6" />
                    </span>
                  )}
                  <Link
                    href={routes.vendor.order(locale, order.number)}
                    className="tnum text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
                  >
                    <bdi>{order.number}</bdi>
                  </Link>
                </div>
              </td>
              <td className="py-2 px-3 text-[0.95rem] whitespace-nowrap text-dusk-ink">
                {formatVendorDate(order.placed_at, locale)}
              </td>
              <td className="py-2 px-3 text-[0.95rem] whitespace-nowrap text-night-ink">
                <bdi>{order.customer.name}</bdi>
              </td>
              <td className="tnum py-2 ps-3 pe-5 text-end text-[0.95rem] font-semibold whitespace-nowrap text-night-ink">
                {formatMoney(order.total_cents, locale)}
              </td>
              <td className="py-2 ps-5 pe-3 whitespace-nowrap">
                <StatusBadge kind="order" status={order.status} />
              </td>
              <td className="py-2 px-3 whitespace-nowrap">
                <StatusBadge kind="payment" status={order.payment_status} />
              </td>
              <td className="py-2 ps-3 pe-3 whitespace-nowrap">
                <StatusBadge kind="delivery" status={order.fulfillment_status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
