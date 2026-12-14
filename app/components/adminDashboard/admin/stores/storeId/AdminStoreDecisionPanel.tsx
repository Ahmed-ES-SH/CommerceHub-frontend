import type { Ref } from "react";
import AdminStoreChange from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreChange";
import AdminStorePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStorePanel";
import AdminStoreReview from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreReview";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import type { AdminStoreAction } from "@/app/helpers/dashboard/changeAdminStoreStatus";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type DecisionProps = {
  locale: Locale;
  store: AdminStoreDetails;
  onAsk: (action: AdminStoreAction) => void;
};

const TITLE_KEYS = {
  pending: "title",
  active: "activeTitle",
  suspended: "suspendedTitle",
  rejected: "rejectedTitle",
} as const;

/* What the status means and what the admin can do about it (build notes 11, Store details by status). */
export default function AdminStoreDecisionPanel({
  titleRef,
  ...decision
}: DecisionProps & { titleRef: Ref<HTMLHeadingElement> }) {
  const t = useTranslation("adminStores.details.decision");
  const { store, onAsk } = decision;

  return (
    <AdminStorePanel
      id="store-decision-title"
      title={richMessage(t[TITLE_KEYS[store.status]], { store: <bdi>{store.name}</bdi> })}
      titleRef={titleRef}
      className="bg-awning-mist text-night-ink lg:col-span-2"
    >
      {store.status === "pending" && <AdminStoreReview store={store} onAsk={onAsk} />}
      {store.status === "active" && <OpenStore {...decision} />}
      {store.status === "suspended" && <SuspendedStore {...decision} />}
      {store.status === "rejected" && <RejectedStore {...decision} />}
    </AdminStorePanel>
  );
}

function OpenStore({ locale, store, onAsk }: DecisionProps) {
  const t = useTranslation("adminStores.details");

  return (
    <>
      <p className="flex-1">{t.decision.activeText}</p>
      <div className="flex flex-col gap-3">
        <PillLink href={routes.store(locale, store.slug)} className="min-h-12 w-full bg-canvas-white">
          {t.decision.view}
        </PillLink>
        <PillButton
          onClick={() => onAsk("suspend")}
          className="min-h-12 w-full border-error-brick bg-canvas-white text-error-brick hover:bg-error-brick"
        >
          {t.dialogs.suspend.confirm}
        </PillButton>
      </div>
    </>
  );
}

function SuspendedStore({ locale, store, onAsk }: DecisionProps) {
  const t = useTranslation("adminStores.details");

  return (
    <>
      <NewestReason locale={locale} store={store} template={t.decision.suspendedBy} />
      <PillButton variant="accent" onClick={() => onAsk("reactivate")} className="min-h-12 w-full">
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
      <p>{t.rejectedNext}</p>
    </>
  );
}

/** The change that gave the store its status: its reason, who made it and when. */
function NewestReason({ locale, store, template }: Omit<DecisionProps, "onAsk"> & { template: string }) {
  const newest = store.status_history[0];
  if (!newest) return null;

  return (
    <div className="flex flex-1 flex-col gap-3">
      <p
        dir="auto"
        className="rounded-lg bg-canvas-white px-3.5 py-2.5 whitespace-pre-line wrap-anywhere"
      >
        {newest.reason}
      </p>
      <p className="text-[0.92rem] text-dusk-ink">
        <AdminStoreChange locale={locale} template={template} change={newest} />
      </p>
    </div>
  );
}
