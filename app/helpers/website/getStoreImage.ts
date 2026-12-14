import { productsOf } from "@/app/helpers/website/catalogIndex";
import { isStoreOpen } from "@/app/helpers/website/isStoreOpen";
import type { ImageResource } from "@/app/lib/global/catalogTypes";

/**
 * GET /stores/{slug}/images/{key}: a product photo of the store, or null.
 * A store that cannot sell shows no photos of its goods (build notes 15).
 */
export async function getStoreImage(slug: string, key: string | null): Promise<ImageResource | null> {
  if (!key || !isStoreOpen(slug)) return null;
  // SWAP POINT: the API checks that the key belongs to one of the store's photos.
  for (const product of productsOf(slug)) {
    const image = product.images.find((candidate) => candidate.id === key);
    if (image) return image;
  }
  return null;
}
