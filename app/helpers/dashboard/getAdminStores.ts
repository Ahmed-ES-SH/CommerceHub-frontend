import { adminPageNumber, adminReadScenario, matchingText } from "@/app/helpers/dashboard/adminIndex";
import { pageOf } from "@/app/helpers/global/pageOf";
import { storeRow } from "@/app/helpers/dashboard/adminStoresView";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { filterValue } from "@/app/helpers/dashboard/vendorIndex";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import { storeStatuses } from "@/app/lib/global/orderTypes";
import type { AdminAddress, AdminFailedPart, AdminScenario, AdminStoreCounts, AdminStoreRecord } from "@/app/lib/dashboard/adminTypes";
import { hiddenPerson, shouldHideAccount } from "@/app/helpers/dashboard/hidePeople";

export type AdminStoreFilters = AdminAddress & { status?: string; q?: string; page?: string | string[] };

/** The review queue shows this many cards; the rest is behind "See all". */
const QUEUE_CARDS = 3;

/** With these, five stores wait in the sample state "many-waiting". */
const MANY_WAITING_SLUGS = ["corner-kiln", "petal-and-pumice", "bolt-and-button"];

function demoSafeStore(record: AdminStoreRecord): AdminStoreRecord {
  if (!shouldHideAccount(record.owner.email)) return record;
  return { ...record, owner: { ...record.owner, ...hiddenPerson } };
}

function oldestSentFirst(first: AdminStoreRecord, second: AdminStoreRecord) {
  return first.last_submitted_at.localeCompare(second.last_submitted_at);
}

function recordsForScenario(scenario: AdminScenario): AdminStoreRecord[] {
  if (scenario === "empty") return [];
  if (scenario === "no-waiting") return adminStoreRecords.filter((store) => store.status !== "pending");
  if (scenario === "many-waiting") {
    return adminStoreRecords.map((store) =>
      MANY_WAITING_SLUGS.includes(store.slug) ? { ...store, status: "pending" } : store,
    );
  }
  return adminStoreRecords;
}

async function readRecords(address: AdminAddress, failedPart?: AdminFailedPart): Promise<AdminStoreRecord[]> {
  const scenario = await adminReadScenario(address, failedPart);
  const records = recordsForScenario(scenario);
  return scenario === "demo" ? records.map(demoSafeStore) : records;
}

export async function getAdminStores(filters: AdminStoreFilters) {
  // SWAP POINT: GET /admin/stores?status&q&page; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const records = await readRecords(filters);
  const status = filterValue(filters.status, storeStatuses);
  // The search is in the words of the pills too: each count answers "how many with this search".
  const searched = records.filter((store) =>
    matchingText(`${store.name} ${store.slug} ${store.owner.name}`, filters.q),
  );
  const counts: AdminStoreCounts = {
    all: searched.length,
    pending: searched.filter((store) => store.status === "pending").length,
    active: searched.filter((store) => store.status === "active").length,
    suspended: searched.filter((store) => store.status === "suspended").length,
    rejected: searched.filter((store) => store.status === "rejected").length,
  };
  const matched = searched.filter((store) => !status || store.status === status);
  matched.sort(status === "pending" ? oldestSentFirst : (first, second) => first.name.localeCompare(second.name));
  const page = pageOf(matched.map(storeRow), adminPageNumber(filters.page), ADMIN_PAGE_SIZES.stores);
  return { ...page, counts };
}

/** The stores waiting for review, the longest wait first. It ignores the filters and the page. */
export async function getAdminStoreQueue(address: AdminAddress) {
  // SWAP POINT: GET /admin/stores?status=pending&sort=submitted; up to three product photos per store are not offered yet.
  const records = await readRecords(address, "waiting-failed");
  const waiting = records.filter((store) => store.status === "pending").sort(oldestSentFirst);
  return { total: waiting.length, data: waiting.slice(0, QUEUE_CARDS).map(storeRow) };
}
