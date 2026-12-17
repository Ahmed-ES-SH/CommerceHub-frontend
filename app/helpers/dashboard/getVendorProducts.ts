import {
  filterValue,
  matchesTerm,
  toProductSummary,
  vendorPage,
} from "@/app/helpers/dashboard/vendorIndex";
import {
  knownSort,
  sortedProducts,
} from "@/app/helpers/dashboard/vendorProductSort";
import {
  productStatusFilters,
  type ProductCounts,
  type ProductListStatus,
} from "@/app/helpers/dashboard/vendorProductsView";
import { copperKettleProducts } from "@/app/lib/dashboard/mockData/copperKettleProducts";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { VendorProduct, VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Paginated } from "@/app/lib/global/catalogTypes";

/*
  The seller's products (build notes 5): the list with its filters, and one
  product for the form.
*/

export type VendorProductFilters = {
  status?: string;
  q?: string;
  sort?: string;
  page?: number;
};

export type VendorProductList = Paginated<VendorProductSummary> & {
  /** How many products each filter holds, for the filter row. */
  counts: ProductCounts;
};

/** Whether a product answers the status filter of the address. */
function matchesStatus(product: VendorProduct, status: ProductListStatus | null): boolean {
  if (!status) return true;
  if (status === "low_stock") return toProductSummary(product).low_stock;
  if (status === "sold_out") return toProductSummary(product).sold_out;
  return product.status === status;
}

/** How many products each filter holds, for the filter row. */
function productCounts(summaries: VendorProductSummary[]): ProductCounts {
  const counts: ProductCounts = {
    all: summaries.length,
    active: 0,
    draft: 0,
    archived: 0,
    low_stock: 0,
    sold_out: 0,
  };
  for (const product of summaries) {
    counts[product.status] += 1;
    if (product.low_stock) counts.low_stock += 1;
    if (product.sold_out) counts.sold_out += 1;
  }
  return counts;
}

/** GET /vendor/products: the products of the store, filtered, sorted and paged. */
export async function getVendorProducts(
  filters: VendorProductFilters,
  scenario: string,
): Promise<VendorProductList> {
  // A brand new store has no products yet; a waiting store may have added
  // some while the review runs (vendorStates.ts).
  const storeProducts = vendorState(scenario).has_products ? copperKettleProducts() : [];
  const products = scenario === "empty" ? [] : storeProducts;
  const status = filterValue(filters.status, productStatusFilters);
  const term = filters.q ?? "";
  const matched =
    scenario === "no-results"
      ? []
      : products.filter(
          (product) => matchesStatus(product, status) && matchesTerm(product, term),
        );
  const sort = knownSort(filters.sort ?? "");
  const summaries = sortedProducts(matched.map(toProductSummary), sort);

  return {
    ...vendorPage(summaries, filters.page),
    counts: productCounts(products.map(toProductSummary)),
  };
}
