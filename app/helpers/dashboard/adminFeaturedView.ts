import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type { AdminFeaturedData, AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import { HOME_FEATURED_LIMIT } from "@/app/lib/global/homeFeatured";

/** Why a featured product is not on the home page, or "shown". */
export type FeaturedVisibility = "shown" | "overLimit" | "storeSuspended" | "productArchived";

/** How many of the featured products belong to this product's store, and how many there are. */
export function storeFeaturedCount(featured: AdminFeaturedProduct[], storeSlug: string) {
  return {
    count: featured.filter((product) => product.store.slug === storeSlug).length,
    total: featured.length,
  };
}

/** On sale in an active store; only such a product can stand on the home page or be found in the search. */
export function isOnSale(product: AdminFeaturedProduct): boolean {
  return product.status === "active" && product.store.status === "active";
}

/** The server's lists after this admin's decisions, the latest decision first. */
export function withDecided(server: AdminFeaturedData, decided: AdminFeaturedProduct[]): AdminFeaturedData {
  const decidedById = new Map(decided.map((product) => [product.id, product]));
  const undecided = (product: AdminFeaturedProduct) => !decidedById.has(product.id);
  return {
    lists: {
      nominated: server.lists.nominated.filter(undecided),
      featured: [
        ...decided.filter((product) => product.featured_status === "approved"),
        ...server.lists.featured.filter(undecided),
      ],
    },
    results: server.results?.map((product) => decidedById.get(product.id) ?? product) ?? null,
  };
}

/** A hidden product takes no place on the home page, so the next one is shown. */
export function featuredVisibility(
  featured: AdminFeaturedProduct[],
): { product: AdminFeaturedProduct; visibility: FeaturedVisibility }[] {
  const shownIds = new Set(
    featured.filter(isOnSale).slice(0, HOME_FEATURED_LIMIT).map((product) => product.id),
  );
  return featured.map((product) => {
    if (product.store.status !== "active") return { product, visibility: "storeSuspended" };
    if (product.status !== "active") return { product, visibility: "productArchived" };
    return { product, visibility: shownIds.has(product.id) ? "shown" : "overLimit" };
  });
}

/** A failed decision, naming the product and its store in the console's language. */
export function featuredActionFailure(template: string, product: AdminFeaturedProduct): string {
  return formatMessage(template, {
    name: isolate(product.name),
    store: isolate(product.store.name),
  });
}
