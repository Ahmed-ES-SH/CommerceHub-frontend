import AdminPayoutsBalancesList from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalancesList";
import AdminPayoutsBalancesTable from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalancesTable";
import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutBalance } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AdminPayoutsBalancesProps = {
  locale: Locale;
  balances: AdminPayoutBalance[];
  chosenStoreId: string | null;
  scenario: string;
  onPick: (storeId: string) => void;
};

/* Every store with at least one sale. The table and the rows hold the same data; the frame's width picks one. */
export default function AdminPayoutsBalances(props: AdminPayoutsBalancesProps) {
  const t = useTranslation("payouts.balances");

  return (
    <section aria-labelledby="payouts-balances-title" className="flex min-w-0 flex-col gap-3">
      <h2 id="payouts-balances-title" className="text-[1.15rem] leading-tight font-bold text-night-ink">
        {t.title}
      </h2>
      <DashboardListFrame className="@container">
        <AdminPayoutsBalancesTable {...props} />
        <AdminPayoutsBalancesList {...props} />
      </DashboardListFrame>
    </section>
  );
}
