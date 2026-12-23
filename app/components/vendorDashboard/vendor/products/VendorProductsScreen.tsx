import VendorProductsFailure from "@/app/components/vendorDashboard/vendor/products/VendorProductsFailure";
import VendorProductsHeading from "@/app/components/vendorDashboard/vendor/products/VendorProductsHeading";
import VendorProductsPanel from "@/app/components/vendorDashboard/vendor/products/VendorProductsPanel";
import { getSampleStore } from "@/app/helpers/dashboard/getSampleStore";
import { loadVendorProductsPage } from "@/app/helpers/dashboard/loadVendorProductsPage";
import { knownSort } from "@/app/helpers/dashboard/vendorProductSort";
import { knownStatus, pageOfAddress } from "@/app/helpers/dashboard/vendorProductsView";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

export type VendorProductsSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's products (build notes 5). The filter, the search word, the sort
  and the page come from the address; a value the API does not know falls back
  to no filter, no sort or page 1. The state switch in the address (?mock=)
  picks the sample state.
*/
export default async function VendorProductsScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorProductsSearchParams;
}) {
  await requireStoreOwner(locale);
  const params = await searchParams;
  const scenario = getMockScenario(params);
  const status = knownStatus(firstValue(params.status));
  const q = firstValue(params.q).trim();
  const sort = knownSort(firstValue(params.sort));
  const page = pageOfAddress(firstValue(params.page));

  const store = getSampleStore(params);
  const outcome = await loadVendorProductsPage(
    { status: status ?? undefined, q, sort: sort ?? undefined, page },
    scenario,
  );
  const categoryNames: Record<string, string> = getTranslations(locale, "storefront").categories;

  if (!outcome.ok) {
    return (
      <>
        <VendorProductsHeading locale={locale} suspended={store.status === "suspended"} noProducts={false} />
        <VendorProductsFailure />
      </>
    );
  }

  return (
    <>
      <VendorProductsHeading
        locale={locale}
        suspended={store.status === "suspended"}
        noProducts={outcome.list.counts.all === 0}
      />
      <VendorProductsPanel
        locale={locale}
        list={outcome.list}
        status={status}
        q={q}
        sort={sort}
        storeSlug={store.slug}
        readOnly={store.status === "suspended"}
        categoryNames={categoryNames}
        scenario={scenario}
      />
    </>
  );
}
