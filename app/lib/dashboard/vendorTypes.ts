import type { CategoryRef, ImageResource } from "@/app/lib/global/catalogTypes";
import type {
  FulfillmentStatus,
  OrderStatus,
  PaymentStatus,
  StoreStatus,
} from "@/app/lib/global/orderTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";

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
  price_from_cents: number;
  price_to_cents: number;
};

/** One option's units, as the list's warnings and the Adjust stock panel read them. */
export type VendorStockOption = {
  id: string;
  title: string;
  sku: string;
  on_hand: number;
  reserved: number;
  available: number;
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
  price_from_cents: number;
  price_to_cents: number;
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

/** The balance page: the two figures, the bar and the four numbers (build notes 9). */
export type VendorBalanceSummary = {
  balance: VendorBalance;
  totals: {
    customers_paid_cents: number;
    orders_count: number;
    platform_fee_cents: number;
    paid_out_cents: number;
    payouts_count: number;
    balance_cents: number;
  };
  pending_days: VendorPendingDay[];
  /** The money on hold beyond the next three days. */
  later_cents: number;
  /** "How one sale becomes your share" (build notes 9). */
  example_sale: {
    order_number: string;
    order_total_cents: number;
    /** What the fee was taken from: the items after discounts, without tax and shipping. */
    fee_base_cents: number;
    platform_fee_cents: number;
    share_cents: number;
    items: { name: string; qty: number }[];
  } | null;
  payouts: VendorPayout[];
  has_hold: boolean;
};

/** One row of the orders list, in the seller's view (build notes 7). */
export type VendorOrderSummary = {
  id: string;
  number: string;
  placed_at: string;
  status: OrderStatus;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
  customer: { id: string; name: string };
  /** Where the order goes, so "Next to prepare" reads "Name, City". */
  ship_city: string;
  total_cents: number;
  item_count: number;
  first_item: { name: string; image: ImageResource | null; icon: ProductIconName };
};

/** The store's settings (build notes 8). */
export type VendorStoreSettings = {
  name: string;
  slug: string;
  description: string;
  /** The photo on the store's card and in the street directory. */
  hero_image: { url: string } | null;
  logo: { urls: string } | null;
  category: { slug: string };
  theme: { primary_color: string; typeface: StoreFaceId };
  status: StoreStatus;
  /** Why the store was rejected or suspended, as the frame's banner says it. */
  reason: string | null;
  approved_at: string | null;
  /** The products shoppers can see in the store. */
  product_count: number;
  /** A store with orders can never be deleted (build notes 8). */
  has_orders: boolean;
  /** The shared demo store can never be deleted. */
  is_demo: boolean;
};
