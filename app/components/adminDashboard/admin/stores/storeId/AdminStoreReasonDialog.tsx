import { useRef, useState, type FormEvent } from "react";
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
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* Reject and suspend: the seller reads the reason, so it is checked before anything is sent. */
export default function AdminStoreReasonDialog({
  store,
  action,
  open,
  busy,
  failed,
  onClose,
  onDecide,
}: AdminStoreDialogProps<AdminStoreReasonAction>) {
  const t = useTranslation("adminStores.details.dialogs");
  const [reason, setReason] = useState("");
  const [problem, setProblem] = useState<AdminStoreReasonProblem | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const copy = t[action];
  const problemTexts = { REASON_REQUIRED: copy.required, REASON_TOO_LONG: t.tooLong };
  const names = { owner: isolate(store.owner.name), first: isolate(firstName(store.owner.name)) };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = storeReasonProblem(reason);
    setProblem(found);
    if (found) field.current?.focus();
    else onDecide({ action, reason });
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
      error={failed ? t.notSaved : null}
      variant="destructive"
      onSubmit={submit}
    >
      {action === "suspend" && <AdminStoreSuspendEffects />}
      <TextareaField
        ref={field}
        id="store-reason"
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
