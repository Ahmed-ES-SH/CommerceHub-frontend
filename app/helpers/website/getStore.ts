import { cacheTag } from "next/cache";
import { toDraftSections } from "@/app/helpers/global/storePageMappers";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { apiStorefrontSchema } from "@/app/lib/website/catalogSchemas";
import { cacheCatalogue } from "@/app/helpers/website/catalogCache";
import { catalogueUnread, classifyRefusal } from "@/app/helpers/website/catalogRefusal";
import { toStoreCard } from "@/app/helpers/website/catalogMappers";
import { PLACEHOLDER_SLUG } from "@/app/lib/website/placeholderSlug";
import type { Storefront, UnavailableStore } from "@/app/lib/global/catalogTypes";

/**
 * GET /stores/{slug}: the store and its published landing page, or null (404).
 * A store that cannot sell answers 404 STORE_UNAVAILABLE, which becomes
 * { unavailable: true, store } so the page shows Store unavailable.
 * Without a usable answer it throws.
 */
export async function getStore(slug: string): Promise<Storefront | UnavailableStore | null> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  // The build's stand-in address names no store, and the API may be down then.
  if (slug === PLACEHOLDER_SLUG) {
    cacheCatalogue();
    return null;
  }
  const answer = await callLaravel(
    { method: "GET", path: `/api/stores/${encodeURIComponent(slug)}` },
    apiStorefrontSchema,
  );
  if (answer.kind === "ok") {
    cacheCatalogue();
    const { store, page } = answer.data.data;
    return {
      store: toStoreCard(store),
      page: { sections: toDraftSections(page.sections), published_at: page.published_at },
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
  throw catalogueUnread();
}
