import { toHistoryEntry, toOrderBody, toOrderHeader, toOrderItem } from "@/app/helpers/global/orderMappers";
import { mapItemImage } from "@/app/helpers/website/cartMappers";
import { NEUTRAL_PRODUCT_ICON } from "@/app/helpers/website/catalogFallback";
import type { VendorOrderList } from "@/app/lib/dashboard/orderListTypes";
import type {
  ApiVendorOrder,
  ApiVendorOrderList,
  ApiVendorOrderSummary,
} from "@/app/lib/dashboard/vendorOrderSchemas";
import type { VendorOrderSummary } from "@/app/lib/dashboard/vendorTypes";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/* How the seller's answers map onto vendorTypes.ts and orderTypes.ts. */

function toSummary(record: ApiVendorOrderSummary): VendorOrderSummary {
  const { product_name, image } = record.first_item;
  return {
    ...toOrderHeader(record),
    customer: { name: record.customer_name },
    ship_city: record.ship_city,
    total_cents: record.grand_total_cents,
    item_count: record.item_count,
    // The row names no product address, so there is no icon of its own to draw.
    first_item: { name: product_name, image: mapItemImage(image, product_name), icon: NEUTRAL_PRODUCT_ICON },
  };
}

export function toVendorOrderList({ data, meta }: ApiVendorOrderList): VendorOrderList {
  const { counts, confirmed_by_delivery, next_to_prepare, ...page } = meta;
  return {
    data: data.map(toSummary),
    meta: page,
    counts,
    confirmed_by_delivery,
    next_to_prepare: next_to_prepare && toSummary(next_to_prepare),
  };
}

export function toVendorOrderDetails(record: ApiVendorOrder): VendorOrder {
  return {
    ...toOrderBody(record),
    items: record.items.map(toOrderItem),
    history: record.history.map(toHistoryEntry),
    customer: { name: record.customer_name },
    platform_fee_cents: record.platform_fee_cents,
    fee_base_cents: record.fee_base_cents,
    vendor_share_cents: record.vendor_share_cents,
    available_at: record.available_at,
    reversed_share_cents: record.reversed_share_cents,
    reversed_at: record.reversed_at,
    restocked_at: record.restocked_at,
    newer_number: record.newer_number,
    older_number: record.older_number,
  };
}
