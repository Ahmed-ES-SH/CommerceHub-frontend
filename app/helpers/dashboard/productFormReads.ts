"use server";

import { getSellerProduct, type VendorProductLoad } from "@/app/helpers/dashboard/getSellerProduct";
import { getSellerProducts } from "@/app/helpers/dashboard/getSellerProducts";
import {
  getSellerStockMovements,
  type SellerStockMovementsResult,
} from "@/app/helpers/dashboard/getSellerStockMovements";

/*
  The reads the product form makes again after it has loaded. A server action
  is a public address, so what comes in is not trusted: the reads send the
  person's own token, and Laravel decides whose products those are.
*/

export async function readSavedProduct(productId: string): Promise<VendorProductLoad> {
  return getSellerProduct(String(productId));
}

export async function readStockHistory(
  productId: string,
  page: number,
): Promise<SellerStockMovementsResult> {
  const wanted = Number.isSafeInteger(page) && page > 0 ? page : 1;
  return getSellerStockMovements(String(productId), wanted);
}

type FoundProduct = { ok: true; productId: string | null } | { ok: false };

/**
 * The store's product with this address and SKU, which only one can have. For a
 * create whose answer was lost: the product may be there already.
 */
export async function findSavedProduct(slug: string, sku: string): Promise<FoundProduct> {
  const search = await getSellerProducts({ q: String(sku) });
  if (!search.ok) return { ok: false };
  const found = search.list.data.find(
    (product) => product.slug === slug && product.options.some((option) => option.sku === sku),
  );
  return { ok: true, productId: found?.id ?? null };
}
