import Link from "next/link";
import Money from "@/app/components/global/Money";
import StatusBadge from "@/app/components/global/StatusBadge";
import VendorOrderThumb from "@/app/components/vendorDashboard/shared/VendorOrderThumb";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  The orders as a table, for the wide screens (build notes 7). The phones
  read the same orders as a list. The whole first cell is the link, so the
  row has one clear target of at least 44px.
*/
export default function VendorOrdersTable({
  locale,
  orders,
}: {
  locale: Locale;
  orders: VendorOrderSummary[];
}) {
  const t = getTranslations(locale, "vendorOrders");
  const head = "py-2 px-3 text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink text-start";
  const columns = t.columns;

  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full border-collapse text-start">
        <thead>
          <tr className="h-11 bg-pavement">
            <th scope="col" className={cn(head, "rounded-s-lg ps-4")}>{columns.order}</th>
            <th scope="col" className={head}>{columns.customer}</th>
            <th scope="col" className={head}>{columns.items}</th>
            <th scope="col" className={cn(head, "text-end")}>{columns.total}</th>
            <th scope="col" className={cn(head, "ps-4")}>{columns.orderStatus}</th>
            <th scope="col" className={head}>{columns.payment}</th>
            <th scope="col" className={cn(head, "rounded-e-lg pe-4")}>{columns.delivery}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {orders.map((order) => (
            <tr key={order.id} className="h-20 transition-colors duration-150 hover:bg-pavement/50">
              <td className="py-2.5 ps-4 pe-3">
                <Link
                  href={routes.vendor.order(locale, order.number)}
                  className="group flex min-h-11 items-center gap-3.5"
                >
                  <VendorOrderThumb
                    image={order.first_item.image}
                    icon={order.first_item.icon}
                    name={order.first_item.name}
                    size="md"
                  />
                  <span className="flex flex-col">
                    <span dir="ltr" className="tnum text-start text-[0.95rem] font-bold whitespace-nowrap text-night-ink group-hover:text-awning-cobalt">
                      {order.number}
                    </span>
                    <span className="text-[0.84rem] whitespace-nowrap text-dusk-ink">
                      {formatVendorDate(order.placed_at, locale)}
                    </span>
                  </span>
                </Link>
              </td>
              <td className="px-3 py-2.5 text-[0.95rem] whitespace-nowrap text-night-ink">
                <bdi>{order.customer.name}</bdi>
              </td>
              <td className="tnum px-3 py-2.5 text-[0.92rem] whitespace-nowrap text-dusk-ink">
                {formatPlural(t.next.items, order.item_count, locale)}
              </td>
              <td className="tnum px-3 py-2.5 text-end text-[0.95rem] font-bold whitespace-nowrap text-night-ink">
                <Money cents={order.total_cents} locale={locale} />
              </td>
              <td className="py-2.5 ps-4 pe-3 whitespace-nowrap">
                <StatusBadge kind="order" status={order.status} />
              </td>
              <td className="px-3 py-2.5 whitespace-nowrap">
                <StatusBadge kind="payment" status={order.payment_status} />
              </td>
              <td className="py-2.5 ps-3 pe-4 whitespace-nowrap">
                <StatusBadge kind="delivery" status={order.fulfillment_status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
