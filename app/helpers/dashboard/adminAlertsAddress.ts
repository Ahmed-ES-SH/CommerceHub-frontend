import { adminPageNumber } from "@/app/helpers/dashboard/adminIndex";
import { firstValue } from "@/app/helpers/global/firstValue";
import { searchText } from "@/app/helpers/global/searchText";
import { STORE_ADDRESS_MAX_LENGTH } from "@/app/lib/dashboard/adminConstants";
import type { AdminAddress, AdminAlertRow } from "@/app/lib/dashboard/adminTypes";
import { orderAlertTypes, type OrderAlertType } from "@/app/lib/global/orderTypes";

export type AdminAlertsAddress = {
  state: AdminAlertRow["state"];
  type: OrderAlertType | null;
  /** A store's web address. */
  store: string | null;
  page: number;
};

/** The state, filters and page the address names. A value the API does not know is dropped. */
export function adminAlertsAddress(params: AdminAddress): AdminAlertsAddress {
  const type = firstValue(params.type);
  return {
    state: firstValue(params.state) === "resolved" ? "resolved" : "open",
    type: orderAlertTypes.find((known) => known === type) ?? null,
    store: searchText(firstValue(params.store), STORE_ADDRESS_MAX_LENGTH) || null,
    page: adminPageNumber(firstValue(params.page)),
  };
}
