import FreshVisit from "@/app/components/global/FreshVisit";
import VendorSubscribersBoard from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersBoard";
import VendorSubscribersFailure from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersFailure";
import VendorSubscribersHeading from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersHeading";
import { getVendorStore } from "@/app/helpers/dashboard/getVendorStore";
import { getVendorSubscribers } from "@/app/helpers/dashboard/getVendorSubscribers";
import { subscribersAddress } from "@/app/helpers/dashboard/vendorSubscribersView";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type VendorSubscribersSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's newsletter subscribers (build notes 21). The search word and
  the page come from the address, and the state switch (?mock=) picks the
  sample state.
*/
export default async function VendorSubscribersScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorSubscribersSearchParams;
}) {
  await requireStoreOwner(locale);
  const params = await searchParams;
  const scenario = getMockScenario(params);
  const { q, page } = subscribersAddress(params);
  const store = getVendorStore(params);
  const outcome = await getVendorSubscribers({ q: q || undefined, page }, scenario);

  if (!outcome.ok) {
    return (
      <>
        <VendorSubscribersHeading locale={locale} storeName={store.name} latestAt={null} />
        <VendorSubscribersFailure />
      </>
    );
  }

  return (
    <FreshVisit>
      <VendorSubscribersBoard
        locale={locale}
        list={outcome.list}
        q={q}
        storeStatus={store.status}
        scenario={scenario}
      />
    </FreshVisit>
  );
}
