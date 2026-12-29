import { adminPageNumber } from "@/app/helpers/dashboard/adminIndex";
import { userRole, userSort, type UserRole, type UserSort } from "@/app/helpers/dashboard/adminUsersView";
import { firstValue } from "@/app/helpers/global/firstValue";
import { searchText } from "@/app/helpers/global/searchText";
import { USER_SEARCH_MAX_LENGTH } from "@/app/lib/dashboard/adminConstants";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";

export type AdminUsersAddress = {
  q: string;
  role: UserRole | null;
  sort: UserSort | null;
  page: number;
};

/** The search, role, sort and page the address names. A value the API does not know is dropped. */
export function adminUsersAddress(params: AdminAddress): AdminUsersAddress {
  return {
    q: searchText(firstValue(params.q), USER_SEARCH_MAX_LENGTH),
    role: userRole(params.role),
    sort: userSort(params.sort),
    page: adminPageNumber(firstValue(params.page)),
  };
}
