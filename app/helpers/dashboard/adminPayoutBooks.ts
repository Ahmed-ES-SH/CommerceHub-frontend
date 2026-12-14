import { canBePaid, leftAfterPayout } from "@/app/helpers/dashboard/adminPayoutAmount";
import type {
  AdminPayoutBalance,
  AdminPayoutBooks,
  AdminPayoutLedger,
  AdminPayoutRow,
  AdminPayoutTotals,
} from "@/app/lib/dashboard/adminPayoutTypes";

/*
  SWAP POINT: the sample sums of the Payouts page. The API sends the
  balances in order and the totals ready to show, after a payout too.
*/

type CentsField = "available_cents" | "pending_cents" | "paid_out_cents";

function sumOf(balances: AdminPayoutBalance[], field: CentsField): number {
  return balances.reduce((sum, balance) => sum + balance[field], 0);
}

function payoutTotals(balances: AdminPayoutBalance[]): AdminPayoutTotals {
  const payable = balances.filter(canBePaid);
  return {
    ready_to_pay_out_cents: sumOf(payable, "available_cents"),
    payable_store_count: payable.length,
    pending_cents: sumOf(balances, "pending_cents"),
    paid_out_cents: sumOf(balances, "paid_out_cents"),
  };
}

export function payoutBooks(balances: AdminPayoutBalance[]): AdminPayoutBooks {
  return {
    balances: [...balances].sort((first, second) => second.available_cents - first.available_cents),
    totals: payoutTotals(balances),
  };
}

/** The ledger after one more payout: the store's balance, the totals and the list move together. */
export function ledgerWithPayout(ledger: AdminPayoutLedger, payout: AdminPayoutRow): AdminPayoutLedger {
  const balances = ledger.balances.map((balance) =>
    balance.store.id === payout.store.id
      ? {
          ...balance,
          available_cents: leftAfterPayout(balance.available_cents, payout.amount_cents),
          paid_out_cents: balance.paid_out_cents + payout.amount_cents,
          last_payout_at: payout.created_at,
        }
      : balance,
  );
  return { ...payoutBooks(balances), recorded: [payout, ...ledger.recorded] };
}
