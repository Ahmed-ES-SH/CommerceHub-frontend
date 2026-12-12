import { storeBySlug } from "@/app/helpers/website/catalogIndex";
import { storePages } from "@/app/lib/website/mockData/storePages";
import type { Storefront } from "@/app/lib/website/types";

/** GET /stores/{slug}: the store and its published landing page, or null (404). */
export async function getStore(slug: string): Promise<Storefront | null> {
  const store = storeBySlug.get(slug);
  if (!store) return null;
  const page = storePages[slug];
  return {
    store,
    page: { sections: page?.sections ?? [], published_at: page?.published_at ?? null },
  };
}
