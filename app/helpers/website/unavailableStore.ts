import type { StoreCard, UnavailableStore } from "@/app/lib/global/catalogTypes";

/**
 * What the public sees of a store that is not open (one place for the
 * rule).
 *
 * A suspended store was open and is shut now: it answers
 * { unavailable: true, store }, so the storefront and its product pages
 * show Store unavailable and never the store's own goods.
 *
 * A store that waits for review or was rejected was never open to the
 * public: it answers null, like an address that doesn't exist, so nothing
 * gives its name away.
 */
export function unavailableStore(
  store: Pick<StoreCard, "slug" | "name" | "status">,
): UnavailableStore | null {
  if (store.status !== "suspended") return null;
  return { unavailable: true, store: { slug: store.slug, name: store.name } };
}

/**
 * Whether the store was never open to the public: a store that waits for
 * review or was rejected. The helpers answer null for it, so the page calls
 * notFound() and the address looks like one that doesn't exist.
 */
export function isStoreHidden(store: Pick<StoreCard, "status">): boolean {
  // Anything that is neither open nor suspended never stood on the street.
  return store.status !== "active" && store.status !== "suspended";
}
