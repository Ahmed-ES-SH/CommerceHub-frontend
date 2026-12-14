import { Info, Landmark } from "lucide-react";
import Link from "next/link";
import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceReference from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceReference";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { balanceHref } from "@/app/helpers/dashboard/vendorBalanceView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorPayout } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

const SHOWN_PAYOUTS = 5;

/*
  "Paid out to you" (build notes 9): what the CommerceHub team has paid and
  recorded, the latest payouts with their reference and the note the admin
  wrote for the seller. The seller never enters bank details here.
*/
export default function VendorBalancePayouts({
  locale,
  payouts,
  paidOutCents,
  scenario,
}: {
  locale: Locale;
  payouts: VendorPayout[];
  paidOutCents: number;
  /** The state switch of the address, kept on the link to the whole list. */
  scenario: string;
}) {
  const t = getTranslations(locale, "vendorBalance").payouts;
  const latest = [...payouts]
    .sort((first, second) => second.created_at.localeCompare(first.created_at))
    .slice(0, SHOWN_PAYOUTS);

  return (
    <section
      aria-labelledby="balance-payouts"
      className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6"
    >
      <div className="flex flex-col gap-2">
        <h2 id="balance-payouts" className="text-[1.35rem] font-bold text-night-ink">
          {t.title}
        </h2>
        <VendorBalanceAmount
          cents={paidOutCents}
          locale={locale}
          className="tnum font-heading text-[2.2rem] leading-none font-extrabold text-night-ink sm:text-[2.6rem]"
        />
      </div>

      {latest.length === 0 ? (
        <p className="text-[0.98rem] text-dusk-ink">{t.empty}</p>
      ) : (
        <ul className="flex flex-col divide-y divide-kerb-line">
          {latest.map((payout) => (
            <li key={payout.id} className="flex items-center justify-between gap-4 py-3.5 first:pt-0">
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-lg bg-pavement text-night-ink"
                >
                  <Landmark className="size-5" />
                </span>
                <div className="flex min-w-0 flex-col">
                  <p className="text-[0.98rem] font-bold text-night-ink">
                    {formatVendorDate(payout.created_at, locale)}
                  </p>
                  {payout.reference && (
                    <VendorBalanceReference
                      locale={locale}
                      reference={payout.reference}
                      className="tnum text-[0.86rem] text-dusk-ink"
                    />
                  )}
                  {payout.note && (
                    <p dir="auto" className="text-[0.86rem] text-dusk-ink">
                      {payout.note}
                    </p>
                  )}
                </div>
              </div>
              <VendorBalanceAmount
                cents={payout.amount_cents}
                locale={locale}
                className="tnum text-[1.1rem] font-bold text-night-ink"
              />
            </li>
          ))}
        </ul>
      )}

      {payouts.length > SHOWN_PAYOUTS && (
        <Link
          href={balanceHref(locale, { type: "payout" }, scenario)}
          className="inline-flex min-h-11 items-center self-start text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
        >
          {t.seeAll}
        </Link>
      )}

      {latest.length > 0 && (
        <p className="flex items-center gap-3 rounded-xl bg-awning-mist px-4 py-3 text-[0.9rem] font-semibold text-night-ink">
          <Info aria-hidden="true" className="size-5 shrink-0" />
          {t.info}
        </p>
      )}
    </section>
  );
}
