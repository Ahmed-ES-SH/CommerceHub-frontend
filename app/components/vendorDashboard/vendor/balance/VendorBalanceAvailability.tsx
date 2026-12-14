import { Check, CircleCheck, Clock } from "lucide-react";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorLedgerEntry } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  When the money of an entry can be paid out (build notes 9): "On hold until"
  with a clock while the hold runs, "Since" once it has ended, and "Paid out"
  for a payout. An icon and words together, never colour alone.
*/
export default function VendorBalanceAvailability({
  locale,
  entry,
}: {
  locale: Locale;
  entry: VendorLedgerEntry;
}) {
  const t = getTranslations(locale, "vendorBalance").history.availability;
  const date = entry.available_at ? formatVendorDate(entry.available_at, locale) : "";

  let Icon = Check;
  let text = t.paidOut;
  if (entry.type !== "payout") {
    const onHold = entry.hold_state === "on_hold";
    Icon = onHold ? Clock : CircleCheck;
    text = formatMessage(onHold ? t.onHoldUntil : t.since, { date });
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-[0.9rem] font-semibold whitespace-nowrap text-night-ink">
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      <span className="tnum">{text}</span>
    </span>
  );
}
