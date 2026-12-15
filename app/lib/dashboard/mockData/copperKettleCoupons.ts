import type { Coupon } from "@/app/lib/dashboard/couponTypes";

/*
  Copper Kettle's coupons, newest first (build notes 20). KILN10 is the
  coupon of order CH-000120 and of the checkout page; the others are invented.

  The API holds the first and the last moment of a day in the seller's time
  zone. The sample holds the middle of the day instead, so the design's dates
  read the same wherever the page is reviewed.
*/
export const copperKettleCoupons: Coupon[] = [
  {
    id: "cpn-6",
    code: "KILN10",
    type: "percentage",
    percent_bps: 1000,
    amount_cents: null,
    min_subtotal_cents: 5000,
    starts_at: "2026-11-20T11:00:00Z",
    expires_at: "2026-12-31T11:00:00Z",
    usage_limit: 50,
    used_count: 4,
    is_active: true,
  },
  {
    id: "cpn-5",
    code: "SHELF20",
    type: "fixed",
    percent_bps: null,
    amount_cents: 2000,
    min_subtotal_cents: 15000,
    starts_at: "2026-12-01T11:00:00Z",
    expires_at: null,
    usage_limit: null,
    used_count: 1,
    is_active: true,
  },
  {
    id: "cpn-4",
    code: "NEWYEAR15",
    type: "percentage",
    percent_bps: 1500,
    amount_cents: null,
    min_subtotal_cents: 6000,
    starts_at: "2027-01-01T11:00:00Z",
    expires_at: "2027-01-10T11:00:00Z",
    usage_limit: 100,
    used_count: 0,
    is_active: true,
  },
  {
    id: "cpn-3",
    code: "SECONDS5",
    type: "fixed",
    percent_bps: null,
    amount_cents: 500,
    min_subtotal_cents: 2500,
    starts_at: "2026-11-16T11:00:00Z",
    expires_at: null,
    usage_limit: 5,
    used_count: 5,
    is_active: true,
  },
  {
    id: "cpn-2",
    code: "OPENING15",
    type: "percentage",
    percent_bps: 1500,
    amount_cents: null,
    min_subtotal_cents: null,
    starts_at: "2026-11-09T11:00:00Z",
    expires_at: "2026-11-23T11:00:00Z",
    usage_limit: 20,
    used_count: 3,
    is_active: true,
  },
  {
    id: "cpn-1",
    code: "TEATIME8",
    type: "fixed",
    percent_bps: null,
    amount_cents: 800,
    min_subtotal_cents: 4000,
    starts_at: null,
    expires_at: null,
    usage_limit: null,
    used_count: 0,
    is_active: false,
  },
];

/** Eight older coupons, so the list has a second page. */
export const olderCoupons: Coupon[] = Array.from({ length: 8 }, (_, index) => ({
  id: `cpn-old-${8 - index}`,
  code: `MARKET-${8 - index}`,
  type: "fixed",
  percent_bps: null,
  amount_cents: 300,
  min_subtotal_cents: null,
  starts_at: null,
  expires_at: null,
  usage_limit: null,
  used_count: 2,
  is_active: false,
}));
