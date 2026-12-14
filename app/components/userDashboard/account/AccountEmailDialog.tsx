"use client";

import { useState, type FormEvent } from "react";
import FormDialog from "@/app/components/global/FormDialog";
import PasswordField from "@/app/components/global/form/PasswordField";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type AccountEmailDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
  busy: boolean;
  error: string | null;
  onConfirm: (password: string) => Promise<void>;
};

/*
  "Change your email?" (build notes 17): the new address, and the current
  password that proves it is the owner. The password lives only in this
  dialog's field and is cleared when the dialog closes.
*/
export default function AccountEmailDialog({
  open,
  onOpenChange,
  email,
  busy,
  error,
  onConfirm,
}: AccountEmailDialogProps) {
  const t = useTranslation("account.emailDialog");
  const [password, setPassword] = useState("");
  const [wasOpen, setWasOpen] = useState(open);

  // Whoever closes the dialog (a save, a cancel), the password goes with it.
  if (wasOpen !== open) {
    setWasOpen(open);
    if (!open) setPassword("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onConfirm(password);
  }

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t.title}
      description={richMessage(t.text, { email: <bdi dir="ltr">{email}</bdi> })}
      submitLabel={t.confirm}
      busyLabel={t.busy}
      cancelLabel={t.keep}
      closeLabel={t.close}
      onSubmit={submit}
      busy={busy}
      error={error}
    >
      <PasswordField
        id="account-email-password"
        label={t.password}
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        disabled={busy}
      />
    </FormDialog>
  );
}
