"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import FormDialog from "@/app/components/global/FormDialog";
import OrderNumber from "@/app/components/global/OrderNumber";
import TextareaField from "@/app/components/global/form/TextareaField";
import { adminAlertNoteTooLong } from "@/app/helpers/dashboard/adminAlertNote";
import type { ResolveProblem } from "@/app/helpers/dashboard/resolveOrderAlert";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type Props = {
  /** The alert's title, as the page the dialog opens on words it. */
  typeTitle: string;
  orderNumber: string | null;
  /** Null for an alert without an order. */
  storeName: string | null;
  busy: boolean;
  /** Why nothing was saved; null without a failed try. */
  problem: ResolveProblem | null;
  onCancel: () => void;
  onConfirm: (note: string) => void;
  /** What resolving does and doesn't do, when money is involved. */
  children?: ReactNode;
};

/*
  Marks an alert as resolved (build notes 10). The dialog is mounted for one
  alert; when it goes, the focus returns to the button that opened it, if that
  button is still there.
*/
export default function AdminAlertResolveDialog({
  typeTitle,
  orderNumber,
  storeName,
  busy,
  problem,
  onCancel,
  onConfirm,
  children,
}: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const tooMany = useTranslation("adminOrderDetails.dialog.tooMany");
  const problemTexts = { tooLong: null, failed: t.resolveFailed, tooMany };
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

  const prompt = richMessage(storeName === null ? t.resolvePromptNoStore : t.resolvePrompt, {
    type: typeTitle,
    order: orderNumber ? <OrderNumber number={orderNumber} /> : t.noOrder,
    store: <bdi>{storeName}</bdi>,
  });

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
      error={problem && problemTexts[problem]}
      onSubmit={submit}
    >
      {children}
      <TextareaField
        ref={field}
        id="alert-resolution-note"
        label={t.noteLabel}
        hint={t.noteHint}
        error={tooLong || problem === "tooLong" ? t.tooLong : null}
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
