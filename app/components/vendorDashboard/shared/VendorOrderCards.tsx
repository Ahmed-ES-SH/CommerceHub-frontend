import Link from "next/link";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import VendorOrderBadges from "@/app/components/vendorDashboard/shared/VendorOrderBadges";
import VendorOrderThumb from "@/app/components/vendorDashboard/shared/VendorOrderThumb";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  Orders as cards, for the phones (build notes 4 and 7): the photo, the
  number, date and total, then the customer, then the three statuses with
  their small labels above them. The wide screens read the same orders as a
  table. Nothing scrolls sideways.
*/
export default function VendorOrderCards({
  locale,
  orders,
  hrefFor = (orderNumber) => routes.vendor.order(locale, orderNumber),
}: {
  locale: Locale;
  orders: VendorOrderSummary[];
  /** Where a card leads, when it isn't the order's own page. */
  hrefFor?: (orderNumber: string) => string;
}) {
  return (
    <ul className="m-0 flex list-none flex-col gap-4 p-0 md:hidden">
      {orders.map((order) => (
        <li
          key={order.id}
          className="flex flex-col gap-2 border-t border-kerb-line pt-4 first:border-t-0 last:pb-2"
        >
          <Link
            href={hrefFor(order.number)}
            className="group flex min-h-11 items-center gap-3"
          >
            <VendorOrderThumb
              image={order.first_item.image}
              icon={order.first_item.icon}
              size="md"
            />
            <span className="flex min-w-0 flex-1 flex-col">
              <bdi
                dir="ltr"
                className="tnum text-start text-[0.95rem] font-semibold whitespace-nowrap text-awning-cobalt group-hover:underline"
              >
                {order.number}
              </bdi>
              <span className="text-[0.88rem] text-dusk-ink">
                <LocalTime iso={order.placed_at} locale={locale} kind="day" />
              </span>
            </span>
            <Money
              cents={order.total_cents}
              locale={locale}
              className="tnum text-[0.95rem] font-bold whitespace-nowrap text-night-ink"
            />
          </Link>
          <p className="text-[0.95rem] text-night-ink">
            <bdi>{order.customer.name}</bdi>
          </p>
          <VendorOrderBadges order={order} layout="stacked" />
        </li>
      ))}
    </ul>
  );
}
