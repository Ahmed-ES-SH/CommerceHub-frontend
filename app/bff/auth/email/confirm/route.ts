import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import {
  bffBadRequest,
  bffFailure,
  bffJson,
  bffLocale,
  bffUnauthenticated,
  readBffBody,
  refuseForeignRequest,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { meAnswerSchema } from "@/app/helpers/global/fetchMe";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

// A string, because a code may start with 0.
const confirmEmailSchema = z.object({ code: z.string() });

export async function POST(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const body = await readBffBody(request, confirmEmailSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel(
    {
      method: "POST",
      path: "/api/auth/email/confirm",
      body,
      token,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
    },
    meAnswerSchema,
  );
  return answer.kind === "ok" ? bffJson(answer.data) : bffFailure(answer);
}
