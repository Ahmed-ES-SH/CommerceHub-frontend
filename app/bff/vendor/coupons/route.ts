import type { NextRequest } from "next/server";
import { answerWithCoupon } from "@/app/helpers/dashboard/answerWithCoupon";
import { bffBadRequest, bffWriteToken, readBffBody } from "@/app/helpers/global/bffResponse";
import { newCouponSchema } from "@/app/lib/dashboard/vendorCouponRequestSchemas";
import { apiVendorCouponAnswerSchema } from "@/app/lib/dashboard/vendorCouponSchemas";

export async function POST(request: NextRequest) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const body = await readBffBody(request, newCouponSchema);
  if (!body) return bffBadRequest();

  return answerWithCoupon(
    request,
    { method: "POST", path: "/api/vendor/coupons", body, token },
    apiVendorCouponAnswerSchema,
    201,
  );
}
