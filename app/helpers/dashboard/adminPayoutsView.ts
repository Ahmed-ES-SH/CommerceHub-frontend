import { adminPageNumber } from "@/app/helpers/dashboard/adminIndex";
import { firstValue } from "@/app/helpers/global/firstValue";
import { searchText } from "@/app/helpers/global/searchText";
import { STORE_ADDRESS_MAX_LENGTH } from "@/app/lib/dashboard/adminConstants";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";

/** The Store filter takes the focus when "Show all stores" goes away with its message. */
export const PAYOUTS_FILTER_ID = "admin-payouts-filter";

export type AdminPayoutsAddress = { store: string | null; page: number };

/** The store's web address and the page the address names. */
export function adminPayoutsAddress(params: AdminAddress): AdminPayoutsAddress {
  return {
    store: searchText(firstValue(params.store), STORE_ADDRESS_MAX_LENGTH) || null,
    page: adminPageNumber(params.page),
  };
}
