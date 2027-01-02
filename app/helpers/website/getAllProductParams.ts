import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import { getStores } from "@/app/helpers/website/getStores";

/*
  The product pages the build makes. Goods that can't be read are left out
  instead of stopping the build: their pages are made on the first visit.
*/
function readGoods(storeSlug: string, page?: number) {
  return getStoreProducts(storeSlug, page).catch(() => null);
}

export async function getAllProductParams() {
  const stores = (await getStores())?.data ?? [];
  const storeParams = await Promise.all(stores.map(async ({ slug: storeSlug }) => {
    const firstPage = await readGoods(storeSlug);
    if (!firstPage) return [];
    const laterPages = await Promise.all(
      Array.from({ length: firstPage.meta.last_page - 1 }, (_, index) =>
        readGoods(storeSlug, index + 2),
      ),
    );
    return [firstPage, ...laterPages].flatMap((page) =>
      page?.data.map(({ slug: productSlug }) => ({ storeSlug, productSlug })) ?? [],
    );
  }));
  return storeParams.flat();
}
