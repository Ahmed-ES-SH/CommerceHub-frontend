import VendorOverviewBestSellers from "@/app/components/vendorDashboard/vendor/VendorOverviewBestSellers";
import VendorOverviewFailure from "@/app/components/vendorDashboard/vendor/VendorOverviewFailure";
import VendorOverviewLowStock from "@/app/components/vendorDashboard/vendor/VendorOverviewLowStock";
import VendorOverviewNumbersColumn from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbersColumn";
import VendorOverviewRevenue from "@/app/components/vendorDashboard/vendor/VendorOverviewRevenue";
import VendorOverviewStatusCounts from "@/app/components/vendorDashboard/vendor/VendorOverviewStatusCounts";
import { loadVendorStats } from "@/app/helpers/dashboard/loadVendorStats";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorOverviewData } from "@/app/lib/dashboard/vendorOverviewTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  "Your store in numbers" (build notes 04): three columns from md up, stacked
  on narrow screens. Revenue and Orders by status share the first column.
  Revenue, best sellers and low stock are their own read: when it fails, their
  panel says so and the orders by status, which the page already has, stay.
*/
export default async function VendorOverviewNumbers({
  locale,
  ordersByStatus,
}: {
  locale: Locale;
  ordersByStatus: VendorOverviewData["orders_by_status"];
}) {
  const t = getTranslations(locale, "vendorOverview").numbers;
  const outcome = await loadVendorStats();
  const statusCounts = <VendorOverviewStatusCounts locale={locale} counts={ordersByStatus} />;

  return (
    <section aria-labelledby="numbers-heading" className="flex flex-col gap-5">
      <h2 id="numbers-heading" className="text-[1.25rem] font-bold text-night-ink">
        {t.title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {outcome.ok ? (
          <>
            <VendorOverviewNumbersColumn className="sm:row-span-2 sm:pe-5 md:row-span-1">
              <VendorOverviewRevenue locale={locale} revenueCents={outcome.stats.revenue_cents} />
              {statusCounts}
            </VendorOverviewNumbersColumn>
            <VendorOverviewNumbersColumn className="border-t sm:border-s sm:border-t-0 sm:ps-5 sm:pt-0">
              <VendorOverviewBestSellers locale={locale} products={outcome.stats.best_sellers} />
            </VendorOverviewNumbersColumn>
            <VendorOverviewNumbersColumn className="border-t sm:border-s sm:ps-5 md:border-t-0">
              <VendorOverviewLowStock locale={locale} products={outcome.stats.low_stock} />
            </VendorOverviewNumbersColumn>
          </>
        ) : (
          <>
            <VendorOverviewNumbersColumn className="sm:pe-5">{statusCounts}</VendorOverviewNumbersColumn>
            <VendorOverviewNumbersColumn className="border-t sm:border-s sm:border-t-0 sm:ps-5 sm:pt-0 md:col-span-2">
              <VendorOverviewFailure title={t.failedTitle} />
            </VendorOverviewNumbersColumn>
          </>
        )}
      </div>
    </section>
  );
}
