import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { BffFailure } from "@/app/helpers/global/sendToBff";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

/** The line above the button of the forms on the sign-in, register, password and email pages. */
export function authFailureText(
  failure: BffFailure,
  texts: Messages["auth"]["failures"],
  locale: Locale,
): string {
  if (failure.kind === "tooMany") return formatPlural(texts.tooMany, Math.ceil(failure.seconds / 60), locale);
  return texts[failure.kind];
}
