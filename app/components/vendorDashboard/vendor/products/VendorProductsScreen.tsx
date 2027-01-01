import VendorProductsFailure from "@/app/components/vendorDashboard/vendor/products/VendorProductsFailure";
import VendorProductsHeading from "@/app/components/vendorDashboard/vendor/products/VendorProductsHeading";
import VendorProductsPanel from "@/app/components/vendorDashboard/vendor/products/VendorProductsPanel";
import { getSellerProducts } from "@/app/helpers/dashboard/getSellerProducts";
import { knownSort } from "@/app/helpers/dashboard/vendorProductSort";
import { knownStatus, pageOfAddress } from "@/app/helpers/dashboard/vendorProductsView";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { firstValue } from "@/app/helpers/global/firstValue";
import { categoryName } from "@/app/helpers/website/categoryName";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

export type VendorProductsSearchParams = Promise<Record<string, string | string[] | undefined>>;

/* The category names of the rows, by category id, in the page's language. */
function categoryNamesOf(products: VendorProductSummary[], locale: Locale): Record<string, string> {
  return Object.fromEntries(
    products.flatMap(({ category }) =>
      category ? [[category.id, categoryName(locale, category)] as const] : [],
    ),
  );
}

/*
  The seller's products (build notes 5). The filter, the search word, the sort
  and the page come from the address; a value the API does not know falls back
  to no filter, no sort or page 1.
*/
export default async function VendorProductsScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorProductsSearchParams;
}) {
  const { store, demo_role: demoRole } = await requireStoreOwner(locale);
  const params = await searchParams;
  const status = knownStatus(firstValue(params.status));
  const q = firstValue(params.q).trim();
  const sort = knownSort(firstValue(params.sort));
  const page = pageOfAddress(firstValue(params.page));
  const suspended = store.status === "suspended";

  const outcome = await getSellerProducts({
    status: status ?? undefined,
    q,
    sort: sort ?? undefined,
    page,
  });

  if (!outcome.ok) {
    return (
      <>
        <VendorProductsHeading locale={locale} suspended={suspended} noProducts={false} />
        <VendorProductsFailure />
      </>
    );
  }

  // The counts follow the search, so only without one does zero mean an empty shelf.
  const noProducts = !q && outcome.list.counts.all === 0;

  return (
    <>
      <VendorProductsHeading locale={locale} suspended={suspended} noProducts={noProducts} />
      <VendorProductsPanel
        locale={locale}
        list={outcome.list}
        status={status}
        q={q}
        sort={sort}
        storeId={store.id}
        storeSlug={store.slug}
        readOnly={suspended}
        storeOpen={store.status === "active"}
        demoSeller={demoRole === "vendor"}
        noProducts={noProducts}
        categoryNames={categoryNamesOf(outcome.list.data, locale)}
      />
    </>
  );
}
