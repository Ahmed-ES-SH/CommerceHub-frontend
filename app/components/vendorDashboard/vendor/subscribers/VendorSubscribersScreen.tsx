import FreshVisit from "@/app/components/global/FreshVisit";
import VendorSubscribersBoard from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersBoard";
import VendorSubscribersFailure from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersFailure";
import VendorSubscribersHeading from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersHeading";
import { getVendorStore } from "@/app/helpers/dashboard/getVendorStore";
import { getVendorSubscribers } from "@/app/helpers/dashboard/getVendorSubscribers";
import { pageOfAddress } from "@/app/helpers/dashboard/vendorProductsView";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type VendorSubscribersSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's newsletter subscribers (build notes 21). The page number comes
  from the address, and the state switch (?mock=) picks the sample state.
*/
export default async function VendorSubscribersScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorSubscribersSearchParams;
}) {
  const params = await searchParams;
  const scenario = getMockScenario(params);
  const page = pageOfAddress(firstValue(params.page));
  const store = getVendorStore(params);
  const outcome = await getVendorSubscribers(page, scenario);

  if (!outcome.ok) {
    return (
      <>
        <VendorSubscribersHeading storeName={store.name} />
        <VendorSubscribersFailure />
      </>
    );
  }

  return (
    <FreshVisit>
      <VendorSubscribersBoard
        locale={locale}
        list={outcome.list}
        storeStatus={store.status}
        scenario={scenario}
      />
    </FreshVisit>
  );
}
