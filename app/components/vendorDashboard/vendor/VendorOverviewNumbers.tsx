import VendorOverviewBestSellers from "@/app/components/vendorDashboard/vendor/VendorOverviewBestSellers";
import VendorOverviewFailure from "@/app/components/vendorDashboard/vendor/VendorOverviewFailure";
import VendorOverviewLowStock from "@/app/components/vendorDashboard/vendor/VendorOverviewLowStock";
import VendorOverviewNumbersColumn from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbersColumn";
import VendorOverviewRevenue from "@/app/components/vendorDashboard/vendor/VendorOverviewRevenue";
import VendorOverviewStatusCounts from "@/app/components/vendorDashboard/vendor/VendorOverviewStatusCounts";
import { getVendorStats, type VendorStats } from "@/app/helpers/dashboard/getVendorStats";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/** Best sellers and Low stock name this many products (build notes 04). */
const PRODUCTS_SHOWN = 3;

async function loadStats(scenario: string): Promise<VendorStats | null> {
  try {
    return await getVendorStats(scenario);
  } catch (error) {
    console.error(error);
    return null;
  }
}

/*
  "Your store in numbers" (build notes 04): three columns from md up, stacked
  on narrow screens. Revenue and Orders by status share the first column. It
  loads on its own, so when it fails the rest of the Overview still stands.
*/
export default async function VendorOverviewNumbers({
  locale,
  scenario,
}: {
  locale: Locale;
  scenario: string;
}) {
  const t = getTranslations(locale, "vendorOverview").numbers;
  const stats = await loadStats(scenario);
  if (!stats) return <VendorOverviewFailure title={t.failedTitle} />;

  return (
    <section aria-labelledby="numbers-heading" className="flex flex-col gap-5">
      <h2 id="numbers-heading" className="text-[1.25rem] font-bold text-night-ink">
        {t.title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        <VendorOverviewNumbersColumn className="sm:row-span-2 sm:pe-5 md:row-span-1">
          <VendorOverviewRevenue locale={locale} revenueCents={stats.revenue_cents} />
          <VendorOverviewStatusCounts locale={locale} counts={stats.orders_by_status} />
        </VendorOverviewNumbersColumn>
        <VendorOverviewNumbersColumn className="border-t sm:border-s sm:border-t-0 sm:ps-5 sm:pt-0">
          <VendorOverviewBestSellers
            locale={locale}
            products={stats.best_sellers.slice(0, PRODUCTS_SHOWN)}
          />
        </VendorOverviewNumbersColumn>
        <VendorOverviewNumbersColumn className="border-t sm:border-s sm:ps-5 md:border-t-0">
          <VendorOverviewLowStock
            locale={locale}
            products={stats.low_stock.slice(0, PRODUCTS_SHOWN)}
          />
        </VendorOverviewNumbersColumn>
      </div>
    </section>
  );
}
