import "server-only";
import { readPrivateApi, readPrivatePage } from "@/app/helpers/dashboard/readPrivateApi";
import {
  API_LEDGER_TYPE,
  toVendorBalanceReport,
  toVendorLedgerList,
  toVendorPayout,
} from "@/app/helpers/dashboard/vendorBalanceMappers";
import type { BalanceAddress } from "@/app/helpers/dashboard/vendorBalanceView";
import {
  apiVendorBalanceAnswerSchema,
  apiVendorLedgerSchema,
  apiVendorPayoutsSchema,
} from "@/app/lib/dashboard/vendorBalanceSchemas";
import { BALANCE_PAYOUTS_SHOWN, LIST_PER_PAGE } from "@/app/lib/dashboard/vendorConstants";
import type { VendorBalanceLoad } from "@/app/lib/dashboard/vendorTypes";

/*
  The seller's Balance (contracts/vendor.md, Balance and payouts). The reads
  need the seller, so the page calls requireStoreOwner() before this.
*/

function ledgerQuery({ type, sort, page }: BalanceAddress): URLSearchParams {
  const query = new URLSearchParams({ page: String(page), per_page: String(LIST_PER_PAGE) });
  if (type) query.set("type", API_LEDGER_TYPE[type]);
  if (sort) query.set("sort", sort);
  return query;
}

/** `address` is what balanceAddress() read. A page past the end shows the last one. */
export async function loadVendorBalance(address: BalanceAddress): Promise<VendorBalanceLoad> {
  const [balance, ledger, payouts] = await Promise.all([
    readPrivateApi("/api/vendor/balance", apiVendorBalanceAnswerSchema),
    readPrivatePage("/api/vendor/ledger", ledgerQuery(address), apiVendorLedgerSchema),
    readPrivateApi(`/api/vendor/payouts?per_page=${BALANCE_PAYOUTS_SHOWN}`, apiVendorPayoutsSchema),
  ]);
  if (balance.kind !== "ok" || !ledger || payouts.kind !== "ok") return { ok: false };
  return {
    ok: true,
    summary: toVendorBalanceReport(balance.data.data),
    history: toVendorLedgerList(ledger),
    payouts: payouts.data.data.map(toVendorPayout),
  };
}
