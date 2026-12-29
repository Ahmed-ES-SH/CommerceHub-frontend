import { Suspense } from "react";
import VendorOverviewAttention from "@/app/components/vendorDashboard/vendor/VendorOverviewAttention";
import VendorOverviewBalance from "@/app/components/vendorDashboard/vendor/VendorOverviewBalance";
import VendorOverviewFailure from "@/app/components/vendorDashboard/vendor/VendorOverviewFailure";
import VendorOverviewHeading from "@/app/components/vendorDashboard/vendor/VendorOverviewHeading";
import VendorOverviewNumbers from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbers";
import VendorOverviewNumbersLoading from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbersLoading";
import VendorOverviewOrders from "@/app/components/vendorDashboard/vendor/VendorOverviewOrders";
import VendorOverviewSetup from "@/app/components/vendorDashboard/vendor/VendorOverviewSetup";
import { loadVendorOverview } from "@/app/helpers/dashboard/loadVendorOverview";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The seller's Overview (build notes 04): the day, the order that waits to be
  packed, the steps a store takes before it opens, the balance, the store's
  numbers and the recent orders. A failed read shows the error panel, never a
  zero or an empty list.
*/
export default async function VendorOverviewScreen({ locale }: { locale: Locale }) {
  await requireStoreOwner(locale);
  const outcome = await loadVendorOverview(locale);

  if (!outcome.ok) {
    return <VendorOverviewFailure title={getTranslations(locale, "vendorOverview").failed.title} />;
  }
  const { overview } = outcome;

  return (
    <>
      <VendorOverviewHeading locale={locale} status={overview.store.status} today={overview.today} />
      <VendorOverviewAttention
        locale={locale}
        order={overview.next_to_prepare}
        count={overview.orders_to_prepare}
      />
      <VendorOverviewSetup locale={locale} setup={overview.setup} />
      <VendorOverviewBalance locale={locale} balance={overview.balance} />
      {/* A store that never had an order would only show zeros. */}
      {overview.orders_by_status.all > 0 && (
        <Suspense fallback={<VendorOverviewNumbersLoading locale={locale} />}>
          <VendorOverviewNumbers locale={locale} ordersByStatus={overview.orders_by_status} />
        </Suspense>
      )}
      <VendorOverviewOrders locale={locale} orders={overview.recent_orders} />
    </>
  );
}
