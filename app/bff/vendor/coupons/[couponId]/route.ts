import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { answerWithCoupon } from "@/app/helpers/dashboard/answerWithCoupon";
import { readRecordIds } from "@/app/helpers/dashboard/answerWithProduct";
import {
  bffBadRequest,
  bffNotFound,
  bffWriteToken,
  readBffBody,
} from "@/app/helpers/global/bffResponse";
import { couponChangesSchema } from "@/app/lib/dashboard/vendorCouponRequestSchemas";
import { apiVendorCouponAnswerSchema } from "@/app/lib/dashboard/vendorCouponSchemas";
import { storeTargetSchema } from "@/app/lib/dashboard/vendorStoreSchemas";

type CouponRouteContext = { params: Promise<{ couponId: string }> };

export async function PATCH(request: NextRequest, { params }: CouponRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const body = await readBffBody(request, couponChangesSchema);
  if (!body) return bffBadRequest();

  return answerWithCoupon(
    request,
    { method: "PATCH", path: `/api/vendor/coupons/${ids.couponId}`, body, token },
    apiVendorCouponAnswerSchema,
  );
}

/** 204 when the coupon is deleted; 200 with the coupon when it was turned off instead. */
export async function DELETE(request: NextRequest, { params }: CouponRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const body = await readBffBody(request, storeTargetSchema);
  if (!body) return bffBadRequest();

  return answerWithCoupon(
    request,
    { method: "DELETE", path: `/api/vendor/coupons/${ids.couponId}`, body, token },
    z.optional(apiVendorCouponAnswerSchema),
  );
}
