import { Banknote, Percent } from "lucide-react";
import AdminOverviewFailure from "@/app/components/adminDashboard/admin/AdminOverviewFailure";
import AdminOverviewFigure from "@/app/components/adminDashboard/admin/AdminOverviewFigure";
import AdminOverviewSplit from "@/app/components/adminDashboard/admin/AdminOverviewSplit";
import EmptyPanel from "@/app/components/global/EmptyPanel";
import { getAdminSales } from "@/app/helpers/dashboard/getAdminOverview";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminSales } from "@/app/lib/dashboard/adminOverviewTypes";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* What was sold, what the platform earned from it, and where the rest went. */
export default async function AdminOverviewSales({
  locale,
  address,
  scenario,
}: {
  locale: Locale;
  address: AdminAddress;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOverview").sales;
  let sales: AdminSales;
  try {
    sales = await getAdminSales(address);
  } catch (error) {
    console.error(error);
    return <AdminOverviewFailure part="sales" />;
  }
  // After a payout there is something to show, even when every sale was refunded.
  const nothingSold = sales.sales_volume_cents === 0 && sales.payout_count === 0;

  return (
    <>
      <div className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-3">
        <AdminOverviewFigure
          locale={locale}
          title={t.volume}
          icon={Banknote}
          cents={sales.sales_volume_cents}
          className="xl:col-span-2"
          amountClassName="text-[2.1rem] sm:text-[4.1rem]"
        >
          <p className="font-semibold text-night-ink">{t.volumeText}</p>
          <p>{t.since}</p>
        </AdminOverviewFigure>
        <AdminOverviewFigure
          locale={locale}
          title={t.commission}
          icon={Percent}
          cents={sales.commission_cents}
          amountClassName="text-[2rem] sm:text-[2.6rem] xl:text-[2.1rem] 2xl:text-[2.6rem]"
        >
          <p>{t.commissionText}</p>
        </AdminOverviewFigure>
      </div>
      {nothingSold ? (
        <EmptyPanel title={t.noneTitle} body={t.noneText} />
      ) : (
        <AdminOverviewSplit locale={locale} sales={sales} scenario={scenario} />
      )}
    </>
  );
}
