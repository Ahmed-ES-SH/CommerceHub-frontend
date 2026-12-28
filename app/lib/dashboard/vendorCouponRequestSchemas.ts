import * as z from "zod/mini";
import { storeIdSchema } from "@/app/lib/dashboard/vendorStoreSchemas";

/*
  What the browser sends to the /bff handlers of a coupon: the API's own field
  names (contracts/vendor.md, Coupons). Laravel checks the values; these only
  check that they can be sent on. `store_id` is the store the page shows.
*/

/** `null` takes a minimum, a date or a limit away. */
const settingFields = {
  amount_cents: z.optional(z.nullable(z.number())),
  percent_bps: z.optional(z.nullable(z.number())),
  min_subtotal_cents: z.optional(z.nullable(z.number())),
  starts_at: z.optional(z.nullable(z.string())),
  expires_at: z.optional(z.nullable(z.string())),
  usage_limit: z.optional(z.nullable(z.number())),
};

export const newCouponSchema = z.object({
  store_id: storeIdSchema,
  code: z.string(),
  type: z.string(),
  ...settingFields,
  is_active: z.boolean(),
});

/** The code and the type never change, so they are not passed on. */
export const couponChangesSchema = z.object({
  store_id: storeIdSchema,
  ...settingFields,
  is_active: z.optional(z.boolean()),
});
