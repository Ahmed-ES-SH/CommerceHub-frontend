import { getVendorBalance } from "@/app/helpers/dashboard/getVendorBalance";
import { getVendorLedger, type VendorLedgerList } from "@/app/helpers/dashboard/getVendorLedger";
import { owedRefunds } from "@/app/helpers/dashboard/vendorBalanceView";
import type { VendorBalanceSummary, VendorLedgerEntry } from "@/app/lib/dashboard/vendorTypes";

export type VendorBalancePage =
  | {
      ok: true;
      summary: VendorBalanceSummary;
      history: VendorLedgerList;
      /** The refunds behind a negative balance; empty when nothing is owed. */
      owed: VendorLedgerEntry[];
    }
  | { ok: false };

/*
  Everything the Balance page shows, answering { ok: false } when a call
  fails, so the page shows its load-error panel and never a $0.00 balance.

  SWAP POINT: the two calls below become GET /vendor/balance and
  GET /vendor/ledger. Review states: "?mock=failed" and "?mock=loading".
*/
export async function loadVendorBalancePage(
  filters: { type?: string; sort?: string; page?: number },
  scenario: string,
): Promise<VendorBalancePage> {
  try {
    const [balance, ledger] = await Promise.all([
      getVendorBalance(scenario),
      getVendorLedger(filters, scenario),
    ]);
    if (!balance.ok || !ledger.ok) return { ok: false };

    // The refunds come from their own call, so the list below the figure does
    // not depend on the filter the seller chose for the history.
    const owing = balance.summary.balance.available_cents < 0;
    const refunds = owing ? await getVendorLedger({ type: "refund" }, scenario) : null;
    const owed = refunds?.ok ? owedRefunds(refunds.list.data) : [];

    return { ok: true, summary: balance.summary, history: ledger.list, owed };
  } catch (error) {
    console.error(error);
    return { ok: false };
  }
}
