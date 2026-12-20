import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import {
  bffBadRequest,
  bffFailure,
  bffLocale,
  bffSignedIn,
  issuedTokenSchema,
  readBffBody,
  refuseForeignRequest,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { callLaravel } from "@/app/lib/global/laravelApi";

// Laravel checks the values; this only checks that they can be sent on.
const registerSchema = z.object({
  name: z.string(),
  email: z.string(),
  password: z.string(),
});

export async function POST(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const body = await readBffBody(request, registerSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel(
    {
      method: "POST",
      path: "/api/auth/register",
      // The form asks for the password once and can show it; Laravel wants it twice.
      body: { ...body, password_confirmation: body.password },
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
    },
    issuedTokenSchema,
  );
  if (answer.kind !== "ok") return bffFailure(answer);
  return bffSignedIn(answer.data.data, { status: 201, remember: true });
}
