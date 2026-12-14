import { byFeatured, productsOf, toProductCard } from "@/app/helpers/website/catalogIndex";
import { isStoreOpen } from "@/app/helpers/website/isStoreOpen";
import { mockCatalogStores, mockProducts } from "@/app/lib/global/mockData";
import type { HomeData } from "@/app/lib/global/catalogTypes";

const WINDOW_SIZE = 3;
const OPEN_FIRST = "copper-kettle";

/** GET /home: featured products, the stores on the street and their windows. */
export async function getHomeData(): Promise<HomeData> {
  // A store that cannot sell has no featured goods (PRD US-STORE-04 AC1).
  const featured = mockProducts
    .filter((product) => product.featured !== undefined && isStoreOpen(product.store_slug))
    .sort(byFeatured)
    .map(toProductCard);
  const windows = Object.fromEntries(
    mockCatalogStores.map((store) => [
      store.slug,
      [...productsOf(store.slug)].sort(byFeatured).slice(0, WINDOW_SIZE).map(toProductCard),
    ]),
  );
  return { featured, stores: mockCatalogStores, windows, street_open: OPEN_FIRST };
}
