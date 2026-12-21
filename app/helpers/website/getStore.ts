import { cacheTag } from "next/cache";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { apiStorefrontSchema } from "@/app/lib/website/catalogSchemas";
import { cacheCatalogue, cacheCatalogueFailure } from "@/app/helpers/website/catalogCache";
import { classifyRefusal } from "@/app/helpers/website/catalogRefusal";
import { toStoreCard } from "@/app/helpers/website/catalogMappers";
import { storePages } from "@/app/lib/global/mockData/storePages";
import type { Storefront, UnavailableStore } from "@/app/lib/global/catalogTypes";

/**
 * GET /stores/{slug}: the store and its published landing page, or null (404).
 * A store that cannot sell answers 404 STORE_UNAVAILABLE, which becomes
 * { unavailable: true, store } so the page shows Store unavailable. The
 * landing page builder is still sample data: page.sections comes from
 * mockData/storePages, not from the API's page.
 */
export async function getStore(slug: string): Promise<Storefront | UnavailableStore | null> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const answer = await callLaravel(
    { method: "GET", path: `/api/stores/${encodeURIComponent(slug)}` },
    apiStorefrontSchema,
  );
  if (answer.kind === "ok") {
    cacheCatalogue();
    const page = storePages[slug];
    return {
      store: toStoreCard(answer.data.data.store),
      page: { sections: page?.sections ?? [], published_at: page?.published_at ?? null },
    };
  }
  if (answer.kind === "refused") {
    const refusal = classifyRefusal(answer.status, answer.error);
    if (refusal.kind === "store-unavailable") {
      cacheCatalogue();
      return refusal.value;
    }
    if (refusal.kind === "not-found") {
      cacheCatalogue();
      return null;
    }
  }
  cacheCatalogueFailure();
  return null;
}
