import { Suspense } from "react";
import VendorOverviewAttention from "@/app/components/vendorDashboard/vendor/VendorOverviewAttention";
import VendorOverviewBalance from "@/app/components/vendorDashboard/vendor/VendorOverviewBalance";
import VendorOverviewFailure from "@/app/components/vendorDashboard/vendor/VendorOverviewFailure";
import VendorOverviewHeading from "@/app/components/vendorDashboard/vendor/VendorOverviewHeading";
import VendorOverviewNumbers from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbers";
import VendorOverviewNumbersLoading from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbersLoading";
import VendorOverviewOrders from "@/app/components/vendorDashboard/vendor/VendorOverviewOrders";
import VendorOverviewSetup from "@/app/components/vendorDashboard/vendor/VendorOverviewSetup";
import { getVendorOverview, type VendorOverviewResult } from "@/app/helpers/dashboard/getVendorOverview";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { getTranslations } from "@/app/helpers/global/getTranslations";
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
  packed, the steps a store takes before it opens, the balance, the store's
  numbers and the recent orders. The state switch in the address decides which of those the
  seller sees.
*/
export default async function VendorOverviewScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorOverviewSearchParams;
}) {
  await requireStoreOwner(locale);
  const scenario = getMockScenario(await searchParams);
  const outcome = await loadOverview(scenario);

  if (!outcome.ok) {
    return <VendorOverviewFailure title={getTranslations(locale, "vendorOverview").failed.title} />;
  }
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
      {/* A store that never had an order would only show zeros. */}
      {overview.recent_orders.length > 0 && (
        <Suspense fallback={<VendorOverviewNumbersLoading locale={locale} />}>
          <VendorOverviewNumbers locale={locale} scenario={scenario} />
        </Suspense>
      )}
      <VendorOverviewOrders locale={locale} orders={overview.recent_orders} />
    </>
  );
}
