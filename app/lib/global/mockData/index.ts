import { categories } from "@/app/lib/global/mockData/categories";
import type { MockProduct } from "@/app/lib/global/mockData/define";
import { byteBazaarProducts } from "@/app/lib/global/mockData/products/byteBazaar";
import { copperKettleProducts } from "@/app/lib/global/mockData/products/copperKettle";
import { mossAndMortarProducts } from "@/app/lib/global/mockData/products/mossAndMortar";
import { northwindKnitsProducts } from "@/app/lib/global/mockData/products/northwindKnits";
import { paperAndPineProducts } from "@/app/lib/global/mockData/products/paperAndPine";
import { saltLaneTeaProducts } from "@/app/lib/global/mockData/products/saltLaneTea";
import { mockStores as storeSeeds } from "@/app/lib/global/mockData/stores";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

/*
  The mock catalog. Only files in app/helpers/ may import this one: the
  helpers are the single swap point for the real API (AGENTS.md data access).
*/
export type { MockProduct } from "@/app/lib/global/mockData/define";

export const mockProducts: MockProduct[] = [
  ...northwindKnitsProducts,
  ...saltLaneTeaProducts,
  ...copperKettleProducts,
  ...paperAndPineProducts,
  ...byteBazaarProducts,
  ...mossAndMortarProducts,
];

/** Every store in the sample data, with its status and its product count. */
export const mockAllStores: StoreCard[] = storeSeeds.map((store) => ({
  ...store,
  product_count: mockProducts.filter((product) => product.store_slug === store.slug).length,
}));

/**
 * The public catalogue: only an active store is listed (data-model.md,
 * Store.status). A store that is waiting, rejected or suspended is in no
 * list, no search and no street. A waiting or rejected store's address
 * answers like an address that doesn't exist; a suspended one shows Store
 * unavailable.
 */
export const mockCatalogStores: StoreCard[] = mockAllStores.filter(
  (store) => store.status === "active",
);

export const mockCategories = categories;
