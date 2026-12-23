import { useState, type FormEvent } from "react";
import type { AdminStoreDialogProps } from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreDialog";
import AdminStoreSuspendEffects from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreSuspendEffects";
import FormDialog from "@/app/components/global/FormDialog";
import TextareaField from "@/app/components/global/form/TextareaField";
import {
  storeReasonProblem,
  type AdminStoreReasonAction,
  type AdminStoreReasonProblem,
} from "@/app/helpers/dashboard/changeAdminStoreStatus";
import { firstName } from "@/app/helpers/dashboard/firstName";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import useFocusRequest from "@/app/hooks/global/useFocusRequest";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const FIELD_ID = "store-reason";

/* Reject and suspend: the seller reads the reason, so it is checked before anything is sent. */
export default function AdminStoreReasonDialog({
  store,
  action,
  open,
  busy,
  error,
  onClose,
  onDecide,
}: AdminStoreDialogProps<AdminStoreReasonAction>) {
  const t = useTranslation("adminStores.details.dialogs");
  const [reason, setReason] = useState("");
  const [problem, setProblem] = useState<AdminStoreReasonProblem | null>(null);
  const requestFocus = useFocusRequest();
  const copy = t[action];
  const problemTexts = { REASON_REQUIRED: copy.required, REASON_TOO_LONG: t.tooLong };
  const names = { owner: isolate(store.owner.name), first: isolate(firstName(store.owner.name)) };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = storeReasonProblem(reason) ?? (await onDecide({ action, reason }));
    setProblem(found);
    if (found) requestFocus([FIELD_ID]);
  }

  return (
    <FormDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title={formatMessage(copy.title, { store: isolate(store.name) })}
      description={action === "reject" ? formatMessage(t.reject.text, names) : undefined}
      submitLabel={copy.confirm}
      busyLabel={copy.busy}
      cancelLabel={t.cancel}
      closeLabel={t.close}
      busy={busy}
      error={error}
      variant="destructive"
      onSubmit={submit}
    >
      {action === "suspend" && <AdminStoreSuspendEffects />}
      <TextareaField
        id={FIELD_ID}
        label={copy.label}
        hint={formatMessage(copy.hint, names)}
        error={problem ? problemTexts[problem] : undefined}
        dir="auto"
        required
        disabled={busy}
        value={reason}
        onChange={(event) => {
          setReason(event.target.value);
          setProblem(null);
        }}
      />
    </FormDialog>
  );
}
