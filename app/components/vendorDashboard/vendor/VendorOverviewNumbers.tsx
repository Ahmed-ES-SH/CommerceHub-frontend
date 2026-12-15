import VendorOverviewBestSellers from "@/app/components/vendorDashboard/vendor/VendorOverviewBestSellers";
import VendorOverviewFailure from "@/app/components/vendorDashboard/vendor/VendorOverviewFailure";
import VendorOverviewLowStock from "@/app/components/vendorDashboard/vendor/VendorOverviewLowStock";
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
  "Your store in numbers" (build notes 04): four parts in a row, stacked on
  narrow screens. It loads on its own, so when it fails the rest of the
  Overview still stands.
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
      <div className="grid grid-cols-1 xl:grid-cols-4">
        <VendorOverviewRevenue locale={locale} revenueCents={stats.revenue_cents} />
        <VendorOverviewStatusCounts locale={locale} counts={stats.orders_by_status} />
        <VendorOverviewBestSellers
          locale={locale}
          products={stats.best_sellers.slice(0, PRODUCTS_SHOWN)}
        />
        <VendorOverviewLowStock
          locale={locale}
          products={stats.low_stock.slice(0, PRODUCTS_SHOWN)}
        />
      </div>
    </section>
  );
}
