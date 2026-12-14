import VendorOverviewAttention from "@/app/components/vendorDashboard/vendor/VendorOverviewAttention";
import VendorOverviewBalance from "@/app/components/vendorDashboard/vendor/VendorOverviewBalance";
import VendorOverviewFailure from "@/app/components/vendorDashboard/vendor/VendorOverviewFailure";
import VendorOverviewHeading from "@/app/components/vendorDashboard/vendor/VendorOverviewHeading";
import VendorOverviewOrders from "@/app/components/vendorDashboard/vendor/VendorOverviewOrders";
import VendorOverviewSetup from "@/app/components/vendorDashboard/vendor/VendorOverviewSetup";
import { getVendorOverview, type VendorOverviewResult } from "@/app/helpers/dashboard/getVendorOverview";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type VendorOverviewSearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

/* A failed load is the contract's normal error: show the panel, not an empty page. */
async function loadOverview(scenario: string): Promise<VendorOverviewResult> {
  try {
    return await getVendorOverview(scenario);
  } catch (error) {
    console.error(error);
    return { ok: false };
  }
}

/*
  The seller's Overview (build notes 04): the day, the order that waits to be
  packed, the steps a store takes before it opens, the balance and the
  recent orders. The state switch in the address decides which of those the
  seller sees.
*/
export default async function VendorOverviewScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorOverviewSearchParams;
}) {
  const params = await searchParams;
  const outcome = await loadOverview(getMockScenario(params));

  if (!outcome.ok) return <VendorOverviewFailure />;
  const overview = outcome.overview;

  return (
    <>
      <VendorOverviewHeading locale={locale} store={overview.store} today={overview.today} />
      <VendorOverviewAttention
        locale={locale}
        order={overview.next_to_prepare}
        count={overview.orders_to_prepare}
      />
      <VendorOverviewSetup
        locale={locale}
        setup={overview.setup}
        status={overview.store.status}
      />
      <VendorOverviewBalance locale={locale} balance={overview.balance} />
      <VendorOverviewOrders locale={locale} orders={overview.recent_orders} />
    </>
  );
}
