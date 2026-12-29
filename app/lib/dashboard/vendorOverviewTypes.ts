import type { VendorOrderList } from "@/app/lib/dashboard/orderListTypes";
import type {
  VendorBalance,
  VendorLowStock,
  VendorOrderSummary,
} from "@/app/lib/dashboard/vendorTypes";
import type { ImageResource, StoreCard } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

/* What the seller's Overview gets from its two reads. A failed read is never a zero. */

export type VendorOverviewData = {
  store: Pick<StoreCard, "slug" | "name" | "initials" | "logo" | "status">;
  /** The moment of the read. */
  today: string;
  /** `next_available_*` is the first day that brings money; null and 0 without one. */
  balance: VendorBalance;
  /** The oldest order that is confirmed, paid and not packed yet. */
  next_to_prepare: VendorOrderSummary | null;
  /** How many orders wait to be packed. */
  orders_to_prepare: number;
  /** Every order of the store, whatever its date. */
  orders_by_status: VendorOrderList["counts"];
  recent_orders: VendorOrderSummary[];
  /** The steps of a pending or rejected store; null for any other. */
  setup: { has_logo: boolean; has_products: boolean; has_landing_page: boolean } | null;
};

export type VendorBestSeller = {
  product_id: string;
  name: string;
  image: ImageResource | null;
  icon: ProductIconName;
  sold: number;
};

export type VendorStatsData = {
  /** What customers paid for the confirmed orders of the last 30 days. */
  revenue_cents: number;
  /** At most three, the most units first. */
  best_sellers: VendorBestSeller[];
  /** At most three, the fewest units first. */
  low_stock: VendorLowStock[];
};

export type VendorOverviewLoad = { ok: true; overview: VendorOverviewData } | { ok: false };

export type VendorStatsLoad = { ok: true; stats: VendorStatsData } | { ok: false };
