import {
  getProductCategoryOptions,
  type ProductCategoryOption,
} from "@/app/helpers/dashboard/getProductCategoryOptions";
import { getVendorProduct } from "@/app/helpers/dashboard/getVendorProduct";
import { getVendorStore } from "@/app/helpers/dashboard/getVendorStore";
import { vendorStoreCard } from "@/app/helpers/dashboard/vendorIndex";
import { scenarioFails } from "@/app/helpers/dashboard/vendorScenarioGate";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";
import type { StoreTheme } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  What the product form needs before it starts: the saved product (or
  nothing for a new one), the seller's store, its colours and the categories.
*/

export type ProductFormData = {
  mode: "new" | "edit";
  product: VendorProduct | null;
  store: VendorStore;
  theme: StoreTheme;
  categories: ProductCategoryOption[];
};

export type ProductFormLoadResult =
  | { ok: true; data: ProductFormData }
  | { ok: false; code: "NOT_FOUND" | "FAILED" };

type SearchParams = Record<string, string | string[] | undefined>;

/**
  SWAP POINT: the product, the store and the categories come from the API.
  "?mock=failed" fails the load and "?mock=loading" keeps the skeleton on
  screen long enough to review it.
*/
export async function getProductFormData({
  locale,
  productId,
  searchParams,
}: {
  locale: Locale;
  productId?: string;
  searchParams: SearchParams;
}): Promise<ProductFormLoadResult> {
  const scenario = getMockScenario(searchParams);
  const store = getVendorStore(searchParams);
  const categories = getProductCategoryOptions(locale);
  const theme = vendorStoreCard().theme;

  if (!productId) {
    if (await scenarioFails(scenario)) return { ok: false, code: "FAILED" };
    return {
      ok: true,
      data: { mode: "new", product: null, store, theme, categories },
    };
  }

  const loaded = await getVendorProduct(productId, scenario);
  if (!loaded.ok) return { ok: false, code: "FAILED" };
  if (!loaded.product) return { ok: false, code: "NOT_FOUND" };

  return {
    ok: true,
    data: { mode: "edit", product: loaded.product, store, theme, categories },
  };
}
