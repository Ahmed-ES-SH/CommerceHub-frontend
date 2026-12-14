import AdminStoreReasonDialog from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreReasonDialog";
import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import type { AdminStoreAction, AdminStoreDecision } from "@/app/helpers/dashboard/changeAdminStoreStatus";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";

export type AdminStoreDialogProps<Action extends AdminStoreAction> = {
  store: AdminStoreDetails;
  action: Action;
  open: boolean;
  busy: boolean;
  failed: boolean;
  onClose: () => void;
  onDecide: (decision: AdminStoreDecision) => void;
};

/* The question before a status change (build notes 11, Dialogs). Reject and suspend also ask why. */
export default function AdminStoreDialog({ action, ...dialog }: AdminStoreDialogProps<AdminStoreAction>) {
  const t = useTranslation("adminStores.details.dialogs");
  if (action === "reject" || action === "suspend") {
    return <AdminStoreReasonDialog action={action} {...dialog} />;
  }

  const { store, open, busy, failed, onClose, onDecide } = dialog;
  const copy = t[action];
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title={formatMessage(copy.title, { store: isolate(store.name) })}
      description={copy.text}
      confirmLabel={copy.confirm}
      busyLabel={copy.busy}
      cancelLabel={t.cancel}
      closeLabel={t.close}
      busy={busy}
      error={failed ? t.notSaved : null}
      onConfirm={() => onDecide({ action })}
    />
  );
}
