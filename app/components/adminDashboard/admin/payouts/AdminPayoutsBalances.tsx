import AdminPayoutsBalancesList from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalancesList";
import AdminPayoutsBalancesTable from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalancesTable";
import PillButton from "@/app/components/global/PillButton";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { PAYOUTS_BALANCES_TITLE_ID } from "@/app/lib/dashboard/adminConstants";
import type { AdminPayoutBalance } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AdminPayoutsBalancesProps = {
  locale: Locale;
  balances: AdminPayoutBalance[];
  chosenStoreId: string | null;
  onPick: (storeId: string) => void;
  onRecord: () => void;
};

/* Every store with at least one sale. The table and the rows hold the same data; the frame's width picks one. */
export default function AdminPayoutsBalances(props: AdminPayoutsBalancesProps) {
  const t = useTranslation("payouts.balances");

  return (
    <section aria-labelledby={PAYOUTS_BALANCES_TITLE_ID} className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2
          id={PAYOUTS_BALANCES_TITLE_ID}
          tabIndex={-1}
          className="outline-none font-heading text-[1.35rem] leading-tight font-extrabold text-night-ink [font-stretch:118%]"
        >
          {t.title}
        </h2>
        <PillButton variant="accent" onClick={props.onRecord} className="max-sm:w-full">
          {t.record}
        </PillButton>
      </div>
      <div className="@container overflow-hidden rounded-2xl border border-kerb-line bg-canvas-white">
        <AdminPayoutsBalancesTable {...props} />
        <AdminPayoutsBalancesList {...props} />
      </div>
    </section>
  );
}
