import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import {
  bffBadRequest,
  bffFailure,
  bffJson,
  bffLocale,
  readBffBody,
  refuseForeignRequest,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { apiUnsubscribedSchema } from "@/app/lib/website/unsubscribeSchemas";

// The link's three values. Laravel checks them; this only checks that they can be sent on.
const unsubscribeSchema = z.object({ store: z.string(), email: z.string(), signature: z.string() });

/* POST /bff/newsletter/unsubscribe: the link is the proof, so no sign-in and no token. */
export async function POST(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const body = await readBffBody(request, unsubscribeSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel(
    {
      method: "POST",
      path: "/api/newsletter/unsubscribe",
      body,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
    },
    apiUnsubscribedSchema,
  );
  return answer.kind === "ok" ? bffJson(answer.data) : bffFailure(answer);
}
