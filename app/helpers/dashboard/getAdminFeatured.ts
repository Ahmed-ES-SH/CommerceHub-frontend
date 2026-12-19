import { isOnSale } from "@/app/helpers/dashboard/adminFeaturedView";
import { featuredSamples } from "@/app/helpers/dashboard/adminFeaturedSamples";
import { adminStorePicture } from "@/app/helpers/dashboard/adminStorePicture";
import { addressText, adminReadScenario, matchingText } from "@/app/helpers/dashboard/adminIndex";
import { featuredProducts, storeBySlug, toProductCard } from "@/app/helpers/website/catalogIndex";
import { categoryName } from "@/app/helpers/website/categoryName";
import { SEARCH_MIN_LENGTH } from "@/app/helpers/website/searchCatalog";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { FEATURED_SINCE, NOMINATED_AT } from "@/app/lib/dashboard/mockData/adminFeatured";
import { copperKettleProducts } from "@/app/lib/dashboard/mockData/copperKettleProducts";
import type { AdminFeaturedData, AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { VendorFeaturedStatus } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { mockProducts, type MockProduct } from "@/app/lib/global/mockData";

type FeaturedFacts = Pick<AdminFeaturedProduct, "featured_status" | "featured_nominated_at" | "featured_at">;

function featuredCategoryName(locale: Locale, category: MockProduct["category"]): string | null {
  if (!category) return null;
  const main = categoryName(locale, category);
  if (main !== category.name) return main;
  const storefront: Record<string, string> = getTranslations(locale, "storefront").categories;
  return storefront[category.slug] ?? category.name;
}

function toFeaturedProduct(product: MockProduct, facts: FeaturedFacts, locale: Locale): AdminFeaturedProduct {
  const store = storeBySlug.get(product.store_slug);
  if (!store) throw new Error(`Unknown store "${product.store_slug}"`);
  const card = toProductCard(product);
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price_from_cents: card.price_from_cents,
    stock: product.variants.reduce((total, variant) => total + variant.available, 0),
    category_name: featuredCategoryName(locale, product.category),
    has_price_range: product.variants.some((variant) => variant.price_cents > card.price_from_cents),
    image: card.image,
    icon: product.icon,
    status: "active",
    store: {
      slug: store.slug,
      name: store.name,
      ...adminStorePicture(store),
      status: store.status,
    },
    ...facts,
  };
}

/** The catalogue says what is featured, and the seller's own page says the rest about Copper Kettle. */
function sampleProducts(locale: Locale): AdminFeaturedProduct[] {
  const featuredIds = featuredProducts().map((product) => product.id);
  const sellerStatus = new Map(copperKettleProducts().map((product) => [product.id, product.featured_status]));

  return mockProducts.map((product) => {
    const rank = featuredIds.indexOf(product.id);
    const nominatedAt = NOMINATED_AT[product.slug] ?? null;
    const otherStatus: VendorFeaturedStatus =
      sellerStatus.get(product.id) ?? (nominatedAt ? "nominated" : "none");
    return toFeaturedProduct(
      product,
      {
        featured_status: rank === -1 ? otherStatus : "approved",
        featured_nominated_at: nominatedAt,
        featured_at: FEATURED_SINCE[rank] ?? null,
      },
      locale,
    );
  });
}

function byDate(key: "featured_nominated_at" | "featured_at") {
  return (first: AdminFeaturedProduct, second: AdminFeaturedProduct) =>
    (first[key] ?? "").localeCompare(second[key] ?? "");
}

function searchOnSale(products: AdminFeaturedProduct[], q: string): AdminFeaturedProduct[] | null {
  if (q.length < SEARCH_MIN_LENGTH) return null;
  return products.filter((product) => isOnSale(product) && matchingText(product.name, q));
}

/*
  SWAP POINT: GET /admin/featured?status=nominated and ?status=approved. The
  search by name with the featured state has no endpoint yet (api-gaps.md,
  D10). Mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
*/
export async function getAdminFeatured(address: AdminAddress, locale: Locale): Promise<AdminFeaturedData> {
  const products = featuredSamples(sampleProducts(locale), await adminReadScenario(address));
  const withStatus = (status: VendorFeaturedStatus) =>
    products.filter((product) => product.featured_status === status);

  return {
    lists: {
      nominated: withStatus("nominated").sort(byDate("featured_nominated_at")),
      featured: withStatus("approved").sort(byDate("featured_at")).reverse(),
    },
    results: searchOnSale(products, addressText(address.q)?.trim() ?? ""),
  };
}
