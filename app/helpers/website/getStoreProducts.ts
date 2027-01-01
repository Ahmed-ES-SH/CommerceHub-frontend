import { cacheTag } from "next/cache";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { apiStoreProductsSchema } from "@/app/lib/website/catalogSchemas";
import { cacheCatalogue } from "@/app/helpers/website/catalogCache";
import { catalogueUnread, classifyRefusal } from "@/app/helpers/website/catalogRefusal";
import { toProductCard } from "@/app/helpers/website/catalogMappers";
import { pageNumber } from "@/app/helpers/website/catalogPage";
import type { Paginated, ProductCard } from "@/app/lib/global/catalogTypes";
import { UNSUBSCRIBE_SHELF_SIZE } from "@/app/lib/website/unsubscribe";

/**
 * GET /stores/{slug}/products: null when the store does not exist and when it
 * cannot sell: its goods are not shown (build notes 15). Without a usable
 * answer it throws.
 */
export async function getStoreProducts(
  slug: string,
  page = 1,
): Promise<Paginated<ProductCard> | null> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const answer = await callLaravel(
    {
      method: "GET",
      path: `/api/stores/${encodeURIComponent(slug)}/products?page=${pageNumber(page)}`,
    },
    apiStoreProductsSchema,
  );
  if (answer.kind === "ok") {
    cacheCatalogue();
    return {
      data: answer.data.data.map(toProductCard),
      meta: answer.data.meta,
    };
  }
  if (answer.kind === "refused") {
    const refusal = classifyRefusal(answer.status, answer.error);
    if (refusal.kind === "store-unavailable" || refusal.kind === "not-found") {
      cacheCatalogue();
      return null;
    }
  }
  throw catalogueUnread();
}

/**
 * The first four goods that can be bought on the store's unsubscribe shelf
 * (build notes 21). A failed read leaves the shelf empty: the page must still
 * unsubscribe.
 */
export async function shelfProducts(storeSlug: string): Promise<ProductCard[]> {
  const page = await getStoreProducts(storeSlug).catch(() => null);
  return (page?.data ?? [])
    .filter((product) => product.default_variant_id !== null)
    .slice(0, UNSUBSCRIBE_SHELF_SIZE);
}
