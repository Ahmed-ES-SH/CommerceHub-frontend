import type { NextRequest } from "next/server";
import {
  bffAccepted,
  bffFailure,
  bffLocale,
  bffUnauthenticated,
  refuseForeignRequest,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

/* Sends a new code to the address of the signed-in person. */
export async function POST(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();

  const answer = await callLaravel({
    method: "POST",
    path: "/api/auth/email/code",
    token,
    // The email is written in this language.
    locale: bffLocale(request),
    clientIp: clientIp(request.headers),
  });
  return answer.kind === "ok" ? bffAccepted() : bffFailure(answer);
}
