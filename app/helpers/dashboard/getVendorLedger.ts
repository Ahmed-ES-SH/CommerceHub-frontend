import { filterValue, vendorPage } from "@/app/helpers/dashboard/vendorIndex";
import { scenarioFails } from "@/app/helpers/dashboard/vendorScenarioGate";
import { copperKettleLedger } from "@/app/lib/dashboard/mockData/copperKettleLedger";
import {
  vendorLedgerTypes,
  type VendorLedgerEntry,
  type VendorLedgerType,
} from "@/app/lib/dashboard/vendorTypes";
import type { Paginated } from "@/app/lib/global/catalogTypes";

/*
  The balance history (build notes 9): the table of sales, refunds and payouts.
*/

export type VendorLedgerFilters = { type?: string; page?: number };

export type VendorLedgerList = Paginated<VendorLedgerEntry> & {
  /** How many entries each filter holds, for the filter row. */
  counts: Record<VendorLedgerType, number>;
};

export type VendorLedgerResult = { ok: true; list: VendorLedgerList } | { ok: false };

/*
  GET /vendor/ledger: the entries of the balance, filtered and paged.

  SWAP POINT: replace the sample records with the API response, and report a
  failed call as { ok: false }.
*/
export async function getVendorLedger(
  filters: VendorLedgerFilters,
  scenario: string,
): Promise<VendorLedgerResult> {
  if (await scenarioFails(scenario)) return { ok: false };
  return { ok: true, list: buildList(filters, scenario) };
}

function buildList(filters: VendorLedgerFilters, scenario: string): VendorLedgerList {
  const entries = copperKettleLedger(scenario);
  const type = filterValue(filters.type, vendorLedgerTypes);
  const matched = type ? entries.filter((entry) => entry.type === type) : entries;

  return {
    ...vendorPage(matched, filters.page),
    counts: {
      sale: entries.filter((entry) => entry.type === "sale").length,
      refund: entries.filter((entry) => entry.type === "refund").length,
      payout: entries.filter((entry) => entry.type === "payout").length,
    },
  };
}
