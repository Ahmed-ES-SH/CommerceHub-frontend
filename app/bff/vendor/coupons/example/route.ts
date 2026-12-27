import { connection, type NextRequest } from "next/server";
import { answerWithCoupon } from "@/app/helpers/dashboard/answerWithCoupon";
import { bffUnauthenticated } from "@/app/helpers/global/bffResponse";
import { apiCouponExampleAnswerSchema } from "@/app/lib/dashboard/vendorCouponSchemas";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

/** What Laravel reads; anything else in the address stays here. */
const PARAMETERS = ["type", "amount_cents", "percent_bps", "min_subtotal_cents", "coupon_id"];

/** GET /bff/vendor/coupons/example: one cart without and with a discount. */
export async function GET(request: NextRequest) {
  // Never prepared at build time: the answer belongs to one visitor.
  await connection();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const query = new URLSearchParams();
  for (const name of PARAMETERS) {
    const value = request.nextUrl.searchParams.get(name);
    if (value !== null) query.set(name, value);
  }

  return answerWithCoupon(
    request,
    { method: "GET", path: `/api/vendor/coupons/example?${query}`, token },
    apiCouponExampleAnswerSchema,
  );
}
