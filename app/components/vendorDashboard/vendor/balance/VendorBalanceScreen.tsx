import VendorBalanceAvailable from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAvailable";
import VendorBalanceExample from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceExample";
import VendorBalanceFailure from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceFailure";
import VendorBalanceHeading from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceHeading";
import VendorBalanceHistory from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceHistory";
import VendorBalanceNewStore from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceNewStore";
import VendorBalancePayouts from "@/app/components/vendorDashboard/vendor/balance/VendorBalancePayouts";
import VendorBalancePending from "@/app/components/vendorDashboard/vendor/balance/VendorBalancePending";
import VendorBalanceSum from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceSum";
import { getVendorStore } from "@/app/helpers/dashboard/getVendorStore";
import { loadVendorBalancePage } from "@/app/helpers/dashboard/loadVendorBalancePage";
import { holdParts } from "@/app/helpers/dashboard/vendorBalanceView";
import { filterValue } from "@/app/helpers/dashboard/vendorIndex";
import { pageOfAddress } from "@/app/helpers/dashboard/vendorProductsView";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { vendorLedgerTypes } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

export type VendorBalanceSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's Balance (build notes 9). The type of the history and the page
  come from the address; a type the API does not know is no filter and a page
  that is not a number is page 1. The state switch (?mock=) picks the sample
  state. A store with no sales yet, or still waiting for review, sees the
  two figures, one panel and the example, because everything else would be empty.
*/
export default async function VendorBalanceScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorBalanceSearchParams;
}) {
  const params = await searchParams;
  const scenario = getMockScenario(params);
  const type = filterValue(firstValue(params.type), vendorLedgerTypes);
  const page = pageOfAddress(firstValue(params.page));
  const store = getVendorStore(params);

  const outcome = await loadVendorBalancePage({ type: type ?? undefined, page }, scenario);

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

  return (
    <>
      <VendorBalanceHeading locale={locale} storeName={store.name} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <VendorBalanceAvailable
          locale={locale}
          availableCents={summary.balance.available_cents}
          owed={owed}
        />
        <VendorBalancePending
          locale={locale}
          pendingCents={summary.balance.pending_cents}
          hasHold={summary.has_hold}
          parts={holdParts(summary)}
        />
      </div>

      {isNewStore ? (
        <>
          <VendorBalanceNewStore locale={locale} />
          {summary.example_sale && (
            <VendorBalanceExample locale={locale} sale={summary.example_sale} isExample />
          )}
        </>
      ) : (
        <>
          <VendorBalanceSum locale={locale} totals={summary.totals} />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {summary.example_sale && (
              <VendorBalanceExample locale={locale} sale={summary.example_sale} isExample={false} />
            )}
            <VendorBalancePayouts
              locale={locale}
              payouts={summary.payouts}
              paidOutCents={summary.totals.paid_out_cents}
              scenario={scenario}
            />
          </div>
          <VendorBalanceHistory locale={locale} history={history} type={type} scenario={scenario} />
        </>
      )}
    </>
  );
}
