import * as z from "zod/mini";
import { sendToBff, type BffFailure } from "@/app/helpers/global/sendToBff";
import type { Locale } from "@/app/lib/global/locales";
import { meSchema, type Me } from "@/app/lib/global/me";
import { announceSessionChange } from "@/app/lib/global/sessionStore";

/* Sends the sign-in and registration forms. The answer holds the person, never the token. */

export type AuthAnswer =
  | { ok: true; me: Me }
  /** The API refused the typed values (422) and may name the fields. */
  | { ok: false; fields: string[] }
  | { ok: false; failure: BffFailure };

const signedInSchema = z.object({ data: z.object({ user: meSchema }) });

export async function postAuth(
  path: "/bff/auth/login" | "/bff/auth/register",
  body: Record<string, string | boolean>,
  locale: Locale,
): Promise<AuthAnswer> {
  const answer = await sendToBff({ path, body, locale });
  if (answer.kind === "failed") return { ok: false, failure: answer.failure };
  if (answer.kind === "refused" && answer.status === 422) return { ok: false, fields: answer.fields };

  const signedIn = answer.kind === "ok" ? signedInSchema.safeParse(answer.body) : null;
  if (!signedIn?.success) return { ok: false, failure: { kind: "unexpected" } };
  announceSessionChange();
  return { ok: true, me: signedIn.data.data.user };
}
