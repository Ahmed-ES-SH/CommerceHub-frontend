import type { NextRequest } from "next/server";
import { bffEmpty, bffLocale, refuseForeignRequest } from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { clearSessionCookie, SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

/** The person waits for this call, and the cookie goes whatever it answers. */
const LOGOUT_TIMEOUT_MS = 3000;

/*
  Signing out always works for the person: the cookie goes even when Laravel
  is down or no longer knows the token. A token that could not be ended lives
  until it expires, but this browser no longer holds it.
*/
export async function POST(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (token) {
    const answer = await callLaravel({
      method: "POST",
      path: "/api/auth/logout",
      token,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
      timeoutMs: LOGOUT_TIMEOUT_MS,
    });
    // An outage is in the log already (callLaravel), and a 401 means it had ended.
    if (answer.kind === "refused" && answer.status !== 401) {
      console.error(`[bff] the API did not end a session: ${answer.status}`);
    }
  }

  const response = bffEmpty();
  clearSessionCookie(response);
  return response;
}
