import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { AdminScenario } from "@/app/lib/dashboard/adminTypes";

const SUSPENDED_STORE = "salt-lane-tea";
const ARCHIVED_PRODUCT = "Copper watering can";
/** With the four nominations of the sample data this makes nine. */
const MORE_NOMINATIONS = 5;
/** With the eight featured products of the sample data this makes fourteen. */
const MORE_FEATURED = 6;

type ProductChange = Partial<AdminFeaturedProduct>;

/** Changes the first products that are not featured and not nominated. */
function changeUnused(
  products: AdminFeaturedProduct[],
  count: number,
  change: (index: number) => ProductChange,
): AdminFeaturedProduct[] {
  const ids = products
    .filter((product) => product.featured_status === "none")
    .slice(0, count)
    .map((product) => product.id);
  return products.map((product) => {
    const index = ids.indexOf(product.id);
    return index === -1 ? product : { ...product, ...change(index) };
  });
}

function withoutStatus(
  products: AdminFeaturedProduct[],
  status: AdminFeaturedProduct["featured_status"],
): AdminFeaturedProduct[] {
  return products.map((product) =>
    product.featured_status === status ? { ...product, featured_status: "none" } : product,
  );
}

function hide(product: AdminFeaturedProduct): AdminFeaturedProduct {
  if (product.store.slug === SUSPENDED_STORE) {
    return { ...product, store: { ...product.store, status: "suspended" } };
  }
  return product.name === ARCHIVED_PRODUCT ? { ...product, status: "archived" } : product;
}

/** The products in the states of build notes 14 that the sample data doesn't show. */
export function featuredSamples(
  products: AdminFeaturedProduct[],
  scenario: AdminScenario,
): AdminFeaturedProduct[] {
  switch (scenario) {
    case "empty":
      return [];
    case "no-nominations":
      return withoutStatus(products, "nominated");
    case "one-nomination":
      return products.map((product) =>
        product.featured_status === "nominated" && product.name !== "Bud vase"
          ? { ...product, featured_status: "none" }
          : product,
      );
    case "many-nominations":
      return changeUnused(products, MORE_NOMINATIONS, (index) => ({
        featured_status: "nominated",
        featured_nominated_at: `2026-12-12T1${index}:00:00Z`,
      }));
    case "nothing-featured":
      return withoutStatus(products, "approved");
    case "many-featured":
      return changeUnused(products, MORE_FEATURED, (index) => ({
        featured_status: "approved",
        featured_at: `2026-11-${28 - index}T10:00:00Z`,
      }));
    case "hidden-featured":
      return products.map(hide);
    default:
      return products;
  }
}
