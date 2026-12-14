import { storeBySlug } from "@/app/helpers/website/catalogIndex";
import { isStoreHidden, unavailableStore } from "@/app/helpers/website/unavailableStore";
import { storePages } from "@/app/lib/global/mockData/storePages";
import type { Storefront, UnavailableStore } from "@/app/lib/global/catalogTypes";

/**
 * GET /stores/{slug}: the store and its published landing page, or null (404).
 * A suspended store answers { unavailable: true, store } instead: the page
 * shows Store unavailable and never the store's own goods. A store that
 * waits for review or was rejected answers null, like an address that
 * doesn't exist, so nothing gives its name away.
 */
export async function getStore(slug: string): Promise<Storefront | UnavailableStore | null> {
  const store = storeBySlug.get(slug);
  if (!store) return null;
  if (isStoreHidden(store)) return null;
  const unavailable = unavailableStore(store);
  if (unavailable) return unavailable;
  const page = storePages[slug];
  return {
    store,
    page: { sections: page?.sections ?? [], published_at: page?.published_at ?? null },
  };
}
