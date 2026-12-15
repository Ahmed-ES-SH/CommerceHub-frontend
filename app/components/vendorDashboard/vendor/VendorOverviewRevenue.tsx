import VendorOverviewNumbersPart from "@/app/components/vendorDashboard/vendor/VendorOverviewNumbersPart";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* "Revenue, last 30 days" (build notes 04). A month without sales says so under the zero. */
export default function VendorOverviewRevenue({
  locale,
  revenueCents,
}: {
  locale: Locale;
  revenueCents: number;
}) {
  const t = getTranslations(locale, "vendorOverview").numbers;

  return (
    <VendorOverviewNumbersPart title={t.revenue.title}>
      <p className="tnum font-heading text-[2rem] leading-none font-extrabold text-night-ink">
        {formatMoney(revenueCents, locale)}
      </p>
      <p className="text-[0.88rem] text-dusk-ink">
        {revenueCents === 0 ? t.noSales : t.revenue.note}
      </p>
    </VendorOverviewNumbersPart>
  );
}
