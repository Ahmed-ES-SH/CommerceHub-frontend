"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import FormDialog from "@/app/components/global/FormDialog";
import Money from "@/app/components/global/Money";
import TextareaField from "@/app/components/global/form/TextareaField";
import { adminAlertNoteTooLong } from "@/app/helpers/dashboard/adminAlertNote";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  alert: AdminAlert;
  locale: Locale;
  busy: boolean;
  error: string | null;
  onCancel: () => void;
  onConfirm: (note: string) => void;
};

/*
  Marks an alert as resolved (build notes 10). It only closes the alert, so
  a failed refund says to check the customer got the money first. The
  dialog is mounted for one alert; when it goes, the focus returns to the
  button that opened it, if that button is still there.
*/
export default function AdminAlertResolveDialog({ alert, locale, busy, error, onCancel, onConfirm }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const [note, setNote] = useState("");
  const [tooLong, setTooLong] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const [opener] = useState(() => document.activeElement);

  useEffect(
    () => () => {
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    },
    [opener],
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (adminAlertNoteTooLong(note)) {
      setTooLong(true);
      field.current?.focus();
      return;
    }
    onConfirm(note);
  }

  const prompt = richMessage(t.resolvePrompt, {
    type: t.titles[alert.type],
    order: alert.order_number ? <bdi dir="ltr">{alert.order_number}</bdi> : t.noOrder,
    store: <bdi>{alert.store.name}</bdi>,
  });
  const noteError = tooLong || error === "NOTE_TOO_LONG" ? t.tooLong : null;

  return (
    <FormDialog
      open
      onOpenChange={(next) => {
        if (!next) onCancel();
      }}
      title={t.resolveTitle}
      description={prompt}
      submitLabel={t.confirmResolve}
      busyLabel={t.resolving}
      cancelLabel={t.cancel}
      closeLabel={t.closeDialog}
      busy={busy}
      error={error === "FAILED" ? t.resolveFailed : null}
      onSubmit={submit}
    >
      {alert.type === "refund_failed" && alert.amount_cents !== null && (
        <p className="text-dusk-ink">
          {richMessage(t.refundCaution, {
            customer: <bdi>{alert.customer.name}</bdi>,
            amount: <Money cents={alert.amount_cents} locale={locale} />,
          })}
        </p>
      )}
      <TextareaField
        ref={field}
        id="alert-resolution-note"
        label={t.noteLabel}
        hint={t.noteHint}
        error={noteError}
        dir="auto"
        rows={4}
        disabled={busy}
        value={note}
        onChange={(event) => {
          setNote(event.target.value);
          setTooLong(false);
        }}
      />
    </FormDialog>
  );
}
