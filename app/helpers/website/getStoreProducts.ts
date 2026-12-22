import { cacheTag } from "next/cache";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { apiStoreProductsSchema } from "@/app/lib/website/catalogSchemas";
import { cacheCatalogue, cacheCatalogueFailure } from "@/app/helpers/website/catalogCache";
import { classifyRefusal } from "@/app/helpers/website/catalogRefusal";
import { toProductCard } from "@/app/helpers/website/catalogMappers";
import { emptyPage, pageNumber } from "@/app/helpers/website/catalogPage";
import type { Paginated, ProductCard } from "@/app/lib/global/catalogTypes";
import { UNSUBSCRIBE_SHELF_SIZE } from "@/app/lib/website/unsubscribe";

/**
 * GET /stores/{slug}/products?category=: null when the store does not exist
 * and when it cannot sell: its goods are not shown (build notes 15).
 */
export async function getStoreProducts(
  slug: string,
  options: { category?: string; page?: number } = {},
): Promise<Paginated<ProductCard> | null> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const query = new URLSearchParams({ page: String(pageNumber(options.page ?? 1)) });
  if (options.category) query.set("category", options.category);
  const answer = await callLaravel(
    {
      method: "GET",
      path: `/api/stores/${encodeURIComponent(slug)}/products?${query.toString()}`,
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
  cacheCatalogueFailure();
  return emptyPage();
}

/** The first four goods that can be bought on the store's unsubscribe shelf (build notes 21). */
export async function shelfProducts(storeSlug: string): Promise<ProductCard[]> {
  const page = await getStoreProducts(storeSlug);
  return (page?.data ?? [])
    .filter((product) => product.default_variant_id !== null)
    .slice(0, UNSUBSCRIBE_SHELF_SIZE);
}
