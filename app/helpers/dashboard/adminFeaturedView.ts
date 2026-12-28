import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type {
  AdminFeaturedProduct,
  AdminFeaturedSearchAnswer,
} from "@/app/lib/dashboard/adminFeaturedTypes";
import type { VendorFeaturedStatus } from "@/app/lib/dashboard/vendorTypes";
import { HOME_FEATURED_LIMIT } from "@/app/lib/global/homeFeatured";

/** Why a featured product can't be on the home page at all. */
type HiddenReason = "storeSuspended" | "storeNotOpen" | "productDraft" | "productArchived";

/** Why a featured product is not on the home page, or "shown". */
export type FeaturedVisibility = "shown" | "overLimit" | HiddenReason;

/** How many of the featured products belong to this product's store, and how many there are. */
export function storeFeaturedCount(featured: AdminFeaturedProduct[], storeSlug: string) {
  return {
    count: featured.filter((product) => product.store.slug === storeSlug).length,
    total: featured.length,
  };
}

/** Null for a product on sale: an active one in an open store. A suspension wins over the product's state. */
function hiddenReason({ status, store }: AdminFeaturedProduct): HiddenReason | null {
  if (store.status === "suspended") return "storeSuspended";
  if (store.status !== "active") return "storeNotOpen";
  if (status === "draft") return "productDraft";
  return status === "archived" ? "productArchived" : null;
}

/** A hidden product takes no place on the home page, so the next one is shown. */
export function featuredVisibility(
  featured: AdminFeaturedProduct[],
): { product: AdminFeaturedProduct; visibility: FeaturedVisibility }[] {
  const onSale = featured.filter((product) => !hiddenReason(product));
  const shownIds = new Set(onSale.slice(0, HOME_FEATURED_LIMIT).map((product) => product.id));
  return featured.map((product) => ({
    product,
    visibility: hiddenReason(product) ?? (shownIds.has(product.id) ? "shown" : "overLimit"),
  }));
}

/** The shown matches and then the next page's. A product that moved between the pages isn't listed twice. */
export function withNextPage(
  shown: AdminFeaturedSearchAnswer,
  next: AdminFeaturedSearchAnswer,
): AdminFeaturedSearchAnswer {
  const shownIds = new Set(shown.data.map((product) => product.id));
  const added = next.data.filter((product) => !shownIds.has(product.id));
  return { data: [...shown.data, ...added], meta: next.meta };
}

/** The matches with one product's new featured status. */
export function withFeaturedStatus(
  found: AdminFeaturedSearchAnswer,
  productId: string,
  featured_status: VendorFeaturedStatus,
): AdminFeaturedSearchAnswer {
  return {
    ...found,
    data: found.data.map((product) =>
      product.id === productId ? { ...product, featured_status } : product,
    ),
  };
}

/** A failed decision, naming the product and its store in the console's language. */
export function featuredActionFailure(template: string, product: AdminFeaturedProduct): string {
  return formatMessage(template, {
    name: isolate(product.name),
    store: isolate(product.store.name),
  });
}
