import "server-only";
import { adminPageNumber } from "@/app/helpers/dashboard/adminIndex";
import { toAdminStoreRow } from "@/app/helpers/dashboard/adminStoreMappers";
import { storeSort } from "@/app/helpers/dashboard/adminStoresView";
import { readAdminApi } from "@/app/helpers/dashboard/readAdminApi";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import { apiAdminStoreListSchema } from "@/app/lib/dashboard/adminStoreSchemas";
import { storeStatuses } from "@/app/lib/global/orderTypes";

/*
  The admin's store list and review queue (contracts/admin.md, Store list). A
  list that can't be read throws, so it is never shown as "no stores".
*/

type AdminStoreFilters = {
  status?: string;
  q?: string;
  sort?: string;
  page?: string | string[];
};

/** The review queue shows this many cards; the rest is behind "See all". */
const QUEUE_CARDS = 3;

/** The longest search the API takes. */
const SEARCH_MAX_LENGTH = 100;

/** The list's query for the API. A filter it doesn't know is left out. */
function listQuery(filters: AdminStoreFilters): URLSearchParams {
  const query = new URLSearchParams({
    page: String(adminPageNumber(filters.page)),
    per_page: String(ADMIN_PAGE_SIZES.stores),
  });
  const status = storeStatuses.find((known) => known === filters.status);
  const sort = storeSort(filters.sort);
  // Cut by characters, as the API counts them, so no character is split in two.
  const search = Array.from(filters.q?.trim() ?? "").slice(0, SEARCH_MAX_LENGTH).join("");
  if (status) query.set("status", status);
  if (sort) query.set("sort", sort);
  if (search) query.set("q", search);
  return query;
}

async function readStoreList(query: URLSearchParams) {
  const answer = await readAdminApi(`/api/admin/stores?${query}`, apiAdminStoreListSchema);
  if (answer.kind !== "ok") throw new Error("The admin store list did not load.");
  return answer.data;
}

export async function getAdminStores(filters: AdminStoreFilters) {
  const query = listQuery(filters);
  let list = await readStoreList(query);
  // A page past the end has no stores, so the last page is shown instead.
  if (list.meta.current_page > list.meta.last_page) {
    query.set("page", String(list.meta.last_page));
    list = await readStoreList(query);
  }
  const { counts, ...meta } = list.meta;
  return { data: list.data.map(toAdminStoreRow), meta, counts };
}

/** The stores waiting for review, the longest wait first. It ignores the filters and the page. */
export async function getAdminStoreQueue() {
  // Without a sort, the API lists waiting stores by when they were sent, oldest first.
  const query = new URLSearchParams({ status: "pending", per_page: String(QUEUE_CARDS) });
  const { data, meta } = await readStoreList(query);
  return { total: meta.total, data: data.map(toAdminStoreRow) };
}
