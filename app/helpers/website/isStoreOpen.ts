import { storeBySlug } from "@/app/helpers/website/catalogIndex";

/**
 * Whether a store may sell. Only an active store can (data-model.md,
 * Store.status): a waiting, rejected or suspended store sells nothing. The
 * cart reads this to keep a closed store's items in the bag and turn its
 * checkout off.
 */
export function isStoreOpen(slug: string): boolean {
  const store = storeBySlug.get(slug);
  return store?.status === "active";
}
