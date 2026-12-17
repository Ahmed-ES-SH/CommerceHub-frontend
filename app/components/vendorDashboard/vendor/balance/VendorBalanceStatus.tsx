import { Check, CircleCheck, Clock, Undo2, type LucideIcon } from "lucide-react";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorLedgerEntry } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  Where an entry's money stands (build notes 9): a sale is held or available,
  a refund was taken from pending or available, and a payout is paid out. An
  icon and words together, never colour alone.
*/
export default function VendorBalanceStatus({
  locale,
  entry,
}: {
  locale: Locale;
  entry: VendorLedgerEntry;
}) {
  const t = getTranslations(locale, "vendorBalance").history.status;
  const onHold = entry.hold_state === "on_hold";
  const date = entry.available_at ? formatVendorDate(entry.available_at, locale) : "";

  let Icon: LucideIcon = Check;
  let text = t.paidOut;
  if (entry.type === "refund") {
    Icon = Undo2;
    text = onHold ? t.takenFromPending : t.takenFromAvailable;
  } else if (entry.type === "sale") {
    Icon = onHold ? Clock : CircleCheck;
    text = formatMessage(onHold ? t.onHoldUntil : t.availableSince, { date });
  }

  return (
    <span className="flex items-center gap-1.5 text-sm leading-5 font-semibold whitespace-nowrap text-night-ink">
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      <span className="tnum">{text}</span>
    </span>
  );
}
