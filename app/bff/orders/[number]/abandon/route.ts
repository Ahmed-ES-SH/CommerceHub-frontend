import type { NextRequest } from "next/server";
import { bffUnauthenticated, refuseForeignRequest } from "@/app/helpers/global/bffResponse";
import { answerWithOrderState } from "@/app/helpers/website/answerWithOrderState";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

/** Laravel may call Stripe twice, 10 seconds each: close the payment page, and read why Stripe refused. */
const ABANDON_TIMEOUT_MS = 25_000;

/** Seconds the host lets this route run: longer than the wait for Laravel. */
export const maxDuration = 35;

type OrderRouteContext = { params: Promise<{ number: string }> };

/** POST /bff/orders/{number}/abandon: ends an unpaid order and frees its items. */
export async function POST(request: NextRequest, { params }: OrderRouteContext) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const { number } = await params;

  return answerWithOrderState(request, number, {
    method: "POST",
    action: "abandon",
    token,
    timeoutMs: ABANDON_TIMEOUT_MS,
  });
}
