import { cacheTag } from "next/cache";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { apiStoresPageSchema } from "@/app/lib/website/catalogSchemas";
import { cacheCatalogue, cacheCatalogueFailure } from "@/app/helpers/website/catalogCache";
import { toStoreCard } from "@/app/helpers/website/catalogMappers";
import { emptyPage, pageNumber } from "@/app/helpers/website/catalogPage";
import type { Paginated, StoreCard } from "@/app/lib/global/catalogTypes";

/** GET /stores: every approved store, in street order. */
export async function getStores(page = 1): Promise<Paginated<StoreCard>> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const answer = await callLaravel(
    { method: "GET", path: `/api/stores?page=${pageNumber(page)}` },
    apiStoresPageSchema,
  );
  if (answer.kind !== "ok") {
    cacheCatalogueFailure();
    return emptyPage();
  }
  cacheCatalogue();
  return {
    data: answer.data.data.map(toStoreCard),
    meta: answer.data.meta,
  };
}
