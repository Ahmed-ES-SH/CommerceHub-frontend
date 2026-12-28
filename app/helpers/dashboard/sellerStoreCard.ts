import { toStoreCard } from "@/app/helpers/website/catalogMappers";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { ApiVendorStore } from "@/app/lib/dashboard/vendorStoreSchemas";

/** The seller's own store as a store card, with its real status in place of the sample one. */
export function sellerStoreCard(store: ApiVendorStore): StoreCard {
  return { ...toStoreCard(store), status: store.status };
}
