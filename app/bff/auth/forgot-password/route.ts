import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import {
  bffAccepted,
  bffBadRequest,
  bffFailure,
  bffLocale,
  readBffBody,
  refuseForeignRequest,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { callLaravel } from "@/app/lib/global/laravelApi";

// Laravel checks the values; this only checks that they can be sent on.
const forgotPasswordSchema = z.object({ email: z.string() });

/* The answer is the same for every address, so it never says who has an account. */
export async function POST(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const body = await readBffBody(request, forgotPasswordSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel({
    method: "POST",
    path: "/api/auth/forgot-password",
    body,
    // The email is written in this language.
    locale: bffLocale(request),
    clientIp: clientIp(request.headers),
  });
  return answer.kind === "ok" ? bffAccepted() : bffFailure(answer);
}
