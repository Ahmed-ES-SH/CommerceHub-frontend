import Link from "next/link";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorBalance } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";

/*
  The two figures of the balance (build notes 04 and 09): what is ready to be
  paid out and what is still on hold. A balance below zero says that the
  seller owes the platform, and the panel says why (build notes 09).
*/
export default function VendorOverviewBalance({
  locale,
  balance,
}: {
  locale: Locale;
  balance: VendorBalance;
}) {
  const t = getTranslations(locale, "vendorOverview").balance;
  const owing = balance.available_cents < 0;
  const holdText =
    balance.pending_cents > 0 && balance.next_available_at
      ? formatMessage(t.onHoldUntil, {
          amount: formatMoney(balance.next_available_cents, locale),
          date: formatVendorDate(balance.next_available_at, locale),
        })
      : t.onHold;

  return (
    <section aria-labelledby="balance-heading" className="flex flex-col gap-4">
      <h2 id="balance-heading" className="text-[1.25rem] font-bold text-night-ink">
        {t.title}
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div
          className={cn(
            "flex flex-col justify-between gap-4 rounded-2xl p-6",
            owing ? "border-2 border-error-brick bg-canvas-white" : "bg-night-ink",
          )}
        >
          <p
            className={cn(
              "text-[0.95rem] font-semibold",
              owing ? "text-night-ink" : "text-ink-haze",
            )}
          >
            {owing ? t.oweTitle : t.available}
          </p>
          <p
            className={cn(
              "tnum font-heading text-[1.7rem] leading-none font-extrabold",
              owing ? "text-error-brick" : "text-canvas-white",
            )}
          >
            {formatMoney(owing ? -balance.available_cents : balance.available_cents, locale)}
          </p>
          <div className={cn("flex flex-col gap-1 text-[0.88rem]", owing ? "text-dusk-ink" : "text-ink-haze")}>
            {owing && (
              <p className="tnum font-semibold">
                {formatMessage(t.oweAvailable, {
                  amount: formatMoney(balance.available_cents, locale),
                })}
              </p>
            )}
            <p>{owing ? t.oweText : t.readyToPayOut}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6">
          <p className="text-[0.95rem] font-semibold text-dusk-ink">{t.pending}</p>
          <p className="tnum font-heading text-[1.7rem] leading-none font-extrabold text-night-ink">
            {formatMoney(balance.pending_cents, locale)}
          </p>
          <p className="text-[0.88rem] text-dusk-ink">{holdText}</p>
        </div>
      </div>
      <Link
        href={routes.vendor.balance(locale)}
        className="inline-flex min-h-11 items-center self-start text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
      >
        {t.seeBalance}
      </Link>
    </section>
  );
}
