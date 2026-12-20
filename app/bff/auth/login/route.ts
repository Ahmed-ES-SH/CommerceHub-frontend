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
const loginSchema = z.object({
  email: z.string(),
  password: z.string(),
  remember: z.boolean(),
});

export async function POST(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const body = await readBffBody(request, loginSchema);
  if (!body) return bffBadRequest();

  const { remember, ...credentials } = body;
  const answer = await callLaravel(
    {
      method: "POST",
      path: "/api/auth/login",
      body: credentials,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
    },
    issuedTokenSchema,
  );
  if (answer.kind !== "ok") return bffFailure(answer);
  return bffSignedIn(answer.data.data, { status: 200, remember });
}
