import { redirect } from "next/navigation";
import FreshVisit from "@/app/components/global/FreshVisit";
import VendorSubscribersBoard from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersBoard";
import VendorSubscribersFailure from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersFailure";
import VendorSubscribersHeading from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersHeading";
import { getVendorSubscribers } from "@/app/helpers/dashboard/getVendorSubscribers";
import { subscribersAddress } from "@/app/helpers/dashboard/vendorSubscribersView";
import { redirectToSignIn, requireStoreOwner } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export type VendorSubscribersSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's newsletter subscribers (build notes 21). The search word and
  the page come from the address.
*/
export default async function VendorSubscribersScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorSubscribersSearchParams;
}) {
  const me = await requireStoreOwner(locale);
  const { q, page } = subscribersAddress(await searchParams);
  const result = await getVendorSubscribers({ q, page }, locale);
  if (result.kind === "signedOut") return redirectToSignIn(locale);
  // Deleted since the sign-in data above was read.
  if (result.kind === "noStore") redirect(routes.vendor.createStore(locale));

  if (result.kind === "unavailable") {
    return (
      <>
        <VendorSubscribersHeading locale={locale} storeName={me.store.name} latestAt={null} />
        <VendorSubscribersFailure />
      </>
    );
  }

  return (
    <FreshVisit>
      <VendorSubscribersBoard
        locale={locale}
        list={result.list}
        q={q}
        store={result.store}
        storeStatus={result.status}
        newsletter={result.newsletter}
      />
    </FreshVisit>
  );
}
