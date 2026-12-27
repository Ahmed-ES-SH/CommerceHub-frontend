import type {
  ApiLedgerType,
  ApiVendorBalance,
  ApiVendorLedger,
  ApiVendorLedgerEntry,
  ApiVendorPayout,
} from "@/app/lib/dashboard/vendorBalanceSchemas";
import type {
  VendorBalanceReport,
  VendorLedgerEntry,
  VendorLedgerList,
  VendorLedgerType,
  VendorPayout,
} from "@/app/lib/dashboard/vendorTypes";

/* How the store's money maps onto vendorTypes.ts, and the history's names both ways. */

export const API_LEDGER_TYPE: Record<VendorLedgerType, ApiLedgerType> = {
  sale: "sale_credit",
  refund: "refund_debit",
  payout: "payout_debit",
};

const PAGE_LEDGER_TYPE: Record<ApiLedgerType, VendorLedgerType> = {
  sale_credit: "sale",
  refund_debit: "refund",
  payout_debit: "payout",
};

export function toVendorBalanceReport(record: ApiVendorBalance): VendorBalanceReport {
  const { release_days, owed_refunds, ...figures } = record;
  return {
    ...figures,
    pending_days: release_days,
    owed_refunds: owed_refunds.map((refund) => ({ ...refund, id: String(refund.id) })),
  };
}

function toLedgerEntry(record: ApiVendorLedgerEntry): VendorLedgerEntry {
  return {
    id: String(record.id),
    type: PAGE_LEDGER_TYPE[record.type],
    amount_cents: record.amount_cents,
    order_number: record.order?.number ?? null,
    order_total_cents: record.order_total_cents,
    platform_fee_cents: record.platform_fee_cents,
    available_at: record.available_at,
    hold_state: record.on_hold ? "on_hold" : "available",
    taken_from: record.taken_from,
    created_at: record.created_at,
    reference: record.reference,
    note: record.note,
  };
}

export function toVendorLedgerList({ data, meta }: ApiVendorLedger): VendorLedgerList {
  const { counts, ...page } = meta;
  return {
    data: data.map(toLedgerEntry),
    meta: page,
    counts: { sale: counts.sale_credit, refund: counts.refund_debit, payout: counts.payout_debit },
  };
}

export function toVendorPayout({ id, paid_at, ...payout }: ApiVendorPayout): VendorPayout {
  return { ...payout, id: String(id), created_at: paid_at };
}
