import { mockAllStores, mockProducts, type MockProduct } from "@/app/lib/global/mockData";
import type { ProductCard, ProductStoreRef, StoreCard } from "@/app/lib/global/catalogTypes";

/*
  Lookups over the mock catalog, shared by the data helpers in this folder.
  When the real API lands, the helpers call it instead and this file goes.
*/

/**
 * Every store, whatever its status: a store that may not sell is still
 * found, and the helper that reads it decides what the public sees.
 */
export const storeBySlug = new Map(mockAllStores.map((store) => [store.slug, store]));

export function storeRef(store: StoreCard): ProductStoreRef {
  return { slug: store.slug, name: store.name, theme: store.theme, category: store.category };
}

export function productsOf(storeSlug: string): MockProduct[] {
  return mockProducts.filter((product) => product.store_slug === storeSlug);
}

export function findProduct(storeSlug: string, productSlug: string): MockProduct | undefined {
  return mockProducts.find(
    (product) => product.store_slug === storeSlug && product.slug === productSlug,
  );
}

/** ProductCardResource for a mock product: its cheapest variant that can still be sold. */
export function toProductCard(product: MockProduct): ProductCard {
  const store = storeBySlug.get(product.store_slug);
  if (!store) throw new Error(`Unknown store "${product.store_slug}"`);
  const purchasable = product.variants.filter((variant) => variant.available > 0);
  const cheapest = (purchasable.length ? purchasable : product.variants).reduce((low, variant) =>
    variant.price_cents < low.price_cents ? variant : low,
  );
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    price_from_cents: cheapest.price_cents,
    compare_at_from_cents: cheapest.compare_at_price_cents,
    image: product.images[0] ?? null,
    icon: product.icon,
    store: storeRef(store),
    default_variant_id: purchasable.length ? cheapest.id : null,
    has_options: product.variants.length > 1,
  };
}

/** Featured products first (by rank), then the rest in catalog order. */
export function byFeatured(a: MockProduct, b: MockProduct): number {
  return (a.featured ?? Infinity) - (b.featured ?? Infinity);
}

/** Every featured product, the newest first. The home page and the admin's page read this one list. */
export function featuredProducts(): MockProduct[] {
  return mockProducts.filter((product) => product.featured !== undefined).sort(byFeatured);
}

/** Case-insensitive match on name, tags and store name, like the API's search. */
export function matchesSearch(product: MockProduct, term: string): boolean {
  const needle = term.trim().toLocaleLowerCase();
  if (!needle) return false;
  const store = storeBySlug.get(product.store_slug);
  const haystack = [product.name, ...product.tags, store?.name ?? ""].join(" ").toLocaleLowerCase();
  return haystack.includes(needle);
}

export function paginate<T>(items: T[], page = 1, perPage = 48) {
  const lastPage = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(1, page), lastPage);
  return {
    data: items.slice((current - 1) * perPage, current * perPage),
    meta: { current_page: current, last_page: lastPage, per_page: perPage, total: items.length },
  };
}
