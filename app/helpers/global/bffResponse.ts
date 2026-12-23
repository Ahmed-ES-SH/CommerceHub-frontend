import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import * as z from "zod/mini";
import type { LaravelAnswer } from "@/app/lib/global/laravelApi";
import { defaultLocale, hasLocale, type Locale } from "@/app/lib/global/locales";
import { meSchema } from "@/app/lib/global/me";
import { appOrigin, ServerConfigError } from "@/app/lib/global/serverEnv";
import { SESSION_COOKIE, setSessionCookie } from "@/app/lib/global/sessionCookie";

/*
  What the /bff route handlers share: who may call them, and the shape of
  their answers. Errors keep Laravel's { code, message, errors }.
*/

const NO_STORE = { "Cache-Control": "no-store" };

export function bffJson(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

export function bffEmpty(): NextResponse {
  return new NextResponse(null, { status: 204, headers: NO_STORE });
}

function bffError(status: number, code: string, message: string): NextResponse {
  return bffJson({ code, message, errors: null }, status);
}

/** Passes on why Laravel did not do it. */
export function bffFailure(answer: Exclude<LaravelAnswer<unknown>, { kind: "ok" }>): NextResponse {
  if (answer.kind === "unavailable") {
    return bffError(503, "API_UNAVAILABLE", "The service is not available right now.");
  }
  const response = bffJson(answer.error, answer.status);
  if (answer.retryAfter) response.headers.set("Retry-After", answer.retryAfter);
  return response;
}

/** The answer to a request this site did not send, or null when it may go on. */
export function refuseForeignRequest(request: NextRequest): NextResponse | null {
  try {
    if (request.headers.get("origin") === appOrigin()) return null;
    return bffError(403, "FORBIDDEN", "This request did not come from the site.");
  } catch (error) {
    if (!(error instanceof ServerConfigError)) throw error;
    console.error(`[bff] ${error.message}`);
    return bffFailure({ kind: "unavailable" });
  }
}

/** The answer to a request that needs a signed-in person and has no cookie: the one Laravel would give. */
export function bffUnauthenticated(): NextResponse {
  return bffError(401, "UNAUTHENTICATED", "Sign in first.");
}

/** The token of a write that this site sent for a signed-in person, or the answer that turns it away. */
export function bffWriteToken(request: NextRequest): string | NextResponse {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  return request.cookies.get(SESSION_COOKIE)?.value || bffUnauthenticated();
}

/** Laravel's answer to a value it can't take, for a limit that is checked here. */
export function bffInvalidField(field: string, message: string): NextResponse {
  return bffJson({ code: "VALIDATION_FAILED", message, errors: { [field]: [message] } }, 422);
}

/** What is asked for can't exist: the answer Laravel gives for an unknown record, without asking it. */
export function bffNotFound(): NextResponse {
  return bffError(404, "NOT_FOUND", "Not found.");
}

/** Laravel took the request; whatever it sends arrives later, by email. */
export function bffAccepted(): NextResponse {
  return bffJson({ data: { status: "accepted" } }, 202);
}

/** The JSON body, or null when it is not what `schema` describes. */
export async function readBffBody<T>(request: NextRequest, schema: z.ZodMiniType<T>): Promise<T | null> {
  try {
    const parsed = schema.safeParse(await request.json());
    return parsed.success ? parsed.data : null;
  } catch {
    // Not JSON at all.
    return null;
  }
}

export function bffBadRequest(): NextResponse {
  return bffError(400, "BAD_REQUEST", "The request could not be read.");
}

/** The page's language: the site's own requests name it in Accept-Language. */
export function bffLocale(request: NextRequest): Locale {
  const language = request.headers.get("accept-language")?.slice(0, 2).toLowerCase() ?? "";
  return hasLocale(language) ? language : defaultLocale;
}

/** Laravel's answer to a sign-in and to a registration. */
export const issuedTokenSchema = z.object({
  data: z.object({
    token: z.string().check(z.minLength(1)),
    expires_at: z.string().check(z.refine<string>((value) => !Number.isNaN(Date.parse(value)))),
    user: meSchema,
  }),
});

type IssuedToken = z.infer<typeof issuedTokenSchema>["data"];

/** Signs the person in: the token goes into the cookie, the person into the body. */
export function bffSignedIn(
  issued: IssuedToken,
  { status, remember }: { status: number; remember: boolean },
): NextResponse {
  const response = bffJson({ data: { user: issued.user } }, status);
  setSessionCookie(response, issued.token, remember ? new Date(issued.expires_at) : undefined);
  return response;
}
