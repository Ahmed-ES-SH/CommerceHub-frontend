import type { NextRequest } from "next/server";
import {
  bffBadRequest,
  bffFailure,
  bffJson,
  bffLocale,
  bffNotFound,
  bffUnauthenticated,
  readBffBody,
  refuseForeignRequest,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { checkoutApiPath } from "@/app/helpers/website/checkoutApiPath";
import { toStartedCheckout } from "@/app/helpers/website/checkoutMappers";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";
import { apiStartedCheckoutAnswerSchema, payBodySchema } from "@/app/lib/website/checkoutSchemas";

/*
  Laravel may call Stripe three times, 10 seconds each: close an older payment
  page, read why Stripe refused, and open this one.
*/
const PAY_TIMEOUT_MS = 35_000;

/** Seconds the host lets this route run: longer than the wait for Laravel. */
export const maxDuration = 45;

type PayRouteContext = { params: Promise<{ storeSlug: string }> };

/*
  POST /bff/checkout/{storeSlug}: makes the order, or finds the unpaid one of
  the same bag and code, and answers with its payment page. A refused code makes
  no order. The address is passed on and never logged. The language decides
  where Stripe sends the shopper back.
*/
export async function POST(request: NextRequest, { params }: PayRouteContext) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const body = await readBffBody(request, payBodySchema);
  if (!body) return bffBadRequest();
  const path = checkoutApiPath((await params).storeSlug);
  if (!path) return bffNotFound();

  const answer = await callLaravel(
    {
      method: "POST",
      path,
      body,
      token,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
      timeoutMs: PAY_TIMEOUT_MS,
    },
    apiStartedCheckoutAnswerSchema,
  );
  return answer.kind === "ok" ? bffJson({ data: toStartedCheckout(answer.data.data) }) : bffFailure(answer);
}
