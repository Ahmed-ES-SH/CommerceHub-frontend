import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceFold from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceFold";
import VendorBalancePayouts from "@/app/components/vendorDashboard/vendor/balance/VendorBalancePayouts";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorBalanceSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  "Paid out to you" (build notes 9) around the list of payouts: the total
  beside the title on desktop and "Paid out to you" with the figure on phones,
  inside the shared bordered box.
*/
export default function VendorBalancePayoutsPanel({
  locale,
  totals,
  payouts,
  scenario,
  className,
}: {
  locale: Locale;
  totals: VendorBalanceSummary["totals"];
  payouts: VendorBalanceSummary["payouts"];
  scenario: string;
  className?: string;
}) {
  const t = getTranslations(locale, "vendorBalance");

  return (
    <VendorBalanceFold
      id="balance-payouts"
      className={className}
      heading={
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id="balance-payouts" className="text-[1.35rem] font-bold text-night-ink">
            {t.payouts.title}
          </h2>
          <VendorBalanceAmount
            cents={totals.paid_out_cents}
            locale={locale}
            className="tnum font-heading text-[1.6rem] leading-none font-extrabold text-night-ink"
          />
        </div>
      }
      summaryLabel={t.payouts.title}
      summaryValue={
        <VendorBalanceAmount
          cents={totals.paid_out_cents}
          locale={locale}
          className="tnum font-bold text-night-ink"
        />
      }
    >
      <VendorBalancePayouts locale={locale} payouts={payouts} scenario={scenario} />
    </VendorBalanceFold>
  );
}
