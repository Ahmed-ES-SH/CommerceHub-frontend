import { PLATFORM_FEE_RATE, SALE_HOLD_MS } from "@/app/lib/dashboard/vendorConstants";
import type { VendorLedgerEntry, VendorPayout } from "@/app/lib/dashboard/vendorTypes";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders";

type PaidOrder = MockOrderRecord & { paid_at: string };
type RefundedOrder = PaidOrder & { refunded_at: string };

function paid(order: MockOrderRecord): order is PaidOrder {
  return order.paid_at !== null;
}

function refunded(order: PaidOrder): order is RefundedOrder {
  return order.refunded_at !== null;
}

function holdEndsAt(paidAt: string): string {
  return new Date(new Date(paidAt).getTime() + SALE_HOLD_MS).toISOString();
}

function holdState(availableAt: string | null, now: string): VendorLedgerEntry["hold_state"] {
  return !availableAt || new Date(availableAt) <= new Date(now) ? "available" : "on_hold";
}

export function platformFeeCents(order: MockOrderRecord): number {
  return Math.round((order.totals.subtotal_cents - order.totals.discount_cents) * PLATFORM_FEE_RATE);
}

function saleEntry(order: PaidOrder, now: string): VendorLedgerEntry {
  const fee = platformFeeCents(order);
  const availableAt = holdEndsAt(order.paid_at);
  return {
    id: `led-sale-${order.number}`,
    type: "sale",
    amount_cents: order.totals.grand_total_cents - fee,
    order_number: order.number,
    order_total_cents: order.totals.grand_total_cents,
    platform_fee_cents: fee,
    available_at: availableAt,
    hold_state: holdState(availableAt, now),
    created_at: order.placed_at,
    reference: null,
    note: null,
  };
}

function refundEntry(order: RefundedOrder, now: string): VendorLedgerEntry {
  const holdEnd = holdEndsAt(order.paid_at);
  const availableAt = new Date(order.refunded_at) <= new Date(holdEnd) ? holdEnd : order.refunded_at;
  return {
    id: `led-refund-${order.number}`,
    type: "refund",
    amount_cents: -(order.totals.grand_total_cents - platformFeeCents(order)),
    order_number: order.number,
    order_total_cents: null,
    platform_fee_cents: null,
    available_at: availableAt,
    hold_state: holdState(availableAt, now),
    created_at: order.refunded_at,
    reference: null,
    note: null,
  };
}

function payoutEntry(payout: VendorPayout): VendorLedgerEntry {
  return {
    id: `led-${payout.id}`,
    type: "payout",
    amount_cents: -payout.amount_cents,
    order_number: null,
    order_total_cents: null,
    platform_fee_cents: null,
    available_at: null,
    hold_state: "available",
    created_at: payout.created_at,
    reference: payout.reference,
    note: payout.note,
  };
}

export function buildStoreLedger(
  orders: MockOrderRecord[],
  payouts: VendorPayout[],
  now: string,
): VendorLedgerEntry[] {
  return [
    ...orders.filter(paid).map((order) => saleEntry(order, now)),
    ...orders.filter((order): order is RefundedOrder => paid(order) && refunded(order)).map((order) => refundEntry(order, now)),
    ...payouts.map(payoutEntry),
  ].sort((first, second) => second.created_at.localeCompare(first.created_at));
}
