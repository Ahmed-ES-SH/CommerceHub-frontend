import Link from "next/link";
import LocalTime from "@/app/components/global/LocalTime";
import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceReference from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceReference";
import { balanceHref } from "@/app/helpers/dashboard/vendorBalanceView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { BALANCE_PAYOUTS_SHOWN } from "@/app/lib/dashboard/vendorConstants";
import type { VendorPayout } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The body of "Paid out to you" (build notes 9): the sentence that explains
  payouts happen outside the site, then the latest payouts with their date,
  reference and the note the admin wrote. The title and total sit in the fold.
*/
export default function VendorBalancePayouts({
  locale,
  payouts,
  payoutsCount,
}: {
  locale: Locale;
  /** The newest few, newest first. */
  payouts: VendorPayout[];
  /** Every payout of the store, listed or not. */
  payoutsCount: number;
}) {
  const t = getTranslations(locale, "vendorBalance").payouts;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-dusk-ink">{t.info}</p>
      {payouts.length === 0 ? (
        <p className="text-sm text-dusk-ink">{t.empty}</p>
      ) : (
        <div className="grid gap-x-10 gap-y-4 md:grid-cols-2">
          {payouts.map((payout) => (
            <div key={payout.id} className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col">
                <div className="flex flex-wrap items-center gap-x-2">
                  <LocalTime
                    iso={payout.created_at}
                    locale={locale}
                    kind="day"
                    className="text-[0.95rem] font-bold text-night-ink"
                  />
                  {payout.reference && (
                    <VendorBalanceReference
                      locale={locale}
                      reference={payout.reference}
                      className="tnum min-w-0 text-sm wrap-anywhere text-dusk-ink"
                    />
                  )}
                </div>
                {payout.note && (
                  <p dir="auto" className="text-sm whitespace-pre-line wrap-anywhere text-dusk-ink">
                    {payout.note}
                  </p>
                )}
              </div>
              <VendorBalanceAmount
                cents={payout.amount_cents}
                locale={locale}
                className="tnum shrink-0 font-bold text-night-ink"
              />
            </div>
          ))}
        </div>
      )}
      {payoutsCount > BALANCE_PAYOUTS_SHOWN && (
        <Link
          href={balanceHref(locale, { type: "payout" })}
          className="inline-flex min-h-11 items-center self-start text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
        >
          {t.seeAll}
        </Link>
      )}
    </div>
  );
}
