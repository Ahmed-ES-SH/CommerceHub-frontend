import Link from "next/link";
import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { vendorOrderSearchHref } from "@/app/helpers/dashboard/vendorOrderSearchHref";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorLedgerEntry } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The refunds that took the balance below zero (build notes 9): each says
  which order, when and how much, so the seller sees where the debt comes from.
*/
export default function VendorBalanceOwedRefunds({
  locale,
  refunds,
}: {
  locale: Locale;
  refunds: VendorLedgerEntry[];
}) {
  const t = getTranslations(locale, "vendorBalance");
  if (refunds.length === 0) return null;

  return (
    <div className="flex flex-col gap-2 border-t border-kerb-line pt-4">
      <h3 className="text-[0.92rem] font-bold text-night-ink">{t.owe.refundsTitle}</h3>
      <ul className="flex flex-col gap-1 text-[0.92rem] text-dusk-ink">
        {refunds.map((refund) => (
          <li key={refund.id} className="flex flex-wrap items-center gap-x-3">
            <span>{t.history.kinds.refund}</span>
            {refund.order_number && (
              <Link
                href={vendorOrderSearchHref(locale, refund.order_number)}
                className="tnum inline-flex min-h-11 items-center font-semibold text-awning-cobalt hover:underline"
              >
                <bdi>{refund.order_number}</bdi>
              </Link>
            )}
            <span className="tnum">{formatVendorDate(refund.created_at, locale)}</span>
            <VendorBalanceAmount
              cents={refund.amount_cents}
              locale={locale}
              className="tnum font-semibold text-night-ink"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
