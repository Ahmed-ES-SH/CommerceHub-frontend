import StatusBadge from "@/app/components/global/StatusBadge";
import VendorOverviewNumbersPart from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbersPart";
import type { VendorStats } from "@/app/helpers/dashboard/getVendorStats";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { orderStatuses } from "@/app/lib/global/orderTypes";

/* "Orders by status" (build notes 04): the badge of each status with its number of orders. */
export default function VendorOverviewStatusCounts({
  locale,
  counts,
}: {
  locale: Locale;
  counts: VendorStats["orders_by_status"];
}) {
  const t = getTranslations(locale, "vendorOverview").numbers;

  return (
    <VendorOverviewNumbersPart title={t.ordersByStatus}>
      <dl className="m-0 flex flex-col gap-2">
        {orderStatuses.map((status) => (
          <div key={status} className="flex items-center justify-between gap-3">
            <dt>
              <StatusBadge kind="order" status={status} />
            </dt>
            <dd className="tnum m-0 text-[0.95rem] font-bold text-night-ink">
              {formatNumber(counts[status], locale)}
            </dd>
          </div>
        ))}
      </dl>
    </VendorOverviewNumbersPart>
  );
}
