"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { formatMoney } from "@/app/helpers/global/formatMoney";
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

function alertTitle(type: AdminAlert["type"], labels: { refundFailed: string; lateRefund: string; mismatchRefund: string; webhookFailed: string }) {
  switch (type) {
    case "refund_failed": return labels.refundFailed;
    case "auto_refund_order_not_payable": return labels.lateRefund;
    case "auto_refund_amount_mismatch": return labels.mismatchRefund;
    case "webhook_processing_failed": return labels.webhookFailed;
  }
}

export default function AdminAlertResolveDialog({ alert, locale, busy, error, onCancel, onConfirm }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const [note, setNote] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const title = alertTitle(alert.type, t);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog ref={dialogRef} onCancel={(event) => { event.preventDefault(); onCancel(); }} aria-labelledby="resolve-alert-title" className="fixed inset-0 z-50 m-auto max-h-[calc(100dvh-2rem)] w-[min(34rem,calc(100%-2rem))] overflow-y-auto rounded-xl border border-ink-mist bg-canvas-white p-6 text-night-ink shadow-xl backdrop:bg-night-ink/50">
      <form onSubmit={(event) => { event.preventDefault(); onConfirm(note); }}>
        <h2 id="resolve-alert-title" className="text-headline">{t.resolveTitle}</h2>
        <p dir="auto" className="mt-3">{title} · <bdi>{alert.store.name}</bdi>{alert.order_number ? <> · <bdi dir="ltr">{alert.order_number}</bdi></> : <> · {t.noOrder}</>}</p>
        {alert.type === "refund_failed" && alert.amount_cents !== null && (
          <p dir="auto" className="mt-3">{t.refundCaution.replace("{amount}", formatMoney(alert.amount_cents, locale)).replace("{customer}", alert.customer.name)}</p>
        )}
        <label className="mt-5 block font-semibold" htmlFor="alert-resolution-note">{t.noteLabel}</label>
        <p className="text-sm text-ink-raised">{t.noteHint}</p>
        <textarea id="alert-resolution-note" value={note} onChange={(event) => setNote(event.target.value)} rows={4} className="mt-2 min-h-24 w-full rounded-lg border border-ink-mist p-3 focus-visible:outline-3 focus-visible:outline-awning-cobalt" />
        {error && <p role="alert" className="mt-2 text-sm text-error">{error === "ALREADY_RESOLVED" ? t.resolvedByOther.replace("{name}", t.anotherAdmin) : t[error === "NOTE_TOO_LONG" ? "tooLong" : "resolveFailed"]}</p>}
        <div className="mt-5 flex flex-wrap justify-end gap-3">
          <button type="button" onClick={onCancel} disabled={busy} className="min-h-11 rounded-lg border border-ink-mist px-4">{t.cancel}</button>
          <button type="submit" disabled={busy} className="min-h-11 rounded-lg bg-marigold px-4 font-semibold">{busy ? `${t.confirmResolve}…` : t.confirmResolve}</button>
        </div>
      </form>
    </dialog>
  );
}
