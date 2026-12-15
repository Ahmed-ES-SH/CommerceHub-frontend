import FreshVisit from "@/app/components/global/FreshVisit";
import VendorCouponsBoard from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsBoard";
import VendorCouponsFailure from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsFailure";
import VendorCouponsHeading from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsHeading";
import { getVendorCoupons } from "@/app/helpers/dashboard/getVendorCoupons";
import { getVendorStore } from "@/app/helpers/dashboard/getVendorStore";
import { pageOfAddress } from "@/app/helpers/dashboard/vendorProductsView";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type VendorCouponsSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's coupons (build notes 20). The page number comes from the
  address, and the state switch (?mock=) picks the sample state. The board
  has a key made of both, so another page starts without old changes.
*/
export default async function VendorCouponsScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorCouponsSearchParams;
}) {
  const params = await searchParams;
  const scenario = getMockScenario(params);
  const page = pageOfAddress(firstValue(params.page));
  const store = getVendorStore(params);
  const outcome = await getVendorCoupons(page, scenario);

  return (
    <>
      <VendorCouponsHeading
        locale={locale}
        store={store}
        noCoupons={outcome.ok && outcome.list.meta.total === 0}
      />
      {outcome.ok ? (
        <FreshVisit>
          <VendorCouponsBoard
            key={`${page}|${scenario}`}
            locale={locale}
            list={outcome.list}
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
