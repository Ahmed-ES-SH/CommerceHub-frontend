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
  Which entry a row is (build notes 9): a tile with the kind's icon, the
  kind in words and what it belongs to. A sale or a refund opens its order;
  a payout has no page, so it shows its reference and the note the admin wrote.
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
    <div className="flex min-w-0 items-center gap-3.5">
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-lg bg-pavement text-night-ink"
      >
        <Icon className="size-5" />
      </span>
      <div className="flex min-w-0 flex-col">
        <p className="text-[0.95rem] font-bold text-night-ink">{t.history.kinds[entry.type]}</p>
        {entry.order_number && !linkOrder && (
          <p className="tnum text-[0.84rem] font-semibold text-dusk-ink">
            <bdi>{entry.order_number}</bdi>
          </p>
        )}
        {entry.order_number && linkOrder && (
          <Link
            href={routes.vendor.order(locale, entry.order_number)}
            className="tnum -my-1.5 inline-flex min-h-11 items-center text-[0.84rem] font-semibold text-awning-cobalt hover:underline"
          >
            <bdi>{entry.order_number}</bdi>
          </Link>
        )}
        {entry.reference && (
          <VendorBalanceReference
            locale={locale}
            reference={entry.reference}
            className="tnum text-[0.84rem] text-dusk-ink"
          />
        )}
        {entry.note && (
          <p dir="auto" className="text-[0.84rem] text-dusk-ink">
            {entry.note}
          </p>
        )}
      </div>
    </div>
  );
}
