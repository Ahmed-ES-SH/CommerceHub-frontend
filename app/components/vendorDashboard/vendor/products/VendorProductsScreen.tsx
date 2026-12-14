import VendorProductsFailure from "@/app/components/vendorDashboard/vendor/products/VendorProductsFailure";
import VendorProductsHeading from "@/app/components/vendorDashboard/vendor/products/VendorProductsHeading";
import VendorProductsPanel from "@/app/components/vendorDashboard/vendor/products/VendorProductsPanel";
import { getVendorStore } from "@/app/helpers/dashboard/getVendorStore";
import { loadVendorProductsPage } from "@/app/helpers/dashboard/loadVendorProductsPage";
import { knownStatus, pageOfAddress } from "@/app/helpers/dashboard/vendorProductsView";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

export type VendorProductsSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's products (build notes 5). The filter, the search word and the
  page come from the address; a status the API does not know is no filter
  and a page that is not a number is page 1. The state switch in the
  address (?mock=) picks the sample state.
*/
export default async function VendorProductsScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorProductsSearchParams;
}) {
  const params = await searchParams;
  const scenario = getMockScenario(params);
  const status = knownStatus(firstValue(params.status));
  const q = firstValue(params.q).trim();
  const page = pageOfAddress(firstValue(params.page));

  const store = getVendorStore(params);
  const outcome = await loadVendorProductsPage({ status: status ?? undefined, q, page }, scenario);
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
        key={`${status}|${q}|${page}|${scenario}`}
        locale={locale}
        list={outcome.list}
        status={status}
        q={q}
        storeSlug={store.slug}
        readOnly={store.status === "suspended"}
        categoryNames={categoryNames}
        scenario={scenario}
      />
    </>
  );
}
