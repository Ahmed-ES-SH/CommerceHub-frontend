import Link from "next/link";
import StatusBadge from "@/app/components/global/StatusBadge";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The recent orders as a list, for the phones (build notes 04): the number and
  the day on the first line with the total at the end, the customer on the
  second, and the three badges below, each with a small label in front. The
  wide screens read the same orders as a table.
*/
export default function VendorOverviewOrdersList({
  locale,
  orders,
}: {
  locale: Locale;
  orders: VendorOrderSummary[];
}) {
  const labels = getTranslations(locale, "status");

  return (
    <ul className="m-0 flex list-none flex-col gap-4 p-0 md:hidden">
      {orders.map((order) => (
        <li
          key={order.id}
          className="flex flex-col gap-2 border-t border-kerb-line pt-4 first:border-t-0 first:pt-0"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-3">
              <Link
                href={routes.vendor.order(locale, order.number)}
                className="tnum inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
              >
                <bdi>{order.number}</bdi>
              </Link>
              <span className="text-[0.9rem] text-dusk-ink">
                {formatVendorDate(order.placed_at, locale)}
              </span>
            </span>
            <span className="tnum text-[0.95rem] font-semibold text-night-ink">
              {formatMoney(order.total_cents, locale)}
            </span>
          </div>
          <p className="text-[0.95rem] text-night-ink">
            <bdi>{order.customer.name}</bdi>
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-[0.85rem] text-dusk-ink">{labels.orderLabel}</span>
              <StatusBadge kind="order" status={order.status} />
            </span>
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-[0.85rem] text-dusk-ink">{labels.paymentLabel}</span>
              <StatusBadge kind="payment" status={order.payment_status} />
            </span>
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-[0.85rem] text-dusk-ink">{labels.deliveryLabel}</span>
              <StatusBadge kind="delivery" status={order.fulfillment_status} />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
