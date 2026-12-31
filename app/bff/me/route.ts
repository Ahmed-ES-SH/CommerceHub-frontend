import { connection, type NextRequest } from "next/server";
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
import { fetchMe, meAnswerSchema } from "@/app/helpers/global/fetchMe";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

// Laravel checks the values and changes only the fields that are sent.
const accountChangesSchema = z.object({
  name: z.optional(z.string()),
  email: z.optional(z.string()),
  password: z.optional(z.string()),
  current_password: z.optional(z.string()),
  locale: z.optional(z.string()),
});

/*
  Who is signed in, for the browser. Laravel's 401 means nobody; an outage
  answers 503. Neither touches the cookie: a late 401 for an old token would
  delete the cookie of a newer sign-in. Only signing out clears it, and the
  next sign-in overwrites a dead one.
*/
export async function GET(request: NextRequest) {
  // Never prepared at build time: the answer belongs to one visitor.
  await connection();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffJson({ data: null });

  const answer = await fetchMe({
    token,
    clientIp: clientIp(request.headers),
    locale: bffLocale(request),
  });
  if (answer.kind === "ok") return bffJson({ data: answer.data });
  if (answer.kind === "refused" && answer.status === 401) return bffJson({ data: null });
  return bffFailure(answer);
}

/* Changes the account. The cookie stays as it is: the token in use keeps working. */
export async function PATCH(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const changes = await readBffBody(request, accountChangesSchema);
  if (!changes) return bffBadRequest();

  const { password } = changes;
  const answer = await callLaravel(
    {
      method: "PATCH",
      path: "/api/me",
      body: password === undefined ? changes : { ...changes, password_confirmation: password },
      token,
      // The code email after a new address is written in this language.
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
    },
    meAnswerSchema,
  );
  return answer.kind === "ok" ? bffJson(answer.data) : bffFailure(answer);
}
