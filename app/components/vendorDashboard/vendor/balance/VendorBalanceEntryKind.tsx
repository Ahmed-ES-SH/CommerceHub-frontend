import { Landmark, ShoppingBag, Undo2, type LucideIcon } from "lucide-react";
import Link from "next/link";
import VendorBalanceReference from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceReference";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorLedgerEntry, VendorLedgerType } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

const KIND_ICONS: Record<VendorLedgerType, LucideIcon> = {
  sale: ShoppingBag,
  refund: Undo2,
  payout: Landmark,
};

/*
  Which entry a row is (build notes 9): a small inline icon, the kind in
  words and what it belongs to. A sale or a refund opens its order; a payout
  has no page, so it shows its reference and the note the admin wrote.
*/
export default function VendorBalanceEntryKind({
  locale,
  entry,
  linkOrder = true,
}: {
  locale: Locale;
  entry: VendorLedgerEntry;
  /** False inside a <summary>, where a link would sit in a button: the order shows as text. */
  linkOrder?: boolean;
}) {
  const t = getTranslations(locale, "vendorBalance");
  const Icon = KIND_ICONS[entry.type];

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
      <Icon aria-hidden="true" className="size-4 shrink-0 text-dusk-ink" />
      <span className="text-[0.95rem] font-bold text-night-ink">{t.history.kinds[entry.type]}</span>
      {entry.order_number && !linkOrder && (
        <span className="tnum text-sm font-semibold text-dusk-ink">
          <bdi>{entry.order_number}</bdi>
        </span>
      )}
      {entry.order_number && linkOrder && (
        <Link
          href={routes.vendor.order(locale, entry.order_number)}
          className="tnum inline-flex items-center text-sm font-semibold text-awning-cobalt hover:underline pointer-coarse:min-h-11"
        >
          <bdi>{entry.order_number}</bdi>
        </Link>
      )}
      {entry.reference && (
        <VendorBalanceReference
          locale={locale}
          reference={entry.reference}
          className="tnum min-w-0 text-sm wrap-anywhere text-dusk-ink"
        />
      )}
      {entry.note && (
        <p dir="auto" className="min-w-0 basis-full text-sm whitespace-pre-line wrap-anywhere text-dusk-ink">
          {entry.note}
        </p>
      )}
    </div>
  );
}
