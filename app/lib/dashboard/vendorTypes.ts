import type { CategoryRef, ImageResource, Paginated } from "@/app/lib/global/catalogTypes";
import type {
  FulfillmentStatus,
  OrderStatus,
  PaymentStatus,
  OrderImage,
} from "@/app/lib/global/orderTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

/*
  The vendor dashboard's own types (data-model.md, Product and Money of a
  store). They follow the API's shapes, so the helpers change and the pages
  do not when the real API lands.
*/

export const vendorProductStatuses = ["draft", "active", "archived"] as const;
/** data-model.md, Product.status: on sale, draft or archived. */
export type VendorProductStatus = (typeof vendorProductStatuses)[number];

/** data-model.md, Product.featured_status: where the product stands on the home page. */
export type VendorFeaturedStatus = "none" | "nominated" | "approved" | "rejected";

export const vendorLedgerTypes = ["sale", "refund", "payout"] as const;
/** data-model.md, Money of a store: LedgerEntry.type. */
export type VendorLedgerType = (typeof vendorLedgerTypes)[number];

export type VendorProductVariant = {
  id: string;
  sku: string;
  title: string;
  attributes: { name: string; value: string }[];
  price_cents: number;
  compare_at_price_cents: number | null;
  /** Units in the shop: what is on hand, reserved and still sellable. */
  on_hand: number;
  /** Held for orders that wait for payment (build notes 5, Adjust stock). */
  reserved: number;
  /** What shoppers can still buy: on hand minus reserved. */
  available: number;
  status: "active" | "archived";
  /** Its saved place among the product's options: the lowest comes first. */
  position: number;
};

export type VendorProduct = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: CategoryRef | null;
  status: VendorProductStatus;
  featured_status: VendorFeaturedStatus;
  images: ImageResource[];
  icon: ProductIconName;
  variants: VendorProductVariant[];
  /** Null while no option is on sale. */
  price_from_cents: number | null;
  price_to_cents: number | null;
};

/** One option's units, as the list's warnings and the Adjust stock panel read them. */
export type VendorStockOption = {
  /** The variant's id: `variant_id` of a stock change, whose `on_hand_seen` is `on_hand`. */
  id: string;
  title: string;
  sku: string;
  on_hand: number;
  reserved: number;
  available: number;
};

/** One change of an option's stock on hand, as the product's history lists it. */
export type VendorStockMovement = {
  id: string;
  /** The option it changed: VendorProductVariant.id. */
  variant_id: string;
  /** A sale, a restock or the seller's own change. */
  type: "commit" | "restock" | "adjustment";
  /** Signed: negative when units left. */
  on_hand_delta: number;
  on_hand_after: number;
  note: string | null;
  created_at: string;
};

/** One row of the products list (build notes 5). */
export type VendorProductSummary = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: CategoryRef | null;
  status: VendorProductStatus;
  featured_status: VendorFeaturedStatus;
  /** Null while no option is on sale. */
  price_from_cents: number | null;
  price_to_cents: number | null;
  compare_at_from_cents: number | null;
  on_hand: number;
  reserved: number;
  available: number;
  variants_count: number;
  image: ImageResource | null;
  icon: ProductIconName;
  /** The table's badge: a variant is nearly sold out. */
  low_stock: boolean;
  sold_out: boolean;
  /** The options on the shelf, with their units (the Adjust stock panel's rows). */
  options: VendorStockOption[];
  /** The options that are nearly gone, named in the row ("Rust: 2 left"). */
  low_options: VendorStockOption[];
};

/** How many products each filter of the list holds (`meta.counts`). */
export type ProductCounts = Record<VendorProductStatus | "all" | "low_stock" | "sold_out", number>;

/** The filters of the products list, as the address holds them. */
export type VendorProductFilters = {
  status?: string;
  q?: string;
  sort?: string;
  page?: number;
};

export type VendorProductList = Paginated<VendorProductSummary> & { counts: ProductCounts };

