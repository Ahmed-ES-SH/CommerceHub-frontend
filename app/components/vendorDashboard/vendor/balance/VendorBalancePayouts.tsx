import Link from "next/link";
import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceReference from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceReference";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { balanceHref } from "@/app/helpers/dashboard/vendorBalanceView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorPayout } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

const SHOWN_PAYOUTS = 4;

/*
  The body of "Paid out to you" (build notes 9): the sentence that explains
  payouts happen outside the site, then the latest payouts with their date,
  reference and the note the admin wrote. The title and total sit in the fold.
*/
export default function VendorBalancePayouts({
  locale,
  payouts,
  scenario,
}: {
  locale: Locale;
  payouts: VendorPayout[];
  /** The state switch of the address, kept on the link to the whole list. */
  scenario: string;
}) {
  const t = getTranslations(locale, "vendorBalance").payouts;
  const latest = [...payouts]
    .sort((first, second) => second.created_at.localeCompare(first.created_at))
    .slice(0, SHOWN_PAYOUTS);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-dusk-ink">{t.info}</p>
      {latest.length === 0 ? (
        <p className="text-sm text-dusk-ink">{t.empty}</p>
      ) : (
        <div className="grid gap-x-10 gap-y-4 md:grid-cols-2">
          {latest.map((payout) => (
            <div key={payout.id} className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col">
                <div className="flex flex-wrap items-center gap-x-2">
                  <span className="tnum text-[0.95rem] font-bold text-night-ink">
                    {formatVendorDate(payout.created_at, locale)}
                  </span>
                  {payout.reference && (
                    <VendorBalanceReference
                      locale={locale}
                      reference={payout.reference}
                      className="tnum text-sm text-dusk-ink"
                    />
                  )}
                </div>
                {payout.note && (
                  <p dir="auto" className="text-sm text-dusk-ink">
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
      {payouts.length > SHOWN_PAYOUTS && (
        <Link
          href={balanceHref(locale, { type: "payout" }, scenario)}
          className="inline-flex min-h-11 items-center self-start text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
        >
          {t.seeAll}
        </Link>
      )}
    </div>
  );
}
