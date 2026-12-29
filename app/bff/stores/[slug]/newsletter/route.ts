import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { apiPathSegment } from "@/app/helpers/global/apiPathSegment";
import {
  bffAccepted,
  bffBadRequest,
  bffFailure,
  bffLocale,
  bffNotFound,
  readBffBody,
  refuseForeignRequest,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

type NewsletterRouteContext = { params: Promise<{ slug: string }> };

// Laravel checks the values; this only checks that they can be sent on.
const signUpSchema = z.object({ email: z.string(), consent: z.boolean(), website: z.string() });

/*
  POST /bff/stores/{slug}/newsletter: joins the store's list, signed in or not.
  The answer is the same for every address, so it never says who is on the list.
*/
export async function POST(request: NextRequest, { params }: NewsletterRouteContext) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const slug = apiPathSegment((await params).slug);
  if (slug === null) return bffNotFound();
  const body = await readBffBody(request, signUpSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel({
    method: "POST",
    path: `/api/stores/${slug}/newsletter`,
    body,
    // Laravel counts an ended session as a guest, so this never answers 401.
    token: request.cookies.get(SESSION_COOKIE)?.value,
    locale: bffLocale(request),
    clientIp: clientIp(request.headers),
  });
  return answer.kind === "ok" ? bffAccepted() : bffFailure(answer);
}
