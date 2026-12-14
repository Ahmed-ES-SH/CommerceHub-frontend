import { pendingDays, vendorBalance } from "@/app/helpers/dashboard/vendorIndex";
import { scenarioFails } from "@/app/helpers/dashboard/vendorScenarioGate";
import {
  copperKettleLedger,
  copperKettlePayouts,
  platformFeeCents,
} from "@/app/lib/dashboard/mockData/copperKettleLedger";
import { copperKettleOrders } from "@/app/lib/dashboard/mockData/copperKettleOrders";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { VendorBalance, VendorBalanceSummary, VendorPayout } from "@/app/lib/dashboard/vendorTypes";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders";

/*
  The seller's balance (build notes 9): the two figures, the bar of the money
  on hold, the four numbers that add up and the history of the payouts.
*/

const DAYS_IN_THE_BAR = 3;

/** The example of how one sale becomes a share (build notes 9). */
function exampleSale(): VendorBalanceSummary["example_sale"] {
  const order = copperKettleOrders.find((candidate) => candidate.status === "confirmed");
  if (!order) return null;
  const fee = platformFeeCents(order);
  return {
    order_number: order.number,
    order_total_cents: order.totals.grand_total_cents,
    fee_base_cents: order.totals.subtotal_cents - order.totals.discount_cents,
    platform_fee_cents: fee,
    share_cents: order.totals.grand_total_cents - fee,
    items: order.items.map((item) => ({ name: item.product_name, qty: item.qty })),
  };
}

/** The four numbers that add up to the balance (build notes 9). */
function balanceTotals(
  orders: MockOrderRecord[],
  payouts: VendorPayout[],
  balance: VendorBalance,
): VendorBalanceSummary["totals"] {
  const confirmed = orders.filter((order) => order.status === "confirmed");
  return {
    customers_paid_cents: confirmed.reduce(
      (sum, order) => sum + order.totals.grand_total_cents,
      0,
    ),
    orders_count: confirmed.length,
    platform_fee_cents: confirmed.reduce((sum, order) => sum + platformFeeCents(order), 0),
    paid_out_cents: payouts.reduce((sum, payout) => sum + payout.amount_cents, 0),
    payouts_count: payouts.length,
    balance_cents: balance.available_cents + balance.pending_cents,
  };
}

export type VendorBalanceResult =
  { ok: true; summary: VendorBalanceSummary } | { ok: false };

/*
  GET /vendor/balance: the balance, the money on hold and the payouts.

  SWAP POINT: replace the sample records with the API response, and report a
  failed call as { ok: false }; the page then shows its load-error panel.
*/
export async function getVendorBalance(scenario: string): Promise<VendorBalanceResult> {
  if (await scenarioFails(scenario)) return { ok: false };
  return { ok: true, summary: buildSummary(scenario) };
}

function buildSummary(scenario: string): VendorBalanceSummary {
  const entries = copperKettleLedger(scenario);
  const balance = vendorBalance(entries);
  const days = pendingDays(entries);
  const payouts = copperKettlePayouts(scenario);
  // A store that cannot sell has no orders and no sales (vendorStates.ts).
  const orders = vendorState(scenario).has_orders ? copperKettleOrders : [];

  return {
    balance,
    totals: balanceTotals(orders, payouts, balance),
    pending_days: days.slice(0, DAYS_IN_THE_BAR),
    later_cents: days.slice(DAYS_IN_THE_BAR).reduce((sum, day) => sum + day.amount_cents, 0),
    example_sale: exampleSale(),
    payouts,
    has_hold: balance.pending_cents > 0,
  };
}
