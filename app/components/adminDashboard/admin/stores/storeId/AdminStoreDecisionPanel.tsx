import AdminStoreChange from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreChange";
import AdminStorePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStorePanel";
import AdminStoreReview from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreReview";
import PillButton from "@/app/components/global/PillButton";
import type { AdminStoreAction } from "@/app/helpers/dashboard/changeAdminStoreStatus";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type DecisionProps = {
  locale: Locale;
  store: AdminStoreDetails;
  onAsk: (action: AdminStoreAction) => void;
};

/* The one remaining decision for a store that is not active. Pending is the dark review block. */
export default function AdminStoreDecisionPanel(decision: DecisionProps) {
  const t = useTranslation("adminStores.details.decision");
  const { store, onAsk } = decision;
  if (store.status === "active") return null;

  const title =
    store.status === "pending"
      ? t.title
      : richMessage(t[store.status === "suspended" ? "suspendedTitle" : "rejectedTitle"], {
          store: <bdi>{store.name}</bdi>,
        });

  return (
    <AdminStorePanel
      id="store-decision-title"
      title={title}
      tone={store.status === "pending" ? "dark" : "plain"}
      className="order-4 lg:order-none"
    >
      {store.status === "pending" && <AdminStoreReview store={store} onAsk={onAsk} />}
      {store.status === "suspended" && <SuspendedStore {...decision} />}
      {store.status === "rejected" && <RejectedStore {...decision} />}
    </AdminStorePanel>
  );
}

function SuspendedStore({ locale, store, onAsk }: DecisionProps) {
  const t = useTranslation("adminStores.details");

  return (
    <>
      <NewestReason locale={locale} store={store} template={t.decision.suspendedBy} />
      <PillButton variant="accent" onClick={() => onAsk("reactivate")} className="min-h-11 self-start">
        {t.dialogs.reactivate.confirm}
      </PillButton>
    </>
  );
}

function RejectedStore({ locale, store }: DecisionProps) {
  const t = useTranslation("adminStores.details.decision");

  return (
    <>
      <NewestReason locale={locale} store={store} template={t.rejectedBy} />
      <p className="text-[0.95rem] text-dusk-ink">{t.rejectedNext}</p>
    </>
  );
}

/** The change that gave the store its status: its reason, who made it and when. */
function NewestReason({ locale, store, template }: Omit<DecisionProps, "onAsk"> & { template: string }) {
  const newest = store.status_history[0];
  if (!newest) return null;

  return (
    <div className="flex flex-col gap-2">
      {newest.reason && (
        <p dir="auto" className="text-[0.98rem] leading-snug whitespace-pre-line wrap-anywhere">
          {newest.reason}
        </p>
      )}
      <p className="text-[0.88rem] text-dusk-ink">
        <AdminStoreChange locale={locale} template={template} change={newest} />
      </p>
    </div>
  );
}
