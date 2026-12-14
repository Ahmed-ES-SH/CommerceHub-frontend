import {
  filterValue,
  matchesTerm,
  toProductSummary,
  vendorPage,
} from "@/app/helpers/dashboard/vendorIndex";
import { shelfFlags, shiftShelf, type ShelfFlags } from "@/app/helpers/dashboard/vendorStock";
import { copperKettleProducts } from "@/app/lib/dashboard/mockData/copperKettleProducts";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import {
  vendorProductStatuses,
  type VendorProduct,
  type VendorProductStatus,
  type VendorProductSummary,
} from "@/app/lib/dashboard/vendorTypes";
import type { Paginated } from "@/app/lib/global/catalogTypes";

/*
  The seller's products (build notes 5): the list with its filters, and one
  product for the form.
*/

export type VendorProductFilters = { status?: string; q?: string; page?: number };

export type VendorProductList = Paginated<VendorProductSummary> & {
  /** How many products each filter holds, for the filter row. */
  counts: Record<VendorProductStatus | "all", number>;
  /** The four numbers above the filters, for the whole store whatever the filter or page. */
  shelf: ShelfFlags;
};

/** The products that answer the filters of the address. */
function matchedProducts(
  products: VendorProduct[],
  status: VendorProductStatus | null,
  term: string,
): VendorProduct[] {
  return products.filter((product) => {
    if (status && product.status !== status) return false;
    return matchesTerm(product, term);
  });
}

/** How many products each filter holds, for the filter row. */
function productCounts(products: VendorProduct[]): VendorProductList["counts"] {
  return {
    all: products.length,
    active: products.filter((product) => product.status === "active").length,
    draft: products.filter((product) => product.status === "draft").length,
    archived: products.filter((product) => product.status === "archived").length,
  };
}

/** On sale, low in stock, sold out and drafts, over every product of the store. */
function shelfNumbers(products: VendorProduct[]): ShelfFlags {
  const none: ShelfFlags = { on_sale: 0, low: 0, sold_out: 0, drafts: 0 };
  return products.reduce(
    (total, product) => shiftShelf(total, shelfFlags(toProductSummary(product)), 1),
    none,
  );
}

/** GET /vendor/products: the products of the store, filtered and paged. */
export async function getVendorProducts(
  filters: VendorProductFilters,
  scenario: string,
): Promise<VendorProductList> {
  // A brand new store has no products yet; a waiting store may have added
  // some while the review runs (vendorStates.ts).
  const storeProducts = vendorState(scenario).has_products ? copperKettleProducts() : [];
  const products = scenario === "empty" ? [] : storeProducts;
  const status = filterValue(filters.status, vendorProductStatuses);
  const term = filters.q ?? "";
  const matched =
    scenario === "no-results" ? [] : matchedProducts(products, status, term);

  return {
    ...vendorPage(matched.map(toProductSummary), filters.page),
    counts: productCounts(products),
    shelf: shelfNumbers(products),
  };
}
