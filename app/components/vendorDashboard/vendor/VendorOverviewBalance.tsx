import { CircleAlert } from "lucide-react";
import Link from "next/link";
import Money from "@/app/components/global/Money";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { VendorBalance } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";

/*
  The two figures of the balance (build notes 04 and 09): what is ready to be
  paid out and what is still on hold, in one strip. A balance below zero says
  that the seller owes the platform, and the panel says why (build notes 09).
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
      ? richMessage(t.onHoldUntil, {
          amount: <Money cents={balance.next_available_cents} locale={locale} />,
          date: <bdi>{formatVendorDate(balance.next_available_at, locale)}</bdi>,
        })
      : t.onHold;

  return (
    <section aria-labelledby="balance-heading" className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="balance-heading" className="text-[1.25rem] font-bold text-night-ink">
          {t.title}
        </h2>
        <Link
          href={routes.vendor.balance(locale)}
          className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
        >
          {t.seeBalance}
        </Link>
      </div>
      <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-kerb-line bg-canvas-white sm:grid-cols-2">
        <div className="flex flex-col gap-1.5 p-5">
          <div className="flex items-center gap-2">
            {owing && (
              <CircleAlert
                className="size-5 shrink-0 text-error-brick"
                aria-hidden="true"
                focusable="false"
              />
            )}
            <p className="text-[0.95rem] font-semibold text-dusk-ink">
              {owing ? t.oweTitle : t.available}
            </p>
          </div>
          <p className={cn("tnum", owing ? "text-error-brick" : "text-night-ink")}>
            <Money
              cents={Math.abs(balance.available_cents)}
              locale={locale}
              className="font-heading text-[1.7rem] leading-none font-extrabold"
            />
          </p>
          <div className="flex flex-col gap-1.5 text-[0.88rem] text-dusk-ink">
            {owing && (
              <p className="tnum font-semibold">
                {richMessage(t.oweAvailable, {
                  amount: <Money cents={balance.available_cents} locale={locale} />,
                })}
              </p>
            )}
            <p>{owing ? t.oweText : t.readyToPayOut}</p>
          </div>
        </div>
        <div className="flex flex-col gap-1.5 border-t border-kerb-line p-5 sm:border-s sm:border-t-0">
          <p className="text-[0.95rem] font-semibold text-dusk-ink">{t.pending}</p>
          <p className="tnum text-night-ink">
            <Money
              cents={balance.pending_cents}
              locale={locale}
              className="font-heading text-[1.7rem] leading-none font-extrabold"
            />
          </p>
          <p className="text-[0.88rem] text-dusk-ink">{holdText}</p>
        </div>
      </div>
    </section>
  );
}
