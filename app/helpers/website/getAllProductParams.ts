import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import { getStores } from "@/app/helpers/website/getStores";

export async function getAllProductParams() {
  const stores = await getStores();
  const storeParams = await Promise.all(stores.data.map(async ({ slug: storeSlug }) => {
    const firstPage = await getStoreProducts(storeSlug);
    if (!firstPage) return [];
    const laterPages = await Promise.all(
      Array.from({ length: firstPage.meta.last_page - 1 }, (_, index) =>
        getStoreProducts(storeSlug, { page: index + 2 }),
      ),
    );
    return [firstPage, ...laterPages].flatMap((page) =>
      page?.data.map(({ slug: productSlug }) => ({ storeSlug, productSlug })) ?? [],
    );
  }));
  return storeParams.flat();
}
