import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceFold from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceFold";
import VendorBalanceSum from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceSum";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorBalanceSummary } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  "How it adds up" (build notes 9) around the sum itself: the title on
  desktop and "Your balance" with the figure on phones, inside the shared
  bordered box.
*/
export default function VendorBalanceSumPanel({
  locale,
  totals,
}: {
  locale: Locale;
  totals: VendorBalanceSummary["totals"];
}) {
  const t = getTranslations(locale, "vendorBalance");

  return (
    <VendorBalanceFold
      id="balance-sum"
      heading={
        <h2 id="balance-sum" className="text-[1.35rem] font-bold text-night-ink">
          {t.sum.title}
        </h2>
      }
      summaryLabel={t.sum.balance.label}
      summaryValue={
        <VendorBalanceAmount
          cents={totals.balance_cents}
          locale={locale}
          className="tnum font-bold text-night-ink"
        />
      }
    >
      <VendorBalanceSum locale={locale} totals={totals} />
    </VendorBalanceFold>
  );
}
