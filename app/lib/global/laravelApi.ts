import "server-only";
import * as z from "zod/mini";
import { defaultLocale, type Locale } from "@/app/lib/global/locales";
import { apiOrigin, bffSharedSecret, ServerConfigError } from "@/app/lib/global/serverEnv";

/*
  The one way this server talks to Laravel. The token and the shared secret
  go into the request headers and nowhere else: not into an answer, an error
  or a log line.
*/

const DEFAULT_TIMEOUT_MS = 8000;

/** The code of an error that Laravel sent without one. */
const UNKNOWN_CODE = "REQUEST_FAILED";

/** What a request carries: JSON, or a form with a file. Never both. */
type LaravelPayload =
  | { body?: Record<string, unknown>; form?: never }
  | { form: FormData; body?: never };

export type LaravelRequest = LaravelPayload & {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: `/api/${string}`;
  token?: string;
  locale?: Locale;
  /** Only an address that the host guarantees (clientIp.ts). */
  clientIp?: string | null;
  timeoutMs?: number;
};

const errorSchema = z.object({
  code: z.optional(z.string()),
  message: z.optional(z.string()),
  errors: z.optional(z.nullable(z.record(z.string(), z.array(z.string())))),
  details: z.optional(z.nullable(z.record(z.string(), z.unknown()))),
});

export type LaravelError = {
  code: string;
  message: string;
  errors: Record<string, string[]> | null;
  details: Record<string, unknown> | null;
};

export type LaravelAnswer<T> =
  | { kind: "ok"; data: T }
  /** Laravel understood the request and said no (4xx). */
  | { kind: "refused"; status: number; error: LaravelError; retryAfter: string | null }
  /** No usable answer: unreachable, too slow, a 5xx, or a wrong setting here. */
  | { kind: "unavailable" };

const UNAVAILABLE = { kind: "unavailable" } as const;

/** A file that Laravel sends, passed on as it arrives. */
export type LaravelFile = {
  /** Fails if Laravel's answer breaks off or the request's time runs out. */
  body: ReadableStream<Uint8Array>;
  contentType: string;
  /** The size of `body`, or null when Laravel's header doesn't give it. */
  contentLength: string | null;
  headers: Headers;
};

function logUnavailable(request: LaravelRequest, reason: string) {
  // What follows "?" can hold an email, a link's signature or search words.
  const [path] = request.path.split("?", 1);
  console.error(`[laravel] ${request.method} ${path}: ${reason}`);
}

/*
  Why the request failed, without the error's own message: for a header that
  can't be sent, that message quotes the value, which is the token or the secret.
*/
function failureReason(error: unknown): string {
  if (error instanceof ServerConfigError) return error.message;
  if (!(error instanceof Error)) return "failed";
  const { cause } = error;
  const code = cause instanceof Error && "code" in cause ? ` (${String(cause.code)})` : "";
  return `${error.name}${code}`;
}

function headersFor(request: LaravelRequest): Headers {
  const headers = new Headers({
    Accept: "application/json",
    "Accept-Language": request.locale ?? defaultLocale,
    "X-BFF-Secret": bffSharedSecret(),
  });
  // A form's type holds its boundary, so fetch writes it.
  if (request.body) headers.set("Content-Type", "application/json");
  if (request.clientIp) headers.set("X-Client-IP", request.clientIp);
  if (request.token) headers.set("Authorization", `Bearer ${request.token}`);
  return headers;
}

function refusal(request: LaravelRequest, response: Response, body: unknown): LaravelAnswer<never> {
  const parsed = errorSchema.safeParse(body);
  if (!parsed.success) {
    logUnavailable(request, `unusable ${response.status} answer`);
    return UNAVAILABLE;
  }
  const { code = UNKNOWN_CODE, message = "", errors = null, details = null } = parsed.data;
  if (code === "BFF_REQUIRED") {
    logUnavailable(request, "Laravel refused BFF_SHARED_SECRET; set the same value on both sides");
    return UNAVAILABLE;
  }
  return {
    kind: "refused",
    status: response.status,
    error: { code, message, errors, details },
    retryAfter: response.headers.get("retry-after"),
  };
}

function accepted<T>(request: LaravelRequest, body: unknown, schema: z.ZodMiniType<T>): LaravelAnswer<T> {
  const parsed = schema.safeParse(body);
  if (parsed.success) return { kind: "ok", data: parsed.data };
  // The names of the fields only: the values hold personal data and the token.
  const fields = parsed.error.issues.map((issue) => issue.path.join(".")).join(", ");
  logUnavailable(request, `unexpected answer, check: ${fields}`);
  return UNAVAILABLE;
}

/**
 * Sends one request and hands a successful response to `read`. The request's
 * time still runs while `read` takes the body.
 */
async function sendToLaravel<T>(
  request: LaravelRequest,
  read: (response: Response) => Promise<LaravelAnswer<T>>,
): Promise<LaravelAnswer<T>> {
  try {
    const response = await fetch(`${apiOrigin()}${request.path}`, {
      method: request.method,
      headers: headersFor(request),
      body: request.form ?? (request.body && JSON.stringify(request.body)),
      cache: "no-store",
      // A redirect could carry the token and the secret to another host.
      redirect: "error",
      signal: AbortSignal.timeout(request.timeoutMs ?? DEFAULT_TIMEOUT_MS),
    });
    if (response.status >= 500) {
      logUnavailable(request, `answered ${response.status}`);
      return UNAVAILABLE;
    }
    if (!response.ok) return refusal(request, response, await response.json());
    return await read(response);
  } catch (error) {
    logUnavailable(request, failureReason(error));
    return UNAVAILABLE;
  }
}

/**
 * Sends one request and checks the answer with `schema`. Without a schema the
 * answer's body is not read.
 */
export async function callLaravel(request: LaravelRequest): Promise<LaravelAnswer<undefined>>;
export async function callLaravel<T>(
  request: LaravelRequest,
  schema: z.ZodMiniType<T>,
): Promise<LaravelAnswer<T>>;
export async function callLaravel<T>(
  request: LaravelRequest,
  schema?: z.ZodMiniType<T>,
): Promise<LaravelAnswer<T | undefined>> {
  return sendToLaravel<T | undefined>(request, async (response) => {
    if (!schema) return { kind: "ok", data: undefined };
    // A 204 has no body: only a schema that takes undefined accepts it.
    const body = response.status === 204 ? undefined : await response.json();
    return accepted(request, body, schema);
  });
}

/** Sends one request for a CSV file. The body is not read here. */
export async function callLaravelForCsv(request: LaravelRequest): Promise<LaravelAnswer<LaravelFile>> {
  return sendToLaravel<LaravelFile>(request, async (response) => {
    const { body, headers } = response;
    const contentType = headers.get("content-type") ?? "";
    if (!body || !contentType.toLowerCase().startsWith("text/csv")) {
      logUnavailable(request, `answered ${response.status} without a CSV file`);
      await body?.cancel();
      return UNAVAILABLE;
    }
    // fetch decodes an encoded body, so the header then gives another body's size.
    const contentLength = headers.has("content-encoding") ? null : headers.get("content-length");
    return { kind: "ok", data: { body, contentType, contentLength, headers } };
  });
}
