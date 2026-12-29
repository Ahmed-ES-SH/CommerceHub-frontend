import Link from "next/link";
import StatusBadge from "@/app/components/global/StatusBadge";
import VendorOverviewNumbersPart from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbersPart";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorOverviewData } from "@/app/lib/dashboard/vendorOverviewTypes";
import type { Locale } from "@/app/lib/global/locales";
import { orderStatuses } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

/*
  "Orders by status" (build notes 04): the badge of each status with its
  number of orders. Each row opens the orders list filtered by that status.
*/
export default function VendorOverviewStatusCounts({
  locale,
  counts,
}: {
  locale: Locale;
  counts: VendorOverviewData["orders_by_status"];
}) {
  const t = getTranslations(locale, "vendorOverview").numbers;

  return (
    <VendorOverviewNumbersPart title={t.ordersByStatus}>
      <ul className="m-0 flex list-none flex-col gap-1 p-0">
        {orderStatuses.map((status) => (
          <li key={status}>
            <Link
              href={routes.vendor.orders(locale, { status })}
              className="-mx-2 flex min-h-9 items-center justify-between gap-3 rounded-full px-2 transition-colors duration-150 hover:bg-canvas-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-awning-cobalt pointer-coarse:min-h-11"
            >
              <StatusBadge kind="order" status={status} />
              <span className="tnum text-[0.95rem] font-bold text-night-ink">
                {formatNumber(counts[status], locale)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </VendorOverviewNumbersPart>
  );
}
