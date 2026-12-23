import * as z from "zod/mini";
import type { Locale } from "@/app/lib/global/locales";
import { refreshSession } from "@/app/lib/global/sessionStore";

/*
  The way the browser talks to this site's own /bff handlers. The answers
  never hold the token.
*/

/** Why a request failed, when the values that were sent are not the reason. */
export type BffFailure =
  | { kind: "tooMany"; seconds: number }
  /** The API behind the site doesn't answer. */
  | { kind: "unavailable" }
  /** The site itself can't be reached, or not in time. */
  | { kind: "offline" }
  | { kind: "unexpected" };

export type BffAnswer =
  /** `body` is null when the answer has none (204). */
  | { kind: "ok"; body: unknown }
  /** The API understood the request and said no: its code, and the fields it names. */
  | {
      kind: "refused";
      status: number;
      code: string;
      fields: string[];
      /** What some codes add, such as the variants that are short. Unchecked JSON: parse it before use. */
      details: unknown;
    }
  | { kind: "failed"; failure: BffFailure };

/** A JSON value: the body of a new product holds lists of objects that hold objects. */
type BffValue =
  | string
  | boolean
  | number
  | null
  | undefined
  | readonly BffValue[]
  | { readonly [key: string]: BffValue };

/** What a request carries: JSON, or a form with a file. Never both. */
type BffPayload =
  | { body?: Record<string, BffValue>; form?: never }
  | { form: FormData; body?: never };

export type BffRequest = BffPayload & {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: `/bff/${string}`;
  /** The language of the page: an email that follows is written in it. */
  locale: Locale;
  /** Gives up after this long and answers "offline". Without it, the browser decides. */
  timeoutMs?: number;
};

/** What a 429 without Retry-After stands for. */
const DEFAULT_WAIT_S = 60;

const refusalSchema = z.object({
  code: z.string(),
  errors: z.nullable(z.record(z.string(), z.unknown())),
  // /bff's own refusals have none.
  details: z.optional(z.unknown()),
});

function failed(failure: BffFailure): BffAnswer {
  return { kind: "failed", failure };
}

function secondsToWait(retryAfter: string | null): number {
  const seconds = Number(retryAfter);
  return seconds > 0 ? Math.ceil(seconds) : DEFAULT_WAIT_S;
}

function readAnswer(status: number, retryAfter: string | null, text: string): BffAnswer {
  if (status === 429) {
    return failed({ kind: "tooMany", seconds: secondsToWait(retryAfter) });
  }
  if (status === 503) return failed({ kind: "unavailable" });
  // The session is over: asking again lets SessionWatch send the person to sign in.
  if (status === 401) refreshSession();

  const body: unknown = text ? JSON.parse(text) : null;
  if (status >= 200 && status < 300) return { kind: "ok", body };
  const { code, errors, details } = refusalSchema.parse(body);
  const fields = Object.keys(errors ?? {});
  return { kind: "refused", status, code, fields, details };
}

/** What a /bff answer says, whichever way the request was sent. */
export function bffAnswerOf(status: number, retryAfter: string | null, text: string): BffAnswer {
  try {
    return readAnswer(status, retryAfter, text);
  } catch {
    // Not the JSON that /bff sends, such as an error page of the host.
    return failed({ kind: "unexpected" });
  }
}

export async function sendToBff({
  method = "POST",
  path,
  body,
  form,
  locale,
  timeoutMs,
}: BffRequest): Promise<BffAnswer> {
  const headers = new Headers({ "Accept-Language": locale });
  // A form's type holds its boundary, so fetch writes it.
  if (body) headers.set("Content-Type", "application/json");
  let response: Response;
  try {
    response = await fetch(path, {
      method,
      headers,
      body: form ?? (body && JSON.stringify(body)),
      // A GET is never answered from the browser's cache: the answers belong to one person.
      cache: "no-store",
      signal: timeoutMs === undefined ? undefined : AbortSignal.timeout(timeoutMs),
      // The address of the reset page holds a token, so it is never the referrer.
      // "no-referrer" could make a browser send "Origin: null", which /bff refuses.
      referrerPolicy: "origin",
    });
  } catch {
    return failed({ kind: "offline" });
  }
  const retryAfter = response.headers.get("retry-after");
  try {
    return bffAnswerOf(response.status, retryAfter, await response.text());
  } catch {
    // The answer broke off on its way.
    return failed({ kind: "unexpected" });
  }
}
