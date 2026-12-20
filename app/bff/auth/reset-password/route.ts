import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import {
  bffBadRequest,
  bffEmpty,
  bffFailure,
  bffLocale,
  readBffBody,
  refuseForeignRequest,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { callLaravel } from "@/app/lib/global/laravelApi";

// Laravel checks the values; this only checks that they can be sent on.
const resetPasswordSchema = z.object({
  email: z.string(),
  token: z.string(),
  password: z.string(),
});

/*
  Laravel ends every session of the account. The cookie stays: a dead one
  counts as signed out, and it may belong to another person on this device.
*/
export async function POST(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const body = await readBffBody(request, resetPasswordSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel({
    method: "POST",
    path: "/api/auth/reset-password",
    // The form asks for the password once and can show it; Laravel wants it twice.
    body: { ...body, password_confirmation: body.password },
    locale: bffLocale(request),
    clientIp: clientIp(request.headers),
  });
  return answer.kind === "ok" ? bffEmpty() : bffFailure(answer);
}
