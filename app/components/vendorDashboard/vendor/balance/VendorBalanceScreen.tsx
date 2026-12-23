import VendorBalanceExample from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceExample";
import VendorBalanceFailure from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceFailure";
import VendorBalanceHeading from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceHeading";
import VendorBalanceHistory from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceHistory";
import VendorBalanceMoneyStrip from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceMoneyStrip";
import VendorBalanceNewStore from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceNewStore";
import VendorBalanceOwed from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceOwed";
import VendorBalancePayoutsPanel from "@/app/components/vendorDashboard/vendor/balance/VendorBalancePayoutsPanel";
import VendorBalancePending from "@/app/components/vendorDashboard/vendor/balance/VendorBalancePending";
import VendorBalanceSumPanel from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceSumPanel";
import { getSampleStore } from "@/app/helpers/dashboard/getSampleStore";
import { loadVendorBalancePage } from "@/app/helpers/dashboard/loadVendorBalancePage";
import { balanceSorts, releaseDays } from "@/app/helpers/dashboard/vendorBalanceView";
import { filterValue } from "@/app/helpers/dashboard/vendorIndex";
import { pageOfAddress } from "@/app/helpers/dashboard/vendorProductsView";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { vendorLedgerTypes } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

export type VendorBalanceSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's Balance (build notes 9). The type, sort and page of the history
  come from the address; a type or sort the API does not know is the default,
  and a page that is not a number is page 1. The state switch (?mock=) picks
  the sample state. A store with no sales yet, or still waiting for review,
  sees the two figures, one panel and the example, because everything else
  would be empty.
*/
export default async function VendorBalanceScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorBalanceSearchParams;
}) {
  await requireStoreOwner(locale);
  const params = await searchParams;
  const scenario = getMockScenario(params);
  const type = filterValue(firstValue(params.type), vendorLedgerTypes);
  const sort = filterValue(firstValue(params.sort), balanceSorts);
  const page = pageOfAddress(firstValue(params.page));
  const store = getSampleStore(params);

  const outcome = await loadVendorBalancePage(
    { type: type ?? undefined, sort: sort ?? undefined, page },
    scenario,
  );

  if (!outcome.ok) {
    return (
      <>
        <VendorBalanceHeading locale={locale} storeName={store.name} />
        <VendorBalanceFailure />
      </>
    );
  }

  const { summary, history, owed } = outcome;
  const isNewStore = summary.totals.orders_count === 0 && summary.payouts.length === 0;
  const days = releaseDays(summary);
  const owing = summary.balance.available_cents < 0;

  return (
    <>
      <VendorBalanceHeading locale={locale} storeName={store.name} />
      <div className="flex flex-col gap-4">
        {owing ? (
          <div className="flex flex-col gap-4">
            <VendorBalanceOwed
              locale={locale}
              availableCents={summary.balance.available_cents}
              owed={owed}
            />
            <VendorBalancePending
              locale={locale}
              pendingCents={summary.balance.pending_cents}
              hasHold={summary.has_hold}
              days={days}
            />
          </div>
        ) : (
          <VendorBalanceMoneyStrip
            locale={locale}
            availableCents={summary.balance.available_cents}
            pendingCents={summary.balance.pending_cents}
            hasHold={summary.has_hold}
            days={days}
          />
        )}

        {isNewStore ? (
          <>
            <VendorBalanceNewStore locale={locale} />
            {summary.example_sale && (
              <VendorBalanceExample locale={locale} sale={summary.example_sale} />
            )}
          </>
        ) : (
          <>
            <div className="overflow-hidden rounded-2xl border border-kerb-line bg-canvas-white">
              <VendorBalanceSumPanel locale={locale} totals={summary.totals} />
              <VendorBalancePayoutsPanel
                locale={locale}
                totals={summary.totals}
                payouts={summary.payouts}
                scenario={scenario}
                className="border-t border-kerb-line"
              />
            </div>
            <VendorBalanceHistory
              locale={locale}
              history={history}
              type={type}
              sort={sort}
              scenario={scenario}
            />
          </>
        )}
      </div>
    </>
  );
}
