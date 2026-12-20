import FreshVisit from "@/app/components/global/FreshVisit";
import VendorCouponsBoard from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsBoard";
import VendorCouponsFailure from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsFailure";
import VendorCouponsHeading from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsHeading";
import { getVendorCoupons } from "@/app/helpers/dashboard/getVendorCoupons";
import { getVendorStore } from "@/app/helpers/dashboard/getVendorStore";
import { pageOfAddress } from "@/app/helpers/dashboard/vendorProductsView";
import {
  knownCouponSort,
  knownCouponStatus,
} from "@/app/helpers/dashboard/vendorCouponsView";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type VendorCouponsSearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

/*
  The seller's coupons (build notes 20). The filter, search word, sort and
  page come from the address; unknown values fall back to all, newest first
  and page 1. The state switch (?mock=) picks the sample state.
*/
export default async function VendorCouponsScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorCouponsSearchParams;
}) {
  await requireStoreOwner(locale);
  const params = await searchParams;
  const scenario = getMockScenario(params);
  const status = knownCouponStatus(firstValue(params.status));
  const q = firstValue(params.q).trim();
  const sort = knownCouponSort(firstValue(params.sort));
  const page = pageOfAddress(firstValue(params.page));
  const store = getVendorStore(params);
  const outcome = await getVendorCoupons(
    { status: status ?? undefined, q, sort: sort ?? undefined, page },
    scenario,
  );

  return (
    <>
      <VendorCouponsHeading
        locale={locale}
        store={store}
        noCoupons={outcome.ok && outcome.list.total_all === 0}
      />
      {outcome.ok ? (
        <FreshVisit>
          <VendorCouponsBoard
            locale={locale}
            list={outcome.list}
            status={status}
            q={q}
            sort={sort}
            storeStatus={store.status}
            scenario={scenario}
          />
        </FreshVisit>
      ) : (
        <VendorCouponsFailure />
      )}
    </>
  );
}
