import { categories } from "@/app/lib/website/mockData/categories";
import type { MockProduct } from "@/app/lib/website/mockData/define";
import { byteBazaarProducts } from "@/app/lib/website/mockData/products/byteBazaar";
import { copperKettleProducts } from "@/app/lib/website/mockData/products/copperKettle";
import { mossAndMortarProducts } from "@/app/lib/website/mockData/products/mossAndMortar";
import { northwindKnitsProducts } from "@/app/lib/website/mockData/products/northwindKnits";
import { paperAndPineProducts } from "@/app/lib/website/mockData/products/paperAndPine";
import { saltLaneTeaProducts } from "@/app/lib/website/mockData/products/saltLaneTea";
import { mockStores } from "@/app/lib/website/mockData/stores";
import type { StoreCard } from "@/app/lib/website/types";

/*
  The mock catalog. Only app/helpers/website/* may import this file: the
  helpers are the single swap point for the real API (AGENTS.md data access).
*/
export type { MockProduct } from "@/app/lib/website/mockData/define";

export const mockProducts: MockProduct[] = [
  ...northwindKnitsProducts,
  ...saltLaneTeaProducts,
  ...copperKettleProducts,
  ...paperAndPineProducts,
  ...byteBazaarProducts,
  ...mossAndMortarProducts,
];

export const mockCatalogStores: StoreCard[] = mockStores.map((store) => ({
  ...store,
  product_count: mockProducts.filter((product) => product.store_slug === store.slug).length,
}));

export const mockCategories = categories;
