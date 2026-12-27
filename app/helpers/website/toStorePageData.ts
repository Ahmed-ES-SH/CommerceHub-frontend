import { toPagePhoto } from "@/app/helpers/global/storePageMappers";
import { toProductCard } from "@/app/helpers/website/catalogMappers";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";
import type { ApiPageGoods } from "@/app/lib/website/catalogSchemas";

/** The API's goods as the landing page sections read them. A category without a product is dropped. */
export function toStorePageData(goods: ApiPageGoods): StorePageData {
  const products = goods.products.map(toProductCard);
  const byId = new Map(products.map((product) => [product.id, product]));

  const categories = goods.categories.flatMap(({ id, slug, name, name_ar, product_ids }) => {
    const productIds = product_ids.map(String);
    // Newest first, so the tile shows the newest product that has a photo, else the newest one.
    const inCategory = productIds.flatMap((productId) => byId.get(productId) ?? []);
    const tileProduct = inCategory.find((product) => product.image) ?? inCategory[0];
    if (!tileProduct) return [];
    return [{ id: String(id), slug, name, name_ar, productIds, count: productIds.length, tileProduct }];
  });

  return { products, categories, photos: goods.photos.map(toPagePhoto) };
}
