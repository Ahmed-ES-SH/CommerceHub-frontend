import { CircleCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import LocalTime from "@/app/components/global/LocalTime";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  Who resolved an alert, when, and the note they left. The payment badge
  still says "Refund failed": this note is the record (DECISIONS.md).
*/
export default function AdminOrderResolvedAlert({
  locale,
  alert,
  resolvedHere,
}: {
  locale: Locale;
  alert: AdminAlert;
  /** Resolved a moment ago by the person who reads this. */
  resolvedHere: boolean;
}) {
  const t = useTranslation("adminOrderDetails.alert");
  const title = useTranslation("adminFrame.alertsPage.titles")[alert.type];
  const panelRef = useRef<HTMLElement>(null);

  // This panel replaces the one whose button had the focus.
  useEffect(() => {
    if (resolvedHere) panelRef.current?.focus();
  }, [resolvedHere]);

  const date = alert.resolved_at && <LocalTime iso={alert.resolved_at} locale={locale} kind="date" />;
  const name = <bdi>{alert.resolved_by ?? t.formerAdmin}</bdi>;

  return (
    <section
      ref={panelRef}
      tabIndex={-1}
      aria-label={title}
      className="flex items-start gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6 text-night-ink max-sm:p-4"
    >
      <CircleCheck className="size-7 flex-none" aria-hidden="true" focusable="false" />
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-[0.9rem] font-semibold text-dusk-ink">{title}</p>
        <p className="text-[1.05rem] font-bold">
          {resolvedHere ? richMessage(t.resolvedByYou, { date }) : richMessage(t.resolvedBy, { name, date })}
        </p>
        {alert.resolution_note && (
          <p dir="auto" className="break-words whitespace-pre-line">{alert.resolution_note}</p>
        )}
      </div>
    </section>
  );
}
