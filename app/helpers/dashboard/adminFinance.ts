import { vendorBalance } from "@/app/helpers/dashboard/vendorIndex";
import { buildStoreLedger } from "@/app/helpers/dashboard/storeLedger";
import { copperKettlePayouts } from "@/app/lib/dashboard/mockData/copperKettleLedger";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { adminNonCopperPayouts } from "@/app/lib/dashboard/mockData/adminPayouts";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import { SAMPLE_NOW } from "@/app/lib/dashboard/vendorConstants";
import type { AdminPayout, AdminScenario, AdminStoreBalance } from "@/app/lib/dashboard/adminTypes";
import type { VendorLedgerEntry, VendorPayout } from "@/app/lib/dashboard/vendorTypes";

const COPPER_KETTLE_SLUG = "copper-kettle";
const BYTE_BAZAAR_REFUNDED_SALE_CENTS = 6410;
/** The only stores with sales in the sample state "few-sales". */
const FEW_SALES_SLUGS = ["copper-kettle", "northwind-knits", "moss-and-mortar"];
/** More than all store balances together, for the sample state "negative-total". */
const OVERPAID_CENTS = 95000;

/** A store without sales in this sample state has no balance and no payouts either. */
function sellsInScenario(slug: string, scenario: AdminScenario): boolean {
  if (scenario === "empty" || scenario === "no-sales") return false;
  return scenario !== "few-sales" || FEW_SALES_SLUGS.includes(slug);
}

function payoutStore(slug: string): AdminPayout["store"] {
  const store = adminStoreRecords.find((candidate) => candidate.slug === slug);
  if (!store) throw new Error(`Unknown admin payout store: ${slug}`);
  return { id: store.id, slug, name: store.name, status: store.status };
}

function byteBazaarDebtPayout(): AdminPayout {
  const entries = buildStoreLedger(mockOrders.filter((order) => order.store.slug === "byte-bazaar"), [], SAMPLE_NOW);
  const rawBalance = vendorBalance(entries);
  return {
    id: "pay-byte-debt",
    amount_cents: rawBalance.available_cents + BYTE_BAZAAR_REFUNDED_SALE_CENTS,
    reference: "TR-2015",
    note: "Earlier paid sale was refunded.",
    created_at: "2026-12-07T09:00:00Z",
    store: payoutStore("byte-bazaar"),
    recorded_by: "Sara Nabil",
  };
}

function adminCopperPayouts(scenario: AdminScenario): VendorPayout[] {
  const payouts = copperKettlePayouts(scenario === "no-payouts" || scenario === "negative" ? scenario : "normal");
  if (scenario !== "negative-total") return payouts;
  const overpaid = { id: "pay-overpaid", amount_cents: OVERPAID_CENTS, reference: "TR-2042", note: null, created_at: "2026-12-12T09:00:00Z" };
  return [...payouts, overpaid];
}

export function adminPayoutRecords(scenario: AdminScenario): AdminPayout[] {
  if (scenario === "no-payouts") return [];
  const copper = adminCopperPayouts(scenario).map((payout) => ({
    ...payout,
    store: payoutStore(COPPER_KETTLE_SLUG),
    recorded_by: "Sara Nabil",
  }));
  const records = [
    ...adminNonCopperPayouts.map((payout) => ({ ...payout, store: payoutStore(payout.store.slug) })),
    byteBazaarDebtPayout(),
    ...copper,
  ];
  return records
    .filter((payout) => sellsInScenario(payout.store.slug, scenario))
    .sort((first, second) => second.created_at.localeCompare(first.created_at));
}

function payoutEntries(payouts: AdminPayout[]): VendorPayout[] {
  return payouts.map(({ id, amount_cents, reference, note, created_at }) => ({
    id, amount_cents, reference, note, created_at,
  }));
}

function balanceFromEntries(entries: VendorLedgerEntry[], paidOutCents: number): AdminStoreBalance {
  return { ...vendorBalance(entries), paid_out_cents: paidOutCents };
}

function storeBalance(slug: string, scenario: AdminScenario, payouts: AdminPayout[]): AdminStoreBalance {
  const storePayouts = payouts.filter((payout) => payout.store.slug === slug);
  const selectedOrders = mockOrders.filter((order) => order.store.slug === slug);
  const vendorPayouts = slug === COPPER_KETTLE_SLUG
    ? adminCopperPayouts(scenario)
    : payoutEntries(storePayouts);
  const entries = buildStoreLedger(selectedOrders, vendorPayouts, SAMPLE_NOW);
  return balanceFromEntries(entries, storePayouts.reduce((sum, payout) => sum + payout.amount_cents, 0));
}

export function adminStoreBalances(scenario: AdminScenario) {
  const payouts = adminPayoutRecords(scenario);
  return adminStoreRecords
    .filter((store) => sellsInScenario(store.slug, scenario))
    .map((store) => ({ store, balance: storeBalance(store.slug, scenario, payouts) }))
    .filter(({ store }) => mockOrders.some((order) => order.store.slug === store.slug && order.paid_at !== null));
}

/*
  A store's sales without the refunded ones. They come from the ledger that
  makes the balances, so commission, payouts and balances add up to the sales.
*/
export function adminStoreSales(slug: string) {
  const entries = buildStoreLedger(mockOrders.filter((order) => order.store.slug === slug), [], SAMPLE_NOW);
  const refunded = new Set(entries.filter((entry) => entry.type === "refund").map((entry) => entry.order_number));
  const sales = entries.filter((entry) => entry.type === "sale" && !refunded.has(entry.order_number));
  return {
    sales_volume_cents: sales.reduce((sum, sale) => sum + (sale.order_total_cents ?? 0), 0),
    commission_cents: sales.reduce((sum, sale) => sum + (sale.platform_fee_cents ?? 0), 0),
  };
}
