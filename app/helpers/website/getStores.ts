import { cacheTag } from "next/cache";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { apiStoresPageSchema } from "@/app/lib/website/catalogSchemas";
import { cacheCatalogue, cacheCatalogueFailure } from "@/app/helpers/website/catalogCache";
import { toStoreCard } from "@/app/helpers/website/catalogMappers";
import { pageNumber } from "@/app/helpers/website/catalogPage";
import type { StoreList } from "@/app/lib/global/catalogTypes";

const NO_STORES: StoreList = {
  data: [],
  meta: { current_page: 1, last_page: 1, per_page: 0, total: 0, all_total: 0 },
};

/**
 * GET /stores?category=&page=: the open stores, in street order. Null when the
 * list couldn't be read. It never throws, because pages that only show a few
 * stores beside their own content must stand without them.
 */
export async function getStores(
  options: { category?: string | null; page?: number } = {},
): Promise<StoreList | null> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const query = new URLSearchParams({ page: String(pageNumber(options.page ?? 1)) });
  if (options.category) query.set("category", options.category);
  const answer = await callLaravel(
    { method: "GET", path: `/api/stores?${query.toString()}` },
    apiStoresPageSchema,
  );
  if (answer.kind === "ok") {
    cacheCatalogue();
    return { data: answer.data.data.map(toStoreCard), meta: answer.data.meta };
  }
  // A badly written category address is refused, and no store is in it.
  if (answer.kind === "refused" && answer.status === 422) {
    cacheCatalogue();
    return NO_STORES;
  }
  cacheCatalogueFailure();
  return null;
}
