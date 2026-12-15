import { productsOf } from "@/app/helpers/website/catalogIndex";
import { getStoreCategories } from "@/app/helpers/website/getStoreCategories";
import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";

/*
  Everything the store's landing page sections read: its products, its
  categories and every photo of its goods. A store that cannot sell shows
  none of them (build notes 15), so each list is empty.
  SWAP POINT: one GET /stores/{slug}/page call can return the three lists
  together; today the page asks for the products and the categories
  separately.
*/
export async function getStorePageData(slug: string): Promise<StorePageData> {
  const [page, categories] = await Promise.all([getStoreProducts(slug), getStoreCategories(slug)]);
  if (!page) return { products: [], categories: [], photos: [] };

  return {
    products: page.data,
    categories,
    photos: productsOf(slug).flatMap((product) => product.images),
  };
}
