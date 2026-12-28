import { connection, type NextRequest } from "next/server";
import {
  bffFailure,
  bffJson,
  bffLocale,
  bffNotFound,
  bffUnauthenticated,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { checkoutApiPath } from "@/app/helpers/website/checkoutApiPath";
import { toCheckoutQuote } from "@/app/helpers/website/checkoutMappers";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";
import { apiQuoteAnswerSchema } from "@/app/lib/website/checkoutSchemas";

type QuoteRouteContext = { params: Promise<{ storeSlug: string }> };

/** The code as Laravel's query, or nothing: a code of spaces only is no code. */
function couponQuery(request: NextRequest): string {
  const coupon = request.nextUrl.searchParams.get("coupon")?.trim();
  return coupon ? `?${new URLSearchParams({ coupon })}` : "";
}

/*
  GET /bff/checkout/{storeSlug}/quote?coupon=: what the saved bag of one store
  costs now, with the code if it applies.
*/
export async function GET(request: NextRequest, { params }: QuoteRouteContext) {
  // Never prepared at build time: the answer belongs to one visitor.
  await connection();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const path = checkoutApiPath((await params).storeSlug);
  if (!path) return bffNotFound();

  const answer = await callLaravel(
    {
      method: "GET",
      path: `${path}/quote${couponQuery(request)}`,
      token,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
    },
    apiQuoteAnswerSchema,
  );
  return answer.kind === "ok" ? bffJson({ data: toCheckoutQuote(answer.data.data) }) : bffFailure(answer);
}
