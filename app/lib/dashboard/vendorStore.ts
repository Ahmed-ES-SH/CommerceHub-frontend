import type { StoreStatus } from "@/app/lib/global/orderTypes";

/*
  The store of the seller who is signed in (specs/001-remaining-screens/
  data-model.md, Store). The dashboard frame reads it once and hands the
  parts of it to the top bar, the banners and the link to the storefront.
*/

export type VendorStore = {
  /** The store's number. */
  id: string;
  /** The store's name; it can be written in either script. */
  name: string;
  /** The store's address on the street. */
  slug: string;
  /** Where the store stands: pending, active, rejected or suspended. */
  status: StoreStatus;
  /**
    Why the store is closed; only a rejected or a suspended store has one.
    It is the free text the admin typed (data-model.md,
    Store.rejection_reason), so it can be written in either script.
  */
  reason: string | null;
};
