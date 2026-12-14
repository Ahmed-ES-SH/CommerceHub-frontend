import { stockSummary } from "@/app/helpers/dashboard/vendorStock";
import { LIST_PER_PAGE } from "@/app/lib/dashboard/vendorConstants";
import { COPPER_KETTLE_SLUG } from "@/app/lib/dashboard/mockData/copperKettleOrders";
import type {
  VendorBalance,
  VendorLedgerEntry,
  VendorOrderSummary,
  VendorPendingDay,
  VendorProduct,
  VendorProductSummary,
  VendorProductVariant,
  VendorStockOption,
} from "@/app/lib/dashboard/vendorTypes";
import { mockAllStores } from "@/app/lib/global/mockData";
import type { Paginated, StoreCard } from "@/app/lib/global/catalogTypes";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders";

/*
  Lookups over the vendor's sample data, shared by the data helpers in this
  folder. When the real API lands, the helpers call it instead and this file
  goes.
*/

const storeBySlug = new Map(mockAllStores.map((store) => [store.slug, store]));

/** The store's public card: the catalogue's record of Copper Kettle. */
export function vendorStoreCard(): StoreCard {
  const store = storeBySlug.get(COPPER_KETTLE_SLUG);
  if (!store) throw new Error(`The sample store "${COPPER_KETTLE_SLUG}" is missing`);
  return store;
}

/** One row of the orders list, in the seller's view (build notes 7). */
export function toOrderSummary(order: MockOrderRecord): VendorOrderSummary {
  const first = order.items[0];
  return {
    id: order.id,
    number: order.number,
    placed_at: order.placed_at,
    status: order.status,
    payment_status: order.payment_status,
    fulfillment_status: order.fulfillment_status,
    customer: { id: order.customer.id, name: order.customer.name },
    ship_city: order.shipping_address.city,
    total_cents: order.totals.grand_total_cents,
    item_count: order.items.reduce((sum, item) => sum + item.qty, 0),
    first_item: { name: first.product_name, image: first.image, icon: first.icon },
  };
}

/** The versions of a product that are on the shelf; an archived one is not. */
export function activeVariants(product: VendorProduct): VendorProductVariant[] {
  return product.variants.filter((variant) => variant.status === "active");
}

/** The units of each option on the shelf, as the list and the Adjust stock panel read them. */
function stockOptions(product: VendorProduct): VendorStockOption[] {
  return activeVariants(product).map((variant) => ({
    id: variant.id,
    title: variant.title,
    sku: variant.sku,
    on_hand: variant.on_hand,
    reserved: variant.reserved,
    available: variant.available,
  }));
}

/** One row of the products list (build notes 5). */
export function toProductSummary(product: VendorProduct): VendorProductSummary {
  const options = stockOptions(product);
  const cheapest = product.variants.reduce((low, variant) =>
    variant.price_cents < low.price_cents ? variant : low,
  );
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    category: product.category,
    status: product.status,
    featured_status: product.featured_status,
    price_from_cents: product.price_from_cents,
    price_to_cents: product.price_to_cents,
    compare_at_from_cents: cheapest.compare_at_price_cents,
    ...stockSummary(product.status, options),
    variants_count: product.variants.length,
    image: product.images[0] ?? null,
    icon: product.icon,
    options,
  };
}

/** The table's badge: a variant is nearly sold out (build notes 5). */
export function isLowStock(product: VendorProduct): boolean {
  return stockSummary(product.status, stockOptions(product)).low_stock;
}

/** The table's badge: nothing of the product can be sold any more. */
export function isSoldOut(product: VendorProduct): boolean {
  return stockSummary(product.status, stockOptions(product)).sold_out;
}

/** The page of a list, with the meta the API's paginated answers carry. */
export function vendorPage<T>(items: T[], page = 1): Paginated<T> {
  const lastPage = Math.max(1, Math.ceil(items.length / LIST_PER_PAGE));
  // An address that names no page, or one that is not a number, opens the
  // first page, the way the search page reads its page.
  const wanted = Number.parseInt(String(page), 10) || 1;
  const current = Math.min(Math.max(1, wanted), lastPage);
  return {
    data: items.slice((current - 1) * LIST_PER_PAGE, current * LIST_PER_PAGE),
    meta: {
      current_page: current,
      last_page: lastPage,
      per_page: LIST_PER_PAGE,
      total: items.length,
    },
  };
}

/** The seller's search: the name and the description of the product. */
export function matchesTerm(product: VendorProduct, term: string): boolean {
  const needle = term.trim().toLocaleLowerCase();
  if (!needle) return true;
  return `${product.name} ${product.description}`.toLocaleLowerCase().includes(needle);
}

/**
  The filter value of the address, when it names one the API knows. A value
  the API does not know falls back to no filter at all, the way the search
  page falls back on an unknown word.
*/
export function filterValue<T extends string>(
  requested: string | undefined,
  allowed: readonly T[],
): T | null {
  return allowed.find((item) => item === requested) ?? null;
}

/** The orders that are confirmed, paid and waiting to be packed. */
export function ordersToPrepare(orders: MockOrderRecord[]): MockOrderRecord[] {
  return orders
    .filter((candidate) => candidate.status === "confirmed")
    .filter((candidate) => candidate.payment_status === "paid")
    .filter((candidate) => candidate.fulfillment_status === "unfulfilled");
}

/** The oldest order that is confirmed, paid and waiting to be packed. */
export function nextToPrepare(orders: MockOrderRecord[]): VendorOrderSummary | null {
  const order = ordersToPrepare(orders).at(-1);
  return order ? toOrderSummary(order) : null;
}

/** The money still on hold, grouped by the day it becomes available (build notes 9). */
export function pendingDays(entries: VendorLedgerEntry[]): VendorPendingDay[] {
  const totals = new Map<string, number>();
  for (const entry of entries) {
    if (entry.hold_state !== "on_hold" || !entry.available_at) continue;
    const day = entry.available_at.slice(0, 10);
    totals.set(day, (totals.get(day) ?? 0) + entry.amount_cents);
  }
  return [...totals.entries()]
    .map(([date, amount_cents]) => ({ date, amount_cents }))
    // A sale refunded during its hold adds up to nothing, so the day is skipped.
    .filter((day) => day.amount_cents !== 0)
    .sort((first, second) => first.date.localeCompare(second.date));
}

/** The next money that comes off the hold, and how much of it there is. */
function nextOnHold(
  entries: VendorLedgerEntry[],
): { at: string; cents: number } | null {
  const first = pendingDays(entries)[0];
  if (!first) return null;
  const entry = entries.find(
    (candidate) =>
      candidate.hold_state === "on_hold" && candidate.available_at?.startsWith(first.date),
  );
  return entry?.available_at ? { at: entry.available_at, cents: first.amount_cents } : null;
}

/** The store's balance: what is ready to be paid out and what is on hold. */
export function vendorBalance(entries: VendorLedgerEntry[]): VendorBalance {
  const sum = (state: VendorLedgerEntry["hold_state"]) =>
    entries
      .filter((entry) => entry.hold_state === state)
      .reduce((total, entry) => total + entry.amount_cents, 0);
  const next = nextOnHold(entries);
  return {
    available_cents: sum("available"),
    pending_cents: sum("on_hold"),
    next_available_at: next?.at ?? null,
    next_available_cents: next?.cents ?? 0,
  };
}
