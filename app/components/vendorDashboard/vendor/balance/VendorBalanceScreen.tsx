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
import { loadVendorBalance } from "@/app/helpers/dashboard/loadVendorBalance";
import { balanceAddress, releaseDays } from "@/app/helpers/dashboard/vendorBalanceView";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";

export type VendorBalanceSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's Balance (build notes 9). The type, sort and page of the history
  come from the address; a type or sort the API does not know is the default,
  and a page that is not a number is page 1. A store with an empty history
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
  const { store } = await requireStoreOwner(locale);
  const address = balanceAddress(await searchParams);
  const outcome = await loadVendorBalance(address);

  if (!outcome.ok) {
    return (
      <>
        <VendorBalanceHeading locale={locale} storeName={store.name} />
        <VendorBalanceFailure />
      </>
    );
  }

  const { summary, history, payouts } = outcome;
  const { sale, refund, payout } = history.counts;
  const hasNoHistory = sale + refund + payout === 0;
  const hasHold = summary.pending_cents > 0;
  const days = releaseDays(summary);
  const owing = summary.available_cents < 0;

  return (
    <>
      <VendorBalanceHeading locale={locale} storeName={store.name} />
      <div className="flex flex-col gap-4">
        {owing ? (
          <div className="flex flex-col gap-4">
            <VendorBalanceOwed
              locale={locale}
              availableCents={summary.available_cents}
              owed={summary.owed_refunds}
            />
            <VendorBalancePending
              locale={locale}
              pendingCents={summary.pending_cents}
              hasHold={hasHold}
              days={days}
            />
          </div>
        ) : (
          <VendorBalanceMoneyStrip
            locale={locale}
            availableCents={summary.available_cents}
            pendingCents={summary.pending_cents}
            hasHold={hasHold}
            days={days}
          />
        )}

        {hasNoHistory ? (
          <>
            <VendorBalanceNewStore locale={locale} />
            <VendorBalanceExample locale={locale} />
          </>
        ) : (
          <>
            <div className="overflow-hidden rounded-2xl border border-kerb-line bg-canvas-white">
              <VendorBalanceSumPanel locale={locale} totals={summary.totals} />
              <VendorBalancePayoutsPanel
                locale={locale}
                totals={summary.totals}
                payouts={payouts}
                className="border-t border-kerb-line"
              />
            </div>
            <VendorBalanceHistory
              locale={locale}
              history={history}
              type={address.type}
              sort={address.sort}
            />
          </>
        )}
      </div>
    </>
  );
}
