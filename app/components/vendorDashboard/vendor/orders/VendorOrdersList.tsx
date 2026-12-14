import Link from "next/link";
import Money from "@/app/components/global/Money";
import VendorOrderBadges from "@/app/components/vendorDashboard/shared/VendorOrderBadges";
import VendorOrderThumb from "@/app/components/vendorDashboard/shared/VendorOrderThumb";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The orders as a list, for the phones (build notes 7): the photo, the number,
  the date and the total, then the customer, then the three badges with a
  small label in front of each. Nothing scrolls sideways.
*/
export default function VendorOrdersList({
  locale,
  orders,
}: {
  locale: Locale;
  orders: VendorOrderSummary[];
}) {
  return (
    <ul className="m-0 flex list-none flex-col gap-4 p-0 md:hidden">
      {orders.map((order) => (
        <li key={order.id} className="flex flex-col gap-2 border-t border-kerb-line pt-4 first:border-t-0 first:pt-0">
          <Link
            href={routes.vendor.order(locale, order.number)}
            className="flex min-h-11 items-center gap-3"
          >
            <VendorOrderThumb
              image={order.first_item.image}
              icon={order.first_item.icon}
              name={order.first_item.name}
              size="md"
            />
            <span className="flex min-w-0 flex-1 flex-col">
              <span dir="ltr" className="tnum text-start text-[0.95rem] font-bold text-awning-cobalt">
                {order.number}
              </span>
              <span className="text-[0.88rem] text-dusk-ink">
                {formatVendorDate(order.placed_at, locale)}
              </span>
            </span>
            <Money cents={order.total_cents} locale={locale} className="tnum text-[0.95rem] font-bold text-night-ink" />
          </Link>
          <p className="text-[0.95rem] text-night-ink">
            <bdi>{order.customer.name}</bdi>
          </p>
          <VendorOrderBadges order={order} />
        </li>
      ))}
    </ul>
  );
}
