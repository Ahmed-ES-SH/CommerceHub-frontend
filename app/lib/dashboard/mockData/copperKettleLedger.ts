import { buildStoreLedger, platformFeeCents } from "@/app/helpers/dashboard/storeLedger";
import {
  SAMPLE_NOW,
  SAMPLE_NOW_NO_HOLD,
  SAMPLE_NOW_NO_SALES,
} from "@/app/lib/dashboard/vendorConstants";
import { copperKettleOrders } from "@/app/lib/dashboard/mockData/copperKettleOrders";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { VendorPayout } from "@/app/lib/dashboard/vendorTypes";

export { platformFeeCents };

const recordedPayouts: VendorPayout[] = [
  {
    id: "pay-2036",
    amount_cents: 20000,
    reference: "TR-2036",
    note: "Your first payout this month.",
    created_at: "2026-12-09T09:00:00Z",
  },
  {
    id: "pay-2041",
    amount_cents: 18226,
    reference: "TR-2041",
    note: "Paid to your bank account.",
    created_at: "2026-12-11T09:00:00Z",
  },
];

const payoutOfTheRefundedSale: VendorPayout = {
  id: "pay-2030",
  amount_cents: 9348,
  reference: "TR-2030",
  note: "Paid to your bank account.",
  created_at: "2026-12-07T09:00:00Z",
};

export function copperKettlePayouts(scenario: string): VendorPayout[] {
  if (!vendorState(scenario).has_orders || scenario === "no-payouts") return [];
  return scenario === "negative" ? [...recordedPayouts, payoutOfTheRefundedSale] : recordedPayouts;
}

export function copperKettleClock(scenario: string): string {
  if (scenario === "no-hold") return SAMPLE_NOW_NO_HOLD;
  if (scenario === "no-sales") return SAMPLE_NOW_NO_SALES;
  return SAMPLE_NOW;
}

export function copperKettleLedger(scenario: string) {
  const orders = vendorState(scenario).has_orders ? copperKettleOrders : [];
  return buildStoreLedger(orders, copperKettlePayouts(scenario), copperKettleClock(scenario));
}
