import { mapItemImage } from "@/app/helpers/website/cartMappers";
import { NEUTRAL_PRODUCT_ICON } from "@/app/helpers/website/catalogFallback";
import { toOrderItem } from "@/app/helpers/global/orderMappers";
import type {
  ApiCouponExample,
  ApiSavedCoupon,
  ApiVendorCoupon,
  ApiVendorCouponList,
} from "@/app/lib/dashboard/vendorCouponSchemas";
import type {
  Coupon,
  CouponExample,
  CouponExampleItem,
  CouponLastUse,
  CouponPreview,
  VendorCouponList,
} from "@/app/lib/dashboard/couponTypes";
import type { StoreRef } from "@/app/lib/global/catalogTypes";

/* How Laravel's coupon answers map onto couponTypes.ts, on the server and in the browser. */

export function toCoupon(record: ApiVendorCoupon): Coupon {
  return { ...record, id: String(record.id) };
}

/** One coupon asked for by its id: the coupon, and apart from it when it was last used. */
export function toSavedCoupon({ last_used_at, ...record }: ApiSavedCoupon) {
  return { coupon: toCoupon(record), last_used_at };
}

type ApiList = ApiVendorCouponList["meta"];

function toLastUse({ coupon, items, ...order }: NonNullable<ApiList["last_use"]>): CouponLastUse {
  return { ...order, coupon: toCoupon(coupon), items: items.map(toOrderItem) };
}

function toPreview(preview: NonNullable<ApiList["preview"]>): CouponPreview {
  return { ...preview, coupon: toCoupon(preview.coupon) };
}

export function toVendorCouponList(
  { data, meta }: ApiVendorCouponList,
  store: StoreRef,
): VendorCouponList {
  const { counts, total_all, now, newest_active, last_use, preview, ...page } = meta;
  return {
    data: data.map(toCoupon),
    meta: page,
    now,
    store,
    counts,
    total_all,
    newest_active: newest_active && toCoupon(newest_active),
    last_use: last_use && toLastUse(last_use),
    preview: preview && toPreview(preview),
  };
}

type ApiExampleItem = Extract<ApiCouponExample, { kind: "cart" }>["items"][number];

function toExampleItem(item: ApiExampleItem): CouponExampleItem {
  return {
    id: String(item.variant_id),
    product_name: item.product_name,
    variant_title: item.variant_label,
    qty: item.quantity,
    line_total_cents: item.line_total_cents,
    image: mapItemImage(item.image, item.product_name),
    // The line names no product address, so there is no icon of its own to draw.
    icon: NEUTRAL_PRODUCT_ICON,
  };
}

export function toCouponExample(example: ApiCouponExample): CouponExample {
  switch (example.kind) {
    case "cart":
    case "order_below_minimum":
      return { ...example, items: example.items.map(toExampleItem) };
    default:
      return example;
  }
}
