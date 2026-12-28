import { cacheTag } from "next/cache";
import { cacheCatalogue, cacheCatalogueFailure } from "@/app/helpers/website/catalogCache";
import { classifyRefusal } from "@/app/helpers/website/catalogRefusal";
import { toStorePageData } from "@/app/helpers/website/toStorePageData";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { callLaravel } from "@/app/lib/global/laravelApi";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";
import { apiPageDataAnswerSchema } from "@/app/lib/website/catalogSchemas";

const NOTHING: StorePageData = { products: [], categories: [], photos: [] };

/**
 * GET /stores/{slug}/page-data: everything the store's landing page sections
 * read. A store that cannot sell shows none of its goods (build notes 15), so
 * each list is empty, as after a failed read.
 */
export async function getStorePageData(slug: string): Promise<StorePageData> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const answer = await callLaravel(
    { method: "GET", path: `/api/stores/${encodeURIComponent(slug)}/page-data` },
    apiPageDataAnswerSchema,
  );
  if (answer.kind === "ok") {
    cacheCatalogue();
    return toStorePageData(answer.data.data);
  }
  if (answer.kind === "refused" && classifyRefusal(answer.status, answer.error).kind !== "failure") {
    cacheCatalogue();
    return NOTHING;
  }
  cacheCatalogueFailure();
  return NOTHING;
}
