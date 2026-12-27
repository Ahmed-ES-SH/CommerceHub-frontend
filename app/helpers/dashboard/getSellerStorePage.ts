import { getSellerStore, type SellerStoreFailure } from "@/app/helpers/dashboard/getSellerStore";
import { readPrivateApi } from "@/app/helpers/dashboard/readPrivateApi";
import { sellerStoreCard } from "@/app/helpers/dashboard/sellerStoreCard";
import { apiVendorPageAnswerSchema, type ApiVendorPage } from "@/app/lib/dashboard/landingPageSchemas";
import type { ApiVendorStore } from "@/app/lib/dashboard/vendorStoreSchemas";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The seller's store and its landing page, read together for the builder and
  the store theme. They read the request, so they belong inside <Suspense>.
*/

export type SellerStorePageResult =
  | { kind: "ok"; store: ApiVendorStore; card: StoreCard; saved: ApiVendorPage }
  | SellerStoreFailure;

/** GET /vendor/store and GET /vendor/page. If either can't be read, neither is given. */
export async function getSellerStorePage(locale: Locale): Promise<SellerStorePageResult> {
  const [seller, answer] = await Promise.all([
    getSellerStore(locale),
    readPrivateApi("/api/vendor/page", apiVendorPageAnswerSchema),
  ]);
  if (seller.kind !== "ok") return seller;
  if (answer.kind !== "ok") {
    if (answer.kind === "refused" && answer.status === 401) return { kind: "signedOut" };
    if (answer.kind === "refused" && answer.status === 403) return { kind: "noStore" };
    return { kind: "unavailable" };
  }

  const saved = answer.data.data;
  // The seller's count includes drafts; shoppers see what is on sale.
  const card = { ...sellerStoreCard(seller.store), product_count: saved.goods.products.length };
  return { kind: "ok", store: seller.store, card, saved };
}
