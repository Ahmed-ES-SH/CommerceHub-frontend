import "server-only";
import { readPrivatePage } from "@/app/helpers/dashboard/readPrivateApi";
import { toVendorProductSummary } from "@/app/helpers/dashboard/vendorProductMappers";
import { knownSort } from "@/app/helpers/dashboard/vendorProductSort";
import { knownStatus } from "@/app/helpers/dashboard/vendorProductsView";
import { getCategories } from "@/app/helpers/website/getCategories";
import { LIST_PER_PAGE } from "@/app/lib/dashboard/vendorConstants";
import { apiVendorProductListSchema } from "@/app/lib/dashboard/vendorProductSchemas";
import type {
  VendorProductFilters,
  VendorProductsPageResult,
} from "@/app/lib/dashboard/vendorTypes";

/*
  The seller's product list (contracts/vendor.md, Product list). A list that
  can't be read answers { ok: false }, so it is never shown as "no products".
*/

/** The longest search the API takes. */
const SEARCH_MAX_LENGTH = 255;

/** The address's filters as the API's query. A value it doesn't know is left out. */
function listQuery({ status, q, sort, page = 1 }: VendorProductFilters): URLSearchParams {
  const query = new URLSearchParams({ page: String(page), per_page: String(LIST_PER_PAGE) });
  const filter = knownStatus(status ?? "");
  // The page's one filter row holds what the API takes as two parameters.
  if (filter === "low_stock") query.set("stock", "low");
  else if (filter === "sold_out") query.set("stock", "sold_out");
  else if (filter) query.set("status", filter);
  const order = knownSort(sort ?? "");
  if (order) query.set("sort", order);
  // Cut by characters, as the API counts them, so no character is split in two.
  const search = Array.from(q?.trim() ?? "").slice(0, SEARCH_MAX_LENGTH).join("");
  if (search) query.set("q", search);
  return query;
}

/** GET /vendor/products. A page past the end shows the last one. */
export async function getSellerProducts(
  filters: VendorProductFilters,
): Promise<VendorProductsPageResult> {
  const [list, categories] = await Promise.all([
    readPrivatePage("/api/vendor/products", listQuery(filters), apiVendorProductListSchema),
    getCategories(),
  ]);
  // Without the tree every row would look as if it had no category.
  if (!list || !categories) return { ok: false };

  const { counts, ...meta } = list.meta;
  const data = list.data.map((record) => toVendorProductSummary(record, categories));
  return { ok: true, list: { data, meta, counts } };
}
