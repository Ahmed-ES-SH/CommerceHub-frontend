import "server-only";
import {
  getSellerCategoryOptions,
  type ProductCategoryOption,
} from "@/app/helpers/dashboard/getSellerCategoryOptions";
import { getSellerProduct } from "@/app/helpers/dashboard/getSellerProduct";
import { getSellerStockMovements } from "@/app/helpers/dashboard/getSellerStockMovements";
import { getSellerStore } from "@/app/helpers/dashboard/getSellerStore";
import { mapTheme } from "@/app/helpers/website/catalogMappers";
import { recordId } from "@/app/helpers/global/recordId";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";
import type { VendorProduct, VendorStockMovement } from "@/app/lib/dashboard/vendorTypes";
import type { Paginated, StoreTheme } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  What the product form needs before it starts: the saved product (or nothing
  for a new one) with its stock history, the seller's store, its colours and
  the categories.
*/

export type ProductFormData = {
  /** null for a new product. */
  product: VendorProduct | null;
  store: VendorStore;
  theme: StoreTheme;
  categories: ProductCategoryOption[];
  /** The first page of a saved product's stock history; null when it couldn't be read. */
  history: Paginated<VendorStockMovement> | null;
};

type ProductFormLoad =
  | { kind: "ok"; data: ProductFormData }
  /** The store has no such product. */
  | { kind: "notFound" }
  | { kind: "failed" };

export async function getProductFormData(
  locale: Locale,
  productId?: string,
): Promise<ProductFormLoad> {
  // An id that can name no product is answered without asking the API.
  if (productId !== undefined && recordId(productId) === null) return { kind: "notFound" };

  const [answer, categories, loaded, movements] = await Promise.all([
    getSellerStore(locale),
    getSellerCategoryOptions(locale),
    productId === undefined ? null : getSellerProduct(productId),
    productId === undefined ? null : getSellerStockMovements(productId),
  ]);
  if (loaded?.ok && !loaded.product) return { kind: "notFound" };
  if (answer.kind !== "ok" || !categories.ok || loaded?.ok === false) return { kind: "failed" };

  const { id, name, slug, status, status_reason, rejection_reason, theme } = answer.store;
  return {
    kind: "ok",
    data: {
      product: loaded?.product ?? null,
      store: { id: String(id), name, slug, status, reason: status_reason ?? rejection_reason },
      theme: mapTheme(theme),
      categories: categories.categories,
      history: movements?.ok ? movements.movements : null,
    },
  };
}