/** `ok: false` is a list that couldn't be read, never an empty one. */
export type VendorProductsPageResult = { ok: true; list: VendorProductList } | { ok: false };

/** What the Adjust stock panel reads of a product. The product form passes one option. */
export type StockPanelProduct = Pick<VendorProductSummary, "id" | "name" | "icon" | "options"> & {
  image: Pick<ImageResource, "url" | "alt_text"> | null;
  /** What the message after a save names, when the panel holds only one option of several. */
  saved_as?: string;
};

/** A product with little stock, as the Overview's list shows it (build notes 4). */
export type VendorLowStock = {
  product_id: string;
  name: string;
  /** The product's first photo, or null; otherwise the row shows its icon. */
  image: ImageResource | null;
  icon: ProductIconName;
  /** The option that runs out, when the product has more than one. */
  variant_title: string | null;
  available: number;
  sold_out: boolean;
};

/** data-model.md, Money of a store: Balance. */
export type VendorBalance = {
  available_cents: number;
  pending_cents: number;
  /** When the next money on hold becomes available. */
  next_available_at: string | null;
  next_available_cents: number;
};

/** data-model.md, Money of a store: LedgerEntry. */
export type VendorLedgerEntry = {
  id: string;
  type: VendorLedgerType;
  amount_cents: number;
  order_number: string | null;
  order_total_cents: number | null;
  platform_fee_cents: number | null;
  /** When the money this entry moves becomes available. */
  available_at: string | null;
  /** "on_hold" while the money waits for the hold to end, "available" after it. */
  hold_state: "on_hold" | "available";
  /** A refund only: where it was taken from. It doesn't change when the hold ends. */
  taken_from: "pending" | "available" | null;
  created_at: string;
  reference: string | null;
  note: string | null;
};

/** A day of money still on hold (build notes 9, the bar above the history). */
export type VendorPendingDay = {
  date: string;
  amount_cents: number;
};

/** data-model.md, Payout: what the CommerceHub team recorded. */
export type VendorPayout = {
  id: string;
  amount_cents: number;
  reference: string | null;
  note: string | null;
  created_at: string;
};

/** How the balance adds up: paid by customers, less the fee and the payouts. */
export type VendorBalanceTotals = {
  customers_paid_cents: number;
  orders_count: number;
  platform_fee_cents: number;
  paid_out_cents: number;
  payouts_count: number;
  balance_cents: number;
};

/** A refund behind a debt. `amount_cents` is negative, as in the history. */
export type VendorOwedRefund = Pick<VendorLedgerEntry, "id" | "amount_cents" | "created_at"> & {
  order_number: string;
};

/** The store's money as GET /vendor/balance adds it up. */
export type VendorBalanceReport = Pick<VendorBalance, "available_cents" | "pending_cents"> & {
  totals: VendorBalanceTotals;
  /** The next three UTC days, at most, on which money on hold is released (`release_days`). */
  pending_days: VendorPendingDay[];
  /** The money on hold after those days. */
  later_cents: number;
  /** Empty unless the balance is below zero. Newest first. */
  owed_refunds: VendorOwedRefund[];
};

/** One page of the history. The counts are of every entry, whatever the filter. */
export type VendorLedgerList = Paginated<VendorLedgerEntry> & {
  counts: Record<VendorLedgerType, number>;
};

/** `ok: false` when any read failed, so the page never shows a balance it doesn't know. */
export type VendorBalanceLoad =
  | {
      ok: true;
      summary: VendorBalanceReport;
      history: VendorLedgerList;
      /** The newest few; `summary.totals.payouts_count` counts them all. */
      payouts: VendorPayout[];
    }
  | { ok: false };

/** One row of the orders list, in the seller's view (build notes 7). */
export type VendorOrderSummary = {
  id: string;
  number: string;
  placed_at: string;
  status: OrderStatus;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
  customer: { name: string };
  /** Where the order goes, so "Next to prepare" reads "Name, City". */
  ship_city: string;
  total_cents: number;
  item_count: number;
  first_item: { name: string; image: OrderImage | null; icon: ProductIconName };
};
