import AdminPayoutsBalancesList from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalancesList";
import AdminPayoutsBalancesTable from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalancesTable";
import AdminPayoutsPanel from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsPanel";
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

/* Every store with at least one sale. The table and the blocks hold the same rows; the panel's width picks one. */
export default function AdminPayoutsBalances(props: AdminPayoutsBalancesProps) {
  const t = useTranslation("payouts.balances");

  return (
    <AdminPayoutsPanel id="payouts-balances-title" title={t.title}>
      <AdminPayoutsBalancesTable {...props} />
      <AdminPayoutsBalancesList {...props} />
    </AdminPayoutsPanel>
  );
}
