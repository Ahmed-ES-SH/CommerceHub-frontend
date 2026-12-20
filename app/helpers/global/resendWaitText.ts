import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

/**
 * The resend button while it waits. The last minute counts down by the second
 * ("0:30"); a longer wait, up to an hour, is told in minutes ("42 minutes").
 */
export function resendWaitText(
  secondsLeft: number,
  texts: Pick<Messages["auth"]["verifyEmail"], "resendIn" | "resendInMinutes">,
  locale: Locale,
): string {
  if (secondsLeft > 60) return formatPlural(texts.resendInMinutes, Math.ceil(secondsLeft / 60), locale);
  const time = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;
  return formatMessage(texts.resendIn, { time });
}
