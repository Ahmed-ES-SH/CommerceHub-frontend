import { sendToBff } from "@/app/helpers/global/sendToBff";
import { showPersonFrom } from "@/app/helpers/global/showPersonFrom";
import type { AccountFailureCode, AccountTooManyTries } from "@/app/lib/dashboard/accountTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { Me } from "@/app/lib/global/me";

export type AccountChanges = {
  name?: string;
  email?: string;
  password?: string;
  /** Goes with a new email or a new password. It is never logged or stored. */
  current_password?: string;
  /** The language of the account's emails. */
  locale?: Locale;
};

export type PatchAccountAnswer =
  | { ok: true; data: Me }
  | AccountTooManyTries
  | { ok: false; code: AccountFailureCode; /** The fields the API refused. */ fields: string[] };

/*
  Saves the changed fields of the account together: all of them or none. After
  a yes the header and the other tabs show the person as the API has them now.
*/
export async function patchAccount(changes: AccountChanges, locale: Locale): Promise<PatchAccountAnswer> {
  const answer = await sendToBff({ method: "PATCH", path: "/bff/me", body: changes, locale });
  if (answer.kind === "ok") {
    const me = showPersonFrom(answer.body);
    return me ? { ok: true, data: me } : { ok: false, code: "FAILED", fields: [] };
  }
  if (answer.kind === "failed") {
    const { failure } = answer;
    if (failure.kind === "tooMany") return { ok: false, code: "TOO_MANY", seconds: failure.seconds };
    return { ok: false, code: "FAILED", fields: [] };
  }
  const { code, fields } = answer;
  if (code === "DEMO_RESTRICTED" || code === "DEMO_READ_ONLY") return { ok: false, code, fields };
  return { ok: false, code: fields.includes("current_password") ? "WRONG_PASSWORD" : "FAILED", fields };
}
