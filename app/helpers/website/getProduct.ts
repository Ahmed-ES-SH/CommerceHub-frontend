import { cacheTag } from "next/cache";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { apiProductPageAnswerSchema } from "@/app/lib/website/catalogSchemas";
import { cacheCatalogue } from "@/app/helpers/website/catalogCache";
import { catalogueUnread, classifyRefusal } from "@/app/helpers/website/catalogRefusal";
import { toProductPage } from "@/app/helpers/website/catalogMappers";
import { PLACEHOLDER_SLUG } from "@/app/lib/website/placeholderSlug";
import type { ProductPage, UnavailableStore } from "@/app/lib/global/catalogTypes";

/**
 * GET /stores/{slug}/products/{productSlug}: null when the product or the
 * store is unknown. A store that cannot sell answers 404 STORE_UNAVAILABLE,
 * which becomes { unavailable: true, store } first, so its product pages
 * show Store unavailable and not a missing product. Without a usable answer it
 * throws.
 */
export async function getProduct(
  storeSlug: string,
  productSlug: string,
): Promise<ProductPage | UnavailableStore | null> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  // The build's stand-in address names no product, and the API may be down then.
  if (storeSlug === PLACEHOLDER_SLUG) {
    cacheCatalogue();
    return null;
  }
  const answer = await callLaravel(
    {
      method: "GET",
      path: `/api/stores/${encodeURIComponent(storeSlug)}/products/${encodeURIComponent(productSlug)}`,
    },
    apiProductPageAnswerSchema,
  );
  if (answer.kind === "ok") {
    cacheCatalogue();
    return toProductPage(answer.data.data);
  }
  if (answer.kind === "refused") {
    const refusal = classifyRefusal(answer.status, answer.error);
    if (refusal.kind === "store-unavailable") {
      cacheCatalogue();
      return refusal.value;
    }
    if (refusal.kind === "not-found") {
      cacheCatalogue();
      return null;
    }
  }
  throw catalogueUnread();
}
